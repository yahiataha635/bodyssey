/* Bodyssey — live results sync.

   Sends each finished level to the class backend so the teacher sees scores as
   players finish, instead of collecting result codes by hand.

   Offline first: a result is written to a queue in localStorage first, then sent.
   If there is no connection it stays in the queue and goes out on the next
   submit, on 'online', or when the app comes back to the foreground. The
   "My results code" flow is untouched and remains the fallback. */
(function () {
  'use strict';

  var cfg = window.BODYSSEY_SYNC_CONFIG || {};
  var BASE = String(cfg.url || '').replace(/\/+$/, '');
  var KEY = String(cfg.anonKey || '');
  var ON = !!(BASE && KEY);
  var ENDPOINT = ON ? BASE + '/rest/v1/rpc/submit_result' : '';
  var OUTBOX = 'bb.outbox';
  var PID = 'bb.pid';
  var SYSTEMS = ['digestive', 'nervous', 'circulatory', 'respiratory', 'excretory', 'reproductive'];

  var listeners = [];
  var flushing = false;
  var last = '';

  function get(k, d) {
    try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  /* One id per device, so a player's rows update in place instead of piling up. */
  function deviceId() {
    var v = get(PID, '');
    if (typeof v !== 'string' || v.length < 8) {
      v = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      set(PID, v);
    }
    return v;
  }

  function playerName() {
    return String(get('bb.name', '') || '').trim().slice(0, 24);
  }

  /* A phone that opened "My results code" with an empty field under an older
     version saved the placeholder "Player" as its name. That is not a name the
     player typed, so it is cleared once here and nothing is sent for it. */
  if (playerName() === 'Player') {
    try { localStorage.removeItem('bb.name'); } catch (e) {}
  }

  function stagesDone(id) {
    var n = 0;
    for (var s = 1; s <= 3; s++) { if (get('bb.stage.' + id + '.' + s, false)) n++; }
    return n;
  }

  function rowFor(systemId) {
    var best = get('bb.best.' + systemId, null) || {};
    return {
      t: Date.now(),
      player_id: deviceId(),
      player_name: playerName() || 'Player',
      system_id: systemId === 'reproductive' ? 'reproduction' : systemId,
      score: Number(best.score) || 0,
      stars: Number(best.stars) || 0,
      stages_done: stagesDone(systemId)
    };
  }

  function outbox() {
    var q = get(OUTBOX, []);
    return Object.prototype.toString.call(q) === '[object Array]' ? q : [];
  }
  function saveOutbox(q) { set(OUTBOX, q.slice(-30)); }

  function emit(status) {
    last = status;
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](status); } catch (e) {}
    }
  }

  function submit(systemId) {
    if (!ON) return;
    if (SYSTEMS.indexOf(systemId) < 0) return;
    if (!playerName()) return;          /* nothing to send until the player types a name */
    var row = rowFor(systemId);
    var q = outbox().filter(function (r) {
      return !(r && r.player_id === row.player_id && r.system_id === row.system_id);
    });
    q.push(row);
    saveOutbox(q);
    emit('queued');
    flush();
  }

  function post(row) {
    return fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': KEY,
        'Authorization': 'Bearer ' + KEY
      },
      body: JSON.stringify({
        p_player_id: row.player_id,
        p_player_name: row.player_name,
        p_system_id: row.system_id,
        p_score: row.score,
        p_stars: row.stars,
        p_stages: row.stages_done
      }),
      keepalive: true
    });
  }

  function flush() {
    if (!ON || flushing) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { emit('queued'); return; }
    var q = outbox();
    if (!q.length) return;
    var row = q[0];
    flushing = true;
    post(row).then(function (res) {
      flushing = false;
      if (!res.ok) { emit('queued'); return; }
      saveOutbox(outbox().filter(function (r) {
        return !(r && r.t === row.t && r.system_id === row.system_id);
      }));
      emit(outbox().length ? 'queued' : 'sent');
      flush();
    }).catch(function () {
      flushing = false;
      emit('queued');
    });
  }

  window.BodysseySync = {
    enabled: function () { return ON; },
    submit: submit,
    flush: flush,
    name: playerName,
    status: function () { return last; },
    on: function (fn) { if (typeof fn === 'function') listeners.push(fn); }
  };

  if (ON) {
    window.addEventListener('online', flush);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') flush();
    });
    window.setTimeout(flush, 1200);
  }
})();
