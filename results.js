/* Bodyssey — class results page.

   Reads the class table from Supabase with the teacher's own signed-in session.
   Access control is the sign-in: the database only lets the class email read
   the rows, so the page is useless to anyone else even if they find the link.
   Refreshes every 10 seconds while the tab is open. */
(function () {
  'use strict';

  var cfg = window.BODYSSEY_SYNC_CONFIG || {};
  var BASE = String(cfg.url || '').replace(/\/+$/, '');
  var KEY = String(cfg.anonKey || '');
  var READY = !!(BASE && KEY);
  var SESSION = 'bb.teacher.session';
  var POLL_MS = 10000;

  var SYSTEMS = [
    { id: 'digestive', label: 'Digestive' },
    { id: 'nervous', label: 'Nervous' },
    { id: 'circulatory', label: 'Circulatory' },
    { id: 'respiratory', label: 'Respiratory' },
    { id: 'excretory', label: 'Excretory' },
    { id: 'reproductive', label: 'Reproduction' }, { id: 'reproduction', label: 'Reproduction' }
  ];

  var $ = function (s) { return document.querySelector(s); };
  var els = {
    signin: $('#signin'),
    email: $('#email'),
    password: $('#password'),
    signIn: $('#sign-in'),
    sendLink: $('#send-link'),
    signinMsg: $('#signin-msg'),
    board: $('#board'),
    live: $('#live'),
    liveLabel: $('#live-label'),
    meta: $('#meta'),
    players: $('#players'),
    empty: $('#empty'),
    refresh: $('#refresh'),
    csv: $('#csv'),
    msg: $('#msg'),
    bootMsg: $('#boot-msg'),
    signout: $('#signout')
  };

  var rows = [];
  var timer = null;
  var busy = false;

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ---------- session ---------- */

  function readSession() {
    try { return JSON.parse(localStorage.getItem(SESSION) || 'null'); } catch (e) { return null; }
  }
  function saveSession(s) {
    try { localStorage.setItem(SESSION, JSON.stringify(s)); } catch (e) {}
  }
  function clearSession() {
    try { localStorage.removeItem(SESSION); } catch (e) {}
  }

  /* The email link comes back as #access_token=... — keep it, then tidy the URL. */
  function adoptHash() {
    var h = String(location.hash || '');
    if (h.indexOf('access_token=') < 0) return false;
    var p = {};
    h.replace(/^#/, '').split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i < 0) return;
      p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    });
    if (!p.access_token) return false;
    saveSession({
      access_token: p.access_token,
      refresh_token: p.refresh_token || '',
      expires_at: Date.now() + (Number(p.expires_in || 3600) * 1000)
    });
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    return true;
  }

  function refreshSession(s) {
    if (!s || !s.refresh_token) return Promise.reject(new Error('no session'));
    return fetch(BASE + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': KEY },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function (r) {
      if (!r.ok) throw new Error('session expired');
      return r.json();
    }).then(function (j) {
      var next = {
        access_token: j.access_token,
        refresh_token: j.refresh_token || s.refresh_token,
        expires_at: Date.now() + (Number(j.expires_in || 3600) * 1000)
      };
      saveSession(next);
      return next;
    });
  }

  function token() {
    var s = readSession();
    if (!s || !s.access_token) return Promise.reject(new Error('signed out'));
    if (s.expires_at && Date.now() > s.expires_at - 60000) return refreshSession(s);
    return Promise.resolve(s);
  }

  /* ---------- data ---------- */

  function load() {
    return token().then(function (s) {
      return fetch(BASE + '/rest/v1/results?select=player_id,player_name,system_id,score,stars,stages_done,updated_at' +
        '&order=updated_at.desc&limit=3000', {
        headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + s.access_token }
      });
    }).then(function (r) {
      if (r.status === 401 || r.status === 403) { clearSession(); throw new Error('signed out'); }
      if (!r.ok) throw new Error('could not read results (' + r.status + ')');
      return r.json();
    });
  }

  function ms(ts) {
    var m = /^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)(\.\d+)?(.*)$/.exec(String(ts || ''));
    if (!m) return 0;
    return Date.parse(m[1] + (m[2] ? m[2].slice(0, 4) : '') + (m[3] || 'Z')) || 0;
  }

  function clock(t) {
    if (!t) return '—';
    var d = new Date(t);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function group(list) {
    var by = {}, out = [];
    list.forEach(function (r) {
      var k = r.player_id || ('n:' + String(r.player_name).toLowerCase());
      var p = by[k];
      if (!p) {
        p = by[k] = { id: k, name: r.player_name, total: 0, when: 0, sys: {} };
        out.push(p);
      }
      p.sys[r.system_id] = r;
      p.total += Number(r.score) || 0;
      var t = ms(r.updated_at);
      if (t > p.when) p.when = t;
    });
    out.sort(function (a, b) {
      return b.total - a.total || String(a.name).localeCompare(String(b.name));
    });
    return out;
  }

  function stars(n) {
    n = Number(n) || 0;
    if (!n) return '';
    var s = '';
    for (var i = 0; i < n; i++) s += '★';
    return '<i>' + s + '</i>';
  }

  function render() {
    var list = group(rows);
    els.meta.textContent = list.length + (list.length === 1 ? ' player' : ' players') +
      ' · ' + rows.length + (rows.length === 1 ? ' result' : ' results') +
      ' · ' + clock(Date.now());
    els.empty.hidden = list.length > 0;
    els.players.innerHTML = list.map(function (p) {
      var chips = SYSTEMS.filter(function (s) { return p.sys[s.id]; }).map(function (s) {
        var r = p.sys[s.id];
        var st = Number(r.stages_done) || 0;
        return '<span class="chip"><b>' + s.label + '</b> ' + (Number(r.score) || 0) + stars(r.stars) +
          (st ? ' <span class="st">' + st + '/3</span>' : '') + '</span>';
      }).join('');
      return '<article class="player">' +
        '<div class="p-head"><b>' + esc(p.name) + '</b><span class="p-total">' + p.total + '</span></div>' +
        '<div class="p-chips">' + (chips || '<span class="chip">no level finished yet</span>') + '</div>' +
        '<p class="p-when">last result ' + clock(p.when) + '</p>' +
        '</article>';
    }).join('');
  }

  function setLive(on) {
    els.live.classList.toggle('is-off', !on);
    els.liveLabel.textContent = on ? 'Live' : 'Paused';
  }

  function fail(e) {
    var m = String((e && e.message) || e || 'Something went wrong.');
    if (m === 'signed out') { showSignin(); return; }
    els.msg.hidden = false;
    els.msg.classList.add('is-bad');
    els.msg.textContent = m + ' Retrying every 10 seconds.';
    setLive(false);
  }

  function tick() {
    if (busy || document.visibilityState === 'hidden') return;
    busy = true;
    load().then(function (list) {
      rows = list;
      els.msg.hidden = true;
      setLive(true);
      render();
    }).catch(fail).then(function () { busy = false; });
  }

  function startPolling() {
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(tick, POLL_MS);
  }

  /* ---------- screens ---------- */

  function showSignin() {
    if (timer) { window.clearInterval(timer); timer = null; }
    els.board.hidden = true;
    els.signout.hidden = true;
    els.signin.hidden = false;
    if (!els.email.value) els.email.value = '';
    if (els.password) els.password.value = '';
    els.email.focus();
  }

  function showBoard() {
    els.signin.hidden = true;
    els.signout.hidden = false;
    els.board.hidden = false;
    tick();
    startPolling();
  }

  /* Email + password is the main way in: no email is sent, so it never waits on
     the mail rate limit. The link stays as the fallback for a forgotten password. */
  function signIn() {
    var email = String(els.email.value || '').trim();
    var pass = String(els.password.value || '');
    els.signinMsg.hidden = false;
    els.signinMsg.classList.remove('is-bad', 'is-good');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      els.signinMsg.classList.add('is-bad');
      els.signinMsg.textContent = 'That does not look like an email address.';
      return;
    }
    if (!pass) {
      els.signinMsg.classList.add('is-bad');
      els.signinMsg.textContent = 'Type the password as well.';
      return;
    }
    els.signIn.disabled = true;
    els.signinMsg.textContent = 'Signing in\u2026';
    fetch(BASE + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': KEY },
      body: JSON.stringify({ email: email, password: pass })
    }).then(function (r) {
      return r.text().then(function (t) {
        var body = {};
        try { body = JSON.parse(t) || {}; } catch (e) {}
        if (!r.ok) throw new Error(describeSignIn(r.status, body));
        return body;
      });
    }).then(function (body) {
      if (!body.access_token) throw new Error('Could not sign in. Try again.');
      saveSession({
        access_token: body.access_token,
        refresh_token: body.refresh_token || '',
        expires_at: Date.now() + (Number(body.expires_in || 3600) * 1000)
      });
      els.password.value = '';
      els.signinMsg.hidden = true;
      els.signinMsg.classList.remove('is-bad', 'is-good');
      showBoard();
    }).catch(function (e) {
      els.signinMsg.classList.add('is-bad');
      els.signinMsg.textContent = String((e && e.message) || e);
    }).then(function () { els.signIn.disabled = false; });
  }

  function describeSignIn(status, body) {
    if (status === 400 || status === 401) return 'That email and password do not match.';
    if (status === 429) return 'Too many tries just now. Wait a minute and try again.';
    var m = (body && (body.msg || body.error_description || body.error)) || '';
    return 'Could not sign in (' + status + ')' + (m ? ': ' + m : '.');
  }

  function sendLink() {
    var email = String(els.email.value || '').trim();
    els.signinMsg.hidden = false;
    els.signinMsg.classList.remove('is-bad', 'is-good');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      els.signinMsg.classList.add('is-bad');
      els.signinMsg.textContent = 'That does not look like an email address.';
      return;
    }
    els.sendLink.disabled = true;
    els.signinMsg.textContent = 'Sending the link…';
    var redirect = location.origin + location.pathname;
    fetch(BASE + '/auth/v1/otp?redirect_to=' + encodeURIComponent(redirect), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': KEY },
      body: JSON.stringify({ email: email, create_user: true })
    }).then(function (r) {
      if (!r.ok) {
        return r.text().then(function (t) { throw new Error(describe(r.status, t)); });
      }
      els.signinMsg.classList.add('is-good');
      els.signinMsg.textContent = 'Link sent to ' + email + '. Open it on this device and you are in.';
    }).catch(function (e) {
      els.signinMsg.classList.add('is-bad');
      els.signinMsg.textContent = String((e && e.message) || e);
    }).then(function () { els.sendLink.disabled = false; });
  }

  function describe(status, body) {
    var extra = '';
    try { extra = (JSON.parse(body) || {}).msg || ''; } catch (e) { extra = ''; }
    if (status === 429) return 'Too many sign-in emails just now. Wait a few minutes and try again.';
    return 'Could not send the link (' + status + ')' + (extra ? ': ' + extra : '.');
  }

  function signOut() {
    var s = readSession();
    clearSession();
    if (s && s.access_token) {
      fetch(BASE + '/auth/v1/logout', {
        method: 'POST',
        headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + s.access_token }
      }).catch(function () {});
    }
    showSignin();
  }

  function csv() {
    var list = group(rows);
    if (!list.length) {
      els.msg.hidden = false;
      els.msg.classList.remove('is-bad');
      els.msg.textContent = 'Nothing to export yet.';
      return;
    }
    var cell = function (t) {
      t = String(t);
      return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    };
    var head = ['Player'].concat(SYSTEMS.map(function (s) { return s.label; })).concat(['Total', 'Last result']);
    var lines = [head.join(',')];
    list.forEach(function (p) {
      var cells = [cell(p.name)];
      SYSTEMS.forEach(function (s) {
        var r = p.sys[s.id];
        cells.push(r ? (Number(r.score) || 0) : '');
      });
      cells.push(p.total);
      cells.push(p.when ? new Date(p.when).toISOString() : '');
      lines.push(cells.join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'bodyssey-results.csv';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    els.msg.hidden = false;
    els.msg.classList.remove('is-bad');
    els.msg.textContent = 'Exported ' + list.length + (list.length === 1 ? ' player' : ' players') + '.';
  }

  /* ---------- boot ---------- */

  if (!READY) {
    els.bootMsg.hidden = false;
    els.bootMsg.classList.add('is-bad');
    els.bootMsg.textContent = 'This page is not connected to the class backend yet: config.js has no Supabase URL and key.';
    return;
  }

  els.signIn.addEventListener('click', signIn);
  els.sendLink.addEventListener('click', sendLink);
  els.email.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); els.password.focus(); } });
  els.password.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); signIn(); } });
  els.refresh.addEventListener('click', tick);
  els.csv.addEventListener('click', csv);
  els.signout.addEventListener('click', signOut);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') tick();
  });

  adoptHash();
  if (readSession()) showBoard(); else showSignin();
})();
