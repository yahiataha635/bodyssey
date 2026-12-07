/* Bodyssey — game logic
   Stage 1: drag organs into place. Stage 2: match organ to function.
   Stage 3: the clinical case. Plus study mode, challenge mode and a case bank. */
(function () {
  'use strict';

  var SYSTEMS = window.SYSTEMS || [];
  var CASES = window.CLINICAL_CASES || [];
  var SYSTEM_ART = window.SYSTEM_ART || {};
  var ICONS = window.BODY_ICONS || {};

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var els = {
    home: $('#screen-home'),
    game: $('#screen-game'),
    study: $('#screen-study'),
    cases: $('#screen-cases'),
    levelList: $('#level-list'),
    mastered: $('#mastered-pill'),
    soundBtn: $('#sound-btn'),
    installBtn: $('#install-btn'),
    stageWrap: $('#stage-wrap'),
    stage: $('#stage'),
    stageArt: $('#stage-art'),
    studyStageArt: $('#study-stage-art'),
    studyRounds: $('#study-rounds'),
    slots: $('#slots'),
    tray: $('#tray'),
    trayHint: $('#tray-hint'),
    gameName: $('#game-name'),
    gameProgress: $('#game-progress'),
    gameScore: $('#game-score'),
    scoreBox: $('.score-box'),
    backBtn: $('#back-btn'),
    stageBar: $('#stage-bar'),
    timerChip: $('#timer-chip'),
    hintBtn: $('#hint-btn'),
    studyBtn: $('#study-btn'),
    challengeBtn: $('#challenge-btn'),
    toast: $('#toast'),
    toastTag: $('#toast-tag'),
    toastTitle: $('#toast-title'),
    toastBody: $('#toast-body'),
    toastX: $('#toast-x'),
    modal: $('#complete-modal'),
    modalTitle: $('#complete-title'),
    stars: $('#complete-stars'),
    points: $('#complete-points'),
    misses: $('#complete-misses'),
    recap: $('#complete-recap'),
    replayBtn: $('#replay-btn'),
    nextBtn: $('#next-btn'),
    homeBtn: $('#home-btn'),
    studyName: $('#study-name'),
    studyPlay: $('#study-play'),
    studyBack: $('#study-back'),
    studyStageWrap: $('#study-stage-wrap'),
    studyStage: $('#study-stage'),
    studySlots: $('#study-slots'),
    studyList: $('#study-list'),
    sheet: $('#study-sheet'),
    sheetName: $('#sheet-name'),
    sheetSys: $('#sheet-sys'),
    sheetFn: $('#sheet-fn'),
    sheetClose: $('#sheet-close'),
    caseTitle: $('#case-title'),
    caseBody: $('#case-body'),
    caseProgress: $('#case-progress'),
    caseScore: $('#case-score'),
    casesCard: $('#cases-card'),
    casesBack: $('#cases-back'),
    myCodeBtn: $('#my-code-btn'),
    classBtn: $('#class-btn'),
    classScreen: $('#screen-class'),
    classBack: $('#class-back'),
    classCodes: $('#class-codes'),
    classRead: $('#class-read'),
    classClear: $('#class-clear'),
    classMsg: $('#class-msg'),
    classCount: $('#class-count'),
    classExport: $('#class-export'),
    classTableWrap: $('#class-table-wrap'),
    codeSheet: $('#code-sheet'),
    codeName: $('#code-name'),
    codeOut: $('#code-out'),
    codeCopy: $('#code-copy'),
    codeClose: $('#code-close'),
    codeMsg: $('#code-msg'),
    studyModeBtn: $('#study-mode-btn'),
    challengeModeBtn: $('#challenge-mode-btn'),
    pickSheet: $('#pick-sheet'),
    pickTitle: $('#pick-title'),
    pickLead: $('#pick-lead'),
    pickList: $('#pick-list'),
    pickClose: $('#pick-close'),
    sendRow: $('#send-row'),
    sendName: $('#send-name'),
    sendMsg: $('#send-msg')
  };

  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }
  };

  var state = {
    systemId: null,
    stage: 1,
    round: 0,
    studyRound: 0,
    placed: {},
    score: 0,
    misses: 0,
    selected: null,
    sound: store.get('bb.sound', true),
    drag: null,
    locked: false,
    toastTimer: null,
    quiz: null,
    challenge: { on: false, left: 0, timer: null, hints: 0 },
    studyOrgan: null
  };

  function systemById(id) {
    for (var i = 0; i < SYSTEMS.length; i++) { if (SYSTEMS[i].id === id) return SYSTEMS[i]; }
    return null;
  }
  function currentSystem() { return systemById(state.systemId); }
  function placedCount() { return Object.keys(state.placed).length; }

  function iconSvg(key, tint) {
    var body = ICONS[key] || ICONS.heart;
    return '<svg viewBox="0 0 64 64" aria-hidden="true"' +
      (tint ? ' style="color:' + tint + '"' : '') + '>' + body + '</svg>';
  }

  function sysArt(id) {
    var body = SYSTEM_ART[id] || SYSTEM_ART.default || '';
    return '<svg viewBox="0 0 64 64" class="sys-art" aria-hidden="true">' + body + '</svg>';
  }

  /* Per-round stage artwork: a body-region drawing for the round, or the shared
     full-body silhouette when the system defines none. */
  function stageArtFor(sys, round) {
    if (!sys) return null;
    var art = window.STAGE_ART || {};
    var key = (sys.rounds && sys.rounds[round || 0]) ? sys.rounds[round || 0].art : sys.id;
    return art[key] || null;
  }

  function stageArtHtml(sys, round) {
    var art = stageArtFor(sys, round);
    if (!art) {
      return '<svg class="body-svg" viewBox="0 0 200 400" aria-hidden="true"><use href="#body-figure"/></svg>';
    }
    return '<svg class="body-svg" viewBox="' + art.viewBox + '" aria-hidden="true">' + art.body + '</svg>';
  }

  function sysAspect(sys, round) {
    var art = stageArtFor(sys, round);
    if (!art) return 2;
    var p = String(art.viewBox).split(/\s+/);
    var w = Number(p[2]) || 200, h = Number(p[3]) || 400;
    return h / w;
  }

  function roundCount(sys) { return (sys && sys.rounds && sys.rounds.length) || 1; }

  function roundOrgans(sys, round) {
    if (!sys) return [];
    if (!sys.rounds || !sys.rounds.length) return sys.organs;
    var r = round || 0;
    return sys.organs.filter(function (o) { return (o.round || 0) === r; });
  }

  function placedInRound(sys, round) {
    return roundOrgans(sys, round).filter(function (o) { return !!state.placed[o.id]; }).length;
  }

  function findOrgan(id) {
    for (var i = 0; i < SYSTEMS.length; i++) {
      var sys = SYSTEMS[i];
      for (var j = 0; j < sys.organs.length; j++) {
        if (sys.organs[j].id === id) return { organ: sys.organs[j], system: sys };
      }
    }
    return null;
  }

  function escapeHtml(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function firstClause(text) {
    var m = /^([^.]+)\./.exec(text);
    return m ? m[1] : text;
  }

  /* ---------------- progress ---------------- */

  function stageDone(id, stage) { return !!store.get('bb.stage.' + id + '.' + stage, false); }
  function markStage(id, stage) {
    store.set('bb.stage.' + id + '.' + stage, true);
    /* live results: hand the finished level to the class backend */
    if (window.BodysseySync) window.BodysseySync.submit(id);
  }

  function stagesDone(id) {
    var n = 0;
    for (var s = 1; s <= 3; s++) { if (stageDone(id, s)) n++; }
    return n;
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    var complete = 0;
    els.levelList.innerHTML = SYSTEMS.map(function (s) {
      var n = stagesDone(s.id);
      if (n === 3) complete++;
      var best = store.get('bb.best.' + s.id, null);
      var status = n === 3 ? 'All 3 stages ✓' : n > 0 ? n + ' / 3 stages' : 'Not started';
      return '<button class="level-card" type="button" data-system="' + s.id + '" ' +
        'style="--c:' + s.color + ';--c2:' + s.color2 + '">' +
        '<span class="level-orb">' + sysArt(s.id) + '</span>' +
        '<span class="level-main"><strong>' + escapeHtml(s.name) + '</strong><span>' + escapeHtml(s.blurb) + '</span></span>' +
        '<span class="level-side">' +
        '<span class="level-badge' + (n ? '' : ' is-new') + '">' + s.organs.length + ' organs' +
          (s.rounds && s.rounds.length > 1 ? ' \u00b7 ' + s.rounds.length + ' rounds' : '') + '</span>' +
        '<span class="level-best">' + (best && best.score ? status + ' · ' + best.score : status) + '</span>' +
        '</span></button>';
    }).join('');
    els.mastered.textContent = complete + ' / ' + SYSTEMS.length + ' done';
    var cs = document.getElementById('cases-sub');
    if (cs) cs.textContent = 'Read the symptom, name the organ responsible. ' + CASES.length + ' cases across all six systems.';
  }

  /* ---------------- stage 1: place the organs ---------------- */

  function startLevel(id, opts) {
    var sys = systemById(id);
    if (!sys) { openHome(); return; }
    opts = opts || {};

    state.systemId = id;
    state.stage = 1;
    state.placed = {};
    state.score = 0;
    state.misses = 0;
    state.selected = null;
    state.locked = false;
    state.drag = null;
    hideToast();
    els.modal.hidden = true;
    stopChallenge();
    if (opts.challenge) startChallengeTimer();

    document.documentElement.style.setProperty('--accent', sys.color);
    document.documentElement.style.setProperty('--accent2', sys.color2);

    state.round = 0;
    els.stage.setAttribute('aria-label', sys.name + ' level');
    renderRound();
    show('game');
    requestAnimationFrame(fitStage);
  }

  /* One round of a level: a slice of the system drawn on its own artwork. */
  function renderRound() {
    var sys = currentSystem();
    if (!sys) return;
    var list = roundOrgans(sys, state.round);
    var total = roundCount(sys);
    var rnd = (sys.rounds && sys.rounds[state.round]) || null;

    els.stageArt.innerHTML = stageArtHtml(sys, state.round);
    els.gameName.textContent = sys.short || sys.name;

    els.slots.innerHTML = list.map(function (o) {
      return '<button class="slot" type="button" data-slot="' + o.id + '" ' +
        'style="left:' + o.x + '%;top:' + o.y + '%" aria-label="Empty spot"></button>';
    }).join('');

    var order = shuffled(list);
    els.tray.innerHTML = order.map(function (o) {
      return '<button class="organ-chip" type="button" role="listitem" data-organ="' + o.id + '" ' +
        'aria-label="' + escapeHtml(o.name) + '">' + iconSvg(o.icon, o.tint) +
        '<span>' + escapeHtml(o.name) + '</span></button>';
    }).join('');

    els.tray.classList.toggle('is-scroll', list.length > 8);
    els.trayHint.textContent = (total > 1
      ? 'Round ' + (state.round + 1) + ' of ' + total + ' \u00b7 ' + ((rnd && rnd.intro) || 'drag each part onto its spot')
      : 'Drag an organ onto its spot on the body');
    els.trayHint.classList.remove('is-hidden');
    updateStageBar();
    updateHud();
  }

  /* The round is done: move to the next one, or finish the level. */
  function nextRoundOrFinish() {
    var sys = currentSystem();
    var total = roundCount(sys);
    if (state.round + 1 < total) {
      var next = state.round + 1;
      state.locked = true;
      window.setTimeout(function () {
        state.round = next;
        state.locked = false;
        renderRound();
        var r = sys.rounds[next];
        showToast('Round ' + (next + 1) + ' of ' + total, r.name, r.intro || '', 3800, 'good');
        beep('good');
        requestAnimationFrame(fitStage);
      }, 520);
      return;
    }
    finish();
  }

  function fitStage() {
    var wrap = els.stageWrap;
    var w = wrap.clientWidth, h = wrap.clientHeight;
    if (w && h) {
      var aspect = sysAspect(currentSystem(), state.round);
      var width = Math.min(w, h / aspect);
      els.stage.style.width = Math.floor(width) + 'px';
      els.stage.style.height = Math.floor(width * aspect) + 'px';
      els.stage.style.setProperty('--slot', Math.max(44, Math.round(width * 0.135)) + 'px');
      var trayH = els.tray.parentNode.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--tray-h', Math.round(trayH) + 'px');
    }
    if (els.study.classList.contains('is-active')) fitStudyStage();
  }

  function fitStudyStage() {
    var w = els.studyStageWrap.clientWidth;
    if (!w) return;
    var aspect = sysAspect(currentSystem(), state.studyRound);
    var width = Math.min(w, Math.round(window.innerHeight * 0.34) / aspect * 2);
    els.studyStage.style.width = width + 'px';
    els.studyStage.style.height = Math.round(width * aspect) + 'px';
    els.studyStage.style.setProperty('--slot', Math.max(30, Math.round(width * 0.14)) + 'px');
  }

  function updateHud() {
    var sys = currentSystem();
    if (!sys) return;
    els.gameScore.textContent = state.score;
    els.gameProgress.textContent = placedInRound(sys, state.round) + ' / ' +
      roundOrgans(sys, state.round).length + ' placed';
  }

  function updateStageBar() {
    $$('.stage-pill', els.stageBar).forEach(function (p) {
      var n = Number(p.dataset.stage);
      p.classList.toggle('is-on', n === state.stage);
      p.classList.toggle('is-done', stageDone(state.systemId, n));
    });
    els.challengeBtn.hidden = state.stage !== 1;
    els.studyBtn.hidden = false;
  }

  /* ---------------- dragging ---------------- */

  function moveGhost(x, y) {
    var d = state.drag;
    if (!d) return;
    d.ghost.style.left = (x - d.dx) + 'px';
    d.ghost.style.top = (y - d.dy) + 'px';
  }

  function slotAt(x, y) {
    var el = document.elementFromPoint(x, y);
    var slot = el && el.closest ? el.closest('.slot') : null;
    if (slot && !slot.classList.contains('is-filled')) return slot;
    var best = null, bestD = Infinity;
    $$('.slot', els.slots).forEach(function (s) {
      if (s.classList.contains('is-filled')) return;
      var r = s.getBoundingClientRect();
      var d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
      if (d < bestD) { bestD = d; best = s; }
    });
    return bestD <= 52 ? best : null;
  }

  function highlight(slot) {
    $$('.slot.is-hot', els.slots).forEach(function (s) { if (s !== slot) s.classList.remove('is-hot'); });
    if (slot) slot.classList.add('is-hot');
  }

  function onPointerDown(e) {
    var chip = e.target.closest && e.target.closest('.organ-chip');
    if (!chip || state.locked || state.drag) return;
    if (e.button !== undefined && e.button > 0) return;
    if (chip.classList.contains('is-gone')) return;

    var rect = chip.getBoundingClientRect();
    var ghost = chip.cloneNode(true);
    ghost.classList.add('ghost');
    ghost.classList.remove('is-selected');
    ghost.style.width = rect.width + 'px';
    ghost.style.height = rect.height + 'px';
    document.body.appendChild(ghost);

    state.drag = {
      id: chip.dataset.organ, chip: chip, ghost: ghost,
      dx: e.clientX - rect.left, dy: e.clientY - rect.top,
      x0: e.clientX, y0: e.clientY, moved: false, pid: e.pointerId
    };
    chip.style.opacity = '.3';
    moveGhost(e.clientX, e.clientY);
    try { chip.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  }

  function onPointerMove(e) {
    var d = state.drag;
    if (!d) return;
    if (Math.abs(e.clientX - d.x0) > 6 || Math.abs(e.clientY - d.y0) > 6) d.moved = true;
    moveGhost(e.clientX, e.clientY);
    highlight(slotAt(e.clientX, e.clientY));
    e.preventDefault();
  }

  function endDrag(e) {
    var d = state.drag;
    if (!d) return;
    state.drag = null;
    if (d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    d.chip.style.opacity = '';
    highlight(null);
    if (!d.moved) { toggleSelect(d.id); return; }
    var slot = slotAt(e.clientX, e.clientY);
    if (slot) attempt(slot, d.id);
  }

  function toggleSelect(id) {
    state.selected = state.selected === id ? null : id;
    $$('.organ-chip', els.tray).forEach(function (c) {
      c.classList.toggle('is-selected', c.dataset.organ === state.selected);
    });
    if (state.selected) els.trayHint.classList.add('is-hidden');
  }

  function attempt(slotEl, organId) {
    var sys = currentSystem();
    if (!sys || state.locked) return;
    if (state.placed[organId]) return;
    if (slotEl.classList.contains('is-filled')) return;
    var organ = null;
    for (var i = 0; i < sys.organs.length; i++) { if (sys.organs[i].id === organId) organ = sys.organs[i]; }
    if (!organ) return;
    if (slotEl.dataset.slot === organId) place(slotEl, organ);
    else miss(slotEl, organ);
  }

  function place(slotEl, organ) {
    state.placed[organ.id] = true;
    state.score += 10;
    slotEl.classList.add('is-filled');
    slotEl.classList.remove('is-hint');
    slotEl.innerHTML = iconSvg(organ.icon, organ.tint);
    slotEl.setAttribute('aria-label', organ.name + ' placed');

    var chip = $('.organ-chip[data-organ="' + organ.id + '"]', els.tray);
    if (chip) { chip.classList.add('is-gone'); chip.setAttribute('aria-hidden', 'true'); chip.style.opacity = ''; }
    state.selected = null;
    els.trayHint.classList.add('is-hidden');

    sparkle(slotEl);
    showToast('Correct', organ.name, organ.fn, 2600, 'good');
    beep('good');
    bumpScore();
    updateHud();
    var sysNow = currentSystem();
    if (placedInRound(sysNow, state.round) === roundOrgans(sysNow, state.round).length) nextRoundOrFinish();
  }

  function miss(slotEl, organ) {
    state.score = Math.max(0, state.score - 3);
    state.misses++;
    slotEl.classList.add('is-wrong');
    window.setTimeout(function () { slotEl.classList.remove('is-wrong'); }, 460);
    showToast('Not quite', organ.name, organ.fn, 5200, 'bad');
    beep('bad');
    bumpScore();
    updateHud();
  }

  /* ---------------- challenge mode ---------------- */

  function startChallengeTimer() {
    state.challenge = { on: true, left: 100, hints: 0, timer: null };
    els.timerChip.hidden = false;
    els.hintBtn.hidden = false;
    els.challengeBtn.hidden = true;
    els.timerChip.classList.remove('is-low');
    paintTimer();
    state.challenge.timer = window.setInterval(function () {
      state.challenge.left--;
      paintTimer();
      if (state.challenge.left <= 0) { stopChallenge(); timeUp(); }
    }, 1000);
  }

  function paintTimer() {
    var t = Math.max(0, state.challenge.left);
    var m = Math.floor(t / 60), s = t % 60;
    els.timerChip.textContent = m + ':' + (s < 10 ? '0' + s : s);
    els.timerChip.classList.toggle('is-low', t <= 20);
  }

  function stopChallenge() {
    if (state.challenge.timer) { window.clearInterval(state.challenge.timer); state.challenge.timer = null; }
    state.challenge.on = false;
    els.timerChip.hidden = true;
    els.hintBtn.hidden = true;
    els.challengeBtn.hidden = false;
  }

  function useHint() {
    if (state.locked || state.stage !== 1) return;
    var sys = currentSystem();
    if (!sys) return;
    var target = state.selected;
    if (!target || state.placed[target]) {
      var left = roundOrgans(sys, state.round).filter(function (o) { return !state.placed[o.id]; });
      if (!left.length) return;
      target = left[0].id;
    }
    var slot = $('.slot[data-slot="' + target + '"]', els.slots);
    if (!slot) return;
    slot.classList.add('is-hint');
    window.setTimeout(function () { slot.classList.remove('is-hint'); }, 2600);
    state.score = state.challenge.on ? state.score - 5 : Math.max(0, state.score - 5);
    state.challenge.hints++;
    bumpScore();
    updateHud();
    showToast('Hint', 'Costs 5 points', 'That spot is where ' + findOrgan(target).organ.name + ' belongs.', 2400, 'bad');
    beep('bad');
  }

  function timeUp() {
    state.locked = true;
    var sys = currentSystem();
    var placed = placedCount();
    showComplete({
      title: "Time's up",
      points: state.score,
      missesText: placed + ' of ' + roundOrgans(sys, state.round).length + ' placed in this round',
      stars: 0,
      recap: null,
      primaryLabel: 'Try again',
      primaryAction: function () { startLevel(state.systemId, { challenge: true }); },
      secondaryLabel: 'Play without timer',
      secondaryAction: function () { startLevel(state.systemId); },
      hideLink: true,
      confetti: false
    });
  }

  /* ---------------- feedback ---------------- */

  function bumpScore() {
    els.scoreBox.classList.remove('bump');
    void els.scoreBox.offsetWidth;
    els.scoreBox.classList.add('bump');
  }

  function sparkle(slotEl) {
    var r = slotEl.getBoundingClientRect();
    for (var i = 0; i < 6; i++) {
      var s = document.createElement('span');
      s.className = 'spark';
      var a = (Math.PI * 2 * i) / 6;
      s.style.left = (r.left + r.width / 2 - 4) + 'px';
      s.style.top = (r.top + r.height / 2 - 4) + 'px';
      s.style.position = 'fixed';
      s.style.setProperty('--dx', Math.cos(a) * 34 + 'px');
      s.style.setProperty('--dy', Math.sin(a) * 34 + 'px');
      document.body.appendChild(s);
      window.setTimeout(function (node) { return function () { node.remove(); }; }(s), 700);
    }
  }

  function showToast(tag, title, body, ms, kind) {
    els.toastTag.textContent = tag;
    els.toastTitle.textContent = title;
    els.toastBody.textContent = body;
    els.toast.classList.toggle('is-good', kind === 'good');
    els.toast.hidden = false;
    requestAnimationFrame(function () { els.toast.classList.add('is-in'); });
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(hideToast, ms || 5200);
  }

  function hideToast() {
    window.clearTimeout(state.toastTimer);
    els.toast.classList.remove('is-in');
    window.setTimeout(function () { els.toast.hidden = true; }, 240);
  }

  /* ---------------- audio ---------------- */

  var actx = null;
  function beep(kind) {
    if (navigator.vibrate) {
      try { navigator.vibrate(kind === 'bad' ? [18, 45, 18] : kind === 'win' ? [12, 40, 12, 40, 30] : 12); } catch (e) {}
    }
    if (!state.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      var t0 = actx.currentTime;
      var tone = function (freq, start, dur, type, gain) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = type || 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t0 + start);
        g.gain.linearRampToValueAtTime(gain || 0.08, t0 + start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
        o.connect(g); g.connect(actx.destination);
        o.start(t0 + start); o.stop(t0 + start + dur + 0.03);
      };
      if (kind === 'good') { tone(660, 0, 0.12, 'triangle'); tone(990, 0.085, 0.16, 'triangle'); }
      else if (kind === 'bad') { tone(196, 0, 0.16, 'sawtooth', 0.05); tone(147, 0.09, 0.2, 'sawtooth', 0.045); }
      else if (kind === 'win') { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.24, 'triangle'); }); }
    } catch (e) {}
  }

  /* ---------------- modal ---------------- */

  /* Live results: the player's name, and whether the score reached the teacher.
     Only shown when the class backend is configured; otherwise the modal is
     exactly as before. */
  function showSend(systemId) {
    if (!els.sendRow) return;
    if (!systemId || !window.BodysseySync || !window.BodysseySync.enabled()) {
      els.sendRow.hidden = true;
      return;
    }
    els.sendRow.hidden = false;
    els.sendName.value = store.get('bb.name', '') || '';
    paintSend(window.BodysseySync.status());
    if (els.sendName.value) window.BodysseySync.submit(systemId);
  }

  function paintSend(status) {
    if (!els.sendRow || els.sendRow.hidden) return;
    var named = !!String(els.sendName.value || '').trim();
    els.sendMsg.hidden = false;
    els.sendMsg.classList.remove('is-bad');
    if (!named) {
      els.sendMsg.textContent = 'Your name and this score go to your teacher. Leave it blank to play without sending anything.';
    } else if (status === 'sent') {
      els.sendMsg.textContent = 'Sent to your teacher.';
    } else if (status === 'queued') {
      els.sendMsg.textContent = 'Saved on this device. It goes out when you are back online.';
    } else {
      els.sendMsg.textContent = 'Sending\u2026';
    }
  }

  function showComplete(o) {
    var stars = o.stars || 0;
    els.stars.hidden = !stars;
    els.stars.innerHTML = [0, 1, 2].map(function (i) {
      return '<span class="' + (i < stars ? '' : 'dim') + '">★</span>';
    }).join('');
    els.modalTitle.textContent = o.title || 'System complete';
    els.points.textContent = o.points;
    els.misses.textContent = o.missesText != null ? o.missesText : (o.misses + (o.misses === 1 ? ' miss' : ' misses'));
    els.recap.hidden = !o.recap;
    els.recap.innerHTML = o.recap || '';
    els.replayBtn.textContent = o.secondaryLabel || 'Play again';
    els.replayBtn.onclick = function () { els.modal.hidden = true; (o.secondaryAction || function () {})(); };
    els.nextBtn.textContent = o.primaryLabel || 'Next';
    els.nextBtn.onclick = function () { els.modal.hidden = true; (o.primaryAction || openHome)(); };
    els.homeBtn.hidden = !!o.hideLink;
    els.homeBtn.onclick = function () { els.modal.hidden = true; openHome(); };
    showSend(o.sendFor);
    els.modal.hidden = false;
    var card = els.modal.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
    if (o.confetti) { beep('win'); confetti(); }
  }

  function finish() {
    state.locked = true;
    stopChallenge();
    var sys = currentSystem();
    var stars = state.misses <= 1 ? 3 : state.misses <= 3 ? 2 : 1;
    var best = store.get('bb.best.' + sys.id, null);
    if (!best || state.score > best.score) store.set('bb.best.' + sys.id, { score: state.score, stars: stars });
    markStage(sys.id, 1);

    window.setTimeout(function () {
      var recap = sys.organs.map(function (o) {
        return '<div class="recap-row">' + iconSvg(o.icon, o.tint) +
          '<div><b>' + escapeHtml(o.name) + '</b><span>' + escapeHtml(o.fn) + '</span></div></div>';
      }).join('');
      showComplete({
        title: 'Stage 1 complete',
        sendFor: sys.id,
        points: state.score,
        misses: state.misses,
        stars: stars,
        recap: recap,
        primaryLabel: 'Stage 2 · Match',
        primaryAction: function () { startStage2(sys.id); },
        secondaryLabel: 'Play again',
        secondaryAction: function () { startLevel(sys.id); },
        confetti: true
      });
      renderHome();
    }, 460);
  }

  function nextSystem(id) {
    for (var i = 0; i < SYSTEMS.length; i++) {
      if (SYSTEMS[i].id === id) return SYSTEMS[i + 1] || null;
    }
    return null;
  }

  function confetti() {
    var sys = currentSystem() || { color: '#f59e0b', color2: '#fb923c' };
    var colors = [sys.color, sys.color2, '#a855f7', '#22d3ee', '#facc15'];
    for (var i = 0; i < 22; i++) {
      var c = document.createElement('span');
      c.className = 'confetti';
      c.style.left = (8 + Math.random() * 84) + '%';
      c.style.top = '8%';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
      c.style.setProperty('--dy', (300 + Math.random() * 320) + 'px');
      c.style.setProperty('--dur', (1.3 + Math.random() * 0.9) + 's');
      els.modal.appendChild(c);
      window.setTimeout(function (node) { return function () { node.remove(); }; }(c), 2600);
    }
  }

  /* ---------------- quiz engine (stage 2, stage 3, case bank) ---------------- */

  function startQuiz(cfg) {
    state.quiz = {
      title: cfg.title, items: cfg.items, i: 0, score: 0, correct: 0,
      nextLabel: cfg.nextLabel, onNext: cfg.onNext,
      doneTitle: cfg.doneTitle || 'Complete',
      onComplete: cfg.onComplete
    };
    show('cases');
    renderQuizItem();
  }

  function renderQuizItem() {
    var q = state.quiz;
    if (!q) return;
    if (q.i >= q.items.length) { renderQuizSummary(); return; }
    var it = q.items[q.i];
    els.caseTitle.textContent = q.title;
    els.caseProgress.textContent = (q.i + 1) + ' / ' + q.items.length;
    els.caseScore.textContent = q.score;

    var opts = shuffled(it.options).map(function (id) {
      var f = findOrgan(id);
      var nm = f ? f.organ.name : (it.names && it.names[id]) || null;
      if (!nm) return '';
      var ico = f ? iconSvg(f.organ.icon, f.organ.tint || f.system.color) : iconSvg('nutrient', '#a78bfa');
      return '<button class="case-opt" type="button" data-organ="' + id + '">' +
        ico + '<span>' + escapeHtml(nm) + '</span></button>';
    }).join('');

    els.caseBody.innerHTML =
      '<div class="case-inner" id="case-inner">' +
        '<div class="case-card">' +
          '<span class="case-tag">' + escapeHtml(it.tag) + '</span>' +
          '<p class="case-prompt">' + escapeHtml(it.prompt) + '</p>' +
        '</div>' +
        '<p class="case-q">' + escapeHtml(it.q || 'Which organ is responsible?') + '</p>' +
        '<div class="case-options" id="case-options">' + opts + '</div>' +
      '</div>';
    els.caseBody.scrollTop = 0;
  }

  function answerQuiz(btn) {
    var q = state.quiz;
    var it = q.items[q.i];
    var chosen = btn.dataset.organ;
    var right = chosen === it.answerId;

    $$('.case-opt', els.caseBody).forEach(function (b) {
      b.disabled = true;
      if (b.dataset.organ === it.answerId) b.classList.add('is-right');
      else if (b === btn) b.classList.add('is-wrong');
      else b.classList.add('is-dim');
    });

    if (right) { q.score += 10; q.correct++; }
    els.caseScore.textContent = q.score;
    beep(right ? 'good' : 'bad');

    var panel = document.createElement('div');
    panel.className = 'case-answer';
    panel.innerHTML =
      '<p class="case-answer-title">' + (right ? 'Correct · ' : 'Not quite · ') + escapeHtml(it.answerTitle) +
      ' <span style="font-weight:700;color:#8b7bb8">(' + escapeHtml(it.answerMeta) + ')</span></p>' +
      '<p class="case-answer-body">' + escapeHtml(it.answerBody) + '</p>';

    var inner = $('#case-inner', els.caseBody) || els.caseBody;
    inner.appendChild(panel);

    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn btn-primary case-next';
    next.textContent = q.i + 1 >= q.items.length ? 'See results' : 'Next';
    next.addEventListener('click', function () { q.i++; renderQuizItem(); });
    inner.appendChild(next);
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderQuizSummary() {
    var q = state.quiz;
    var total = q.items.length;
    els.caseProgress.textContent = total + ' / ' + total;
    els.caseScore.textContent = q.score;
    if (q.onComplete) q.onComplete(q);
    els.caseBody.innerHTML =
      '<div class="case-inner"><div class="case-card case-summary">' +
        '<h2>' + escapeHtml(q.doneTitle) + '</h2>' +
        '<div class="big">' + q.correct + ' / ' + total + '</div>' +
        '<p>right on the first try · ' + q.score + ' points</p>' +
        '<div class="modal-actions">' +
          '<button class="btn btn-ghost" type="button" id="quiz-home">Back home</button>' +
          '<button class="btn btn-primary" type="button" id="quiz-next">' + escapeHtml(q.nextLabel || 'Play again') + '</button>' +
        '</div>' +
      '</div></div>';
    $('#quiz-home', els.caseBody).addEventListener('click', openHome);
    $('#quiz-next', els.caseBody).addEventListener('click', function () { (q.onNext || openHome)(); });
    beep('win');
  }

  /* ---------------- stage 2: match organ to function ---------------- */

  function startStage2(id) {
    var sys = systemById(id);
    if (!sys) { openHome(); return; }
    state.systemId = id;
    state.stage = 2;
    document.documentElement.style.setProperty('--accent', sys.color);
    document.documentElement.style.setProperty('--accent2', sys.color2);

    var items = shuffled(sys.organs).map(function (o) {
      var others = sys.organs.filter(function (x) { return x.id !== o.id; });
      var distract = shuffled(others).slice(0, 3).map(function (x) { return x.id; });
      return {
        tag: 'Match the function',
        prompt: '“' + firstClause(o.fn) + '.”',
        q: 'Which organ does this?',
        options: [o.id].concat(distract),
        answerId: o.id,
        answerTitle: o.name,
        answerMeta: sys.name,
        answerBody: o.fn
      };
    });

    startQuiz({
      title: (sys.short || sys.name) + ' · Match',
      items: items,
      doneTitle: 'Stage 2 complete',
      nextLabel: 'Stage 3 · Clinical case',
      onComplete: function () { markStage(id, 2); renderHome(); },
      onNext: function () { startStage3(id); }
    });
  }

  /* ---------------- stage 3: the clinical case ---------------- */

  function startStage3(id) {
    var sys = systemById(id);
    if (!sys) { openHome(); return; }
    state.systemId = id;
    state.stage = 3;
    document.documentElement.style.setProperty('--accent', sys.color);
    document.documentElement.style.setProperty('--accent2', sys.color2);

    var sysCases = CASES.filter(function (c) {
      if (c.system) return c.system === id;
      var f = findOrgan(c.organ);
      return f && f.system.id === id;
    });

    var items = sysCases.map(function (c, n) {
      var f = findOrgan(c.organ);
      return {
        tag: 'Clinical case ' + (n + 1) + ' of ' + sysCases.length,
        prompt: c.prompt,
        q: c.q || 'Which organ is responsible?',
        options: c.options,
        answerId: c.organ,
        answerName: c.organ,
        names: c.names || null,
        answerTitle: f ? f.organ.name : (c.names && c.names[c.organ]) || c.organ,
        answerMeta: f ? f.system.name : 'Nutrition',
        answerBody: c.answer
      };
    });

    if (!items.length) { openHome(); return; }
    var next = nextSystem(id);

    startQuiz({
      title: (sys.short || sys.name) + ' · Case',
      items: items,
      doneTitle: 'System complete',
      nextLabel: next ? 'Next: ' + (next.short || next.name) : 'Back to systems',
      onComplete: function () { markStage(id, 3); renderHome(); },
      onNext: function () { if (next) openLevel(next.id); else openHome(); }
    });
  }

  /* ---------------- case bank ---------------- */

  function startCases() {
    if (!CASES.length) { show('home'); return; }
    var items = CASES.map(function (c, n) {
      var f = findOrgan(c.organ);
      return {
        tag: 'Case ' + (n + 1) + ' of ' + CASES.length,
        prompt: c.prompt,
        q: c.q || 'Which organ is responsible?',
        options: c.options,
        answerId: c.organ,
        names: c.names || null,
        answerTitle: f ? f.organ.name : (c.names && c.names[c.organ]) || c.organ,
        answerMeta: f ? f.system.name : 'Nutrition',
        answerBody: c.answer
      };
    });
    startQuiz({
      title: 'Clinical cases',
      items: shuffled(items),
      doneTitle: 'Cases complete',
      nextLabel: 'Play again',
      onNext: startCases
    });
  }

  /* ---------------- study mode ---------------- */

  function startStudy(id) {
    var sys = systemById(id);
    if (!sys) { openHome(); return; }
    state.systemId = id;
    state.stage = 0;
    state.studyRound = 0;
    document.documentElement.style.setProperty('--accent', sys.color);
    document.documentElement.style.setProperty('--accent2', sys.color2);

    els.sheet.hidden = true;
    renderStudyRound();
    show('study');
    requestAnimationFrame(fitStage);
  }

  /* Study mode reads one round at a time, with a tab per round. */
  function renderStudyRound() {
    var sys = currentSystem();
    if (!sys) return;
    var list = roundOrgans(sys, state.studyRound);
    var total = roundCount(sys);

    els.studyName.textContent = sys.short || sys.name;
    els.studyStageArt.innerHTML = stageArtHtml(sys, state.studyRound);

    if (els.studyRounds) {
      els.studyRounds.hidden = total <= 1;
      els.studyRounds.innerHTML = total > 1 ? sys.rounds.map(function (r, i) {
        return '<button class="round-tab' + (i === state.studyRound ? ' is-on' : '') +
          '" type="button" data-round="' + i + '">' + escapeHtml(r.name) + '</button>';
      }).join('') : '';
    }

    els.studySlots.innerHTML = list.map(function (o) {
      return '<button class="slot is-filled" type="button" data-organ="' + o.id + '" ' +
        'style="left:' + o.x + '%;top:' + o.y + '%" aria-label="' + escapeHtml(o.name) + '">' +
        iconSvg(o.icon, o.tint) + '</button>';
    }).join('');

    els.studyList.innerHTML = list.map(function (o) {
      return '<button class="study-row" type="button" data-organ="' + o.id + '">' +
        iconSvg(o.icon, o.tint) +
        '<span class="sr-main"><b>' + escapeHtml(o.name) + '</b><span>' + escapeHtml(o.fn) + '</span></span>' +
        '<span class="sr-go" aria-hidden="true">›</span></button>';
    }).join('');

    requestAnimationFrame(fitStudyStage);
  }

  if (els.studyRounds) {
    els.studyRounds.addEventListener('click', function (e) {
      var b = e.target.closest('.round-tab');
      if (!b) return;
      state.studyRound = Number(b.dataset.round) || 0;
      renderStudyRound();
    });
  }

  function openSheet(organId) {
    var f = findOrgan(organId);
    if (!f) return;
    state.studyOrgan = organId;
    els.sheetName.textContent = f.organ.name;
    els.sheetSys.textContent = f.system.name;
    els.sheetFn.textContent = f.organ.fn;
    els.sheet.hidden = false;
  }

  function closeSheet() { els.sheet.hidden = true; state.studyOrgan = null; }

  /* ---------------- routing ---------------- */

  function show(which) {
    els.home.classList.toggle('is-active', which === 'home');
    els.game.classList.toggle('is-active', which === 'game');
    els.study.classList.toggle('is-active', which === 'study');
    els.cases.classList.toggle('is-active', which === 'cases');
    els.classScreen.classList.toggle('is-active', which === 'class');
    els.home.scrollTop = 0;
    if (which !== 'game' && which !== 'study') {
      document.documentElement.style.setProperty('--accent', '#f59e0b');
      document.documentElement.style.setProperty('--accent2', '#fb923c');
    }
    if (which === 'home') renderHome();
  }

  function openHome() {
    if (!location.hash || location.hash === '#/') { show('home'); }
    else location.hash = '#/';
  }

  function openLevel(id) {
    if (location.hash === '#/' + id) startLevel(id);
    else location.hash = '#/' + id;
  }

  function openStudy(id) {
    var h = '#/study/' + id;
    if (location.hash === h) startStudy(id);
    else location.hash = h;
  }

  function openCases() {
    if (location.hash === '#/cases') startCases();
    else location.hash = '#/cases';
  }

  function route() {
    var hash = location.hash || '';
    if (hash === '#/class') { openClass(); return; }
    if (hash === '#/cases') { startCases(); return; }
    var st = /^#\/study\/([a-z0-9-]+)$/i.exec(hash);
    if (st && systemById(st[1])) { startStudy(st[1]); return; }
    var m = /^#\/([a-z0-9-]+)$/i.exec(hash);
    if (m && systemById(m[1])) {
      var wantChallenge = state.pendingChallenge === m[1];
      state.pendingChallenge = null;
      startLevel(m[1], wantChallenge ? { challenge: true } : undefined);
      return;
    }
    show('home');
  }

  /* ---------------- wiring ---------------- */

  els.levelList.addEventListener('click', function (e) {
    var card = e.target.closest('.level-card');
    if (card) openLevel(card.dataset.system);
  });

  els.backBtn.addEventListener('click', openHome);
  els.casesBack.addEventListener('click', openHome);
  els.studyBack.addEventListener('click', openHome);
  els.casesCard.addEventListener('click', openCases);

  els.studyPlay.addEventListener('click', function () { openLevel(state.systemId); });
  els.studyBtn.addEventListener('click', function () { openStudy(state.systemId); });
  els.challengeBtn.addEventListener('click', function () { startLevel(state.systemId, { challenge: true }); });
  els.hintBtn.addEventListener('click', useHint);

  $$('.stage-pill', els.stageBar).forEach(function (p) {
    p.addEventListener('click', function () {
      var n = Number(p.dataset.stage);
      var id = state.systemId;
      if (!id) return;
      if (n === 1) startLevel(id);
      else if (n === 2) startStage2(id);
      else startStage3(id);
    });
  });

  els.studyList.addEventListener('click', function (e) {
    var row = e.target.closest('.study-row');
    if (row) openSheet(row.dataset.organ);
  });
  els.studySlots.addEventListener('click', function (e) {
    var slot = e.target.closest('.slot');
    if (slot) openSheet(slot.dataset.organ);
  });
  els.sheetClose.addEventListener('click', closeSheet);
  els.sheet.addEventListener('click', function (e) { if (e.target === els.sheet) closeSheet(); });

  els.tray.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('pointermove', onPointerMove, { passive: false });
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', function () {
    var d = state.drag;
    if (!d) return;
    state.drag = null;
    if (d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    d.chip.style.opacity = '';
    highlight(null);
  });

  els.tray.addEventListener('click', function (e) {
    var chip = e.target.closest('.organ-chip');
    if (chip && e.detail === 0) toggleSelect(chip.dataset.organ);
  });

  els.slots.addEventListener('click', function (e) {
    var slot = e.target.closest('.slot');
    if (!slot || !state.selected) return;
    var id = state.selected;
    $$('.organ-chip', els.tray).forEach(function (c) { c.classList.remove('is-selected'); });
    state.selected = null;
    attempt(slot, id);
  });

  els.caseBody.addEventListener('click', function (e) {
    var opt = e.target.closest('.case-opt');
    if (opt && !opt.disabled) answerQuiz(opt);
  });

  els.toastX.addEventListener('click', hideToast);
  els.toast.addEventListener('click', function (e) {
    if (e.target === els.toast || e.target === els.toastBody || e.target === els.toastTitle) hideToast();
  });

  els.soundBtn.addEventListener('click', function () {
    state.sound = !state.sound;
    store.set('bb.sound', state.sound);
    els.soundBtn.classList.toggle('is-muted', !state.sound);
    els.soundBtn.setAttribute('aria-pressed', String(state.sound));
    els.soundBtn.setAttribute('aria-label', state.sound ? 'Sound on' : 'Sound off');
    if (state.sound) beep('good');
  });

  window.addEventListener('resize', function () {
    if (els.game.classList.contains('is-active') || els.study.classList.contains('is-active')) fitStage();
  });
  window.addEventListener('orientationchange', function () { window.setTimeout(fitStage, 250); });
  window.addEventListener('hashchange', route);

  /* ---------------- install + offline ---------------- */

  var installPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installPrompt = e;
    els.installBtn.hidden = false;
  });
  els.installBtn.addEventListener('click', function () {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.then(function () {
      installPrompt = null;
      els.installBtn.hidden = true;
    });
  });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }



  /* ---------------- study / challenge pickers ---------------- */

  function openPick(mode) {
    state.pickMode = mode;
    els.pickTitle.textContent = mode === 'study' ? 'Study mode' : 'Challenge mode';
    els.pickLead.textContent = mode === 'study'
      ? 'Pick a system to read. No play needed.'
      : 'Pick a system to play against the 100-second timer.';
    els.pickList.innerHTML = SYSTEMS.map(function (sys) {
      return '<button class="pick-row" type="button" data-system="' + sys.id + '">' +
        '<span class="pick-art">' + sysArt(sys.id) + '</span>' +
        '<b>' + escapeHtml(sys.name) + '</b><span class="pick-go" aria-hidden="true">›</span></button>';
    }).join('');
    els.pickSheet.hidden = false;
  }

  function pickGo(id) {
    var mode = state.pickMode;
    els.pickSheet.hidden = true;
    if (mode === 'study') {
      if (location.hash === '#/study/' + id) startStudy(id);
      else location.hash = '#/study/' + id;
    } else {
      state.pendingChallenge = id;
      if (location.hash === '#/' + id) startLevel(id, { challenge: true });
      else location.hash = '#/' + id;
    }
  }

  els.studyModeBtn.addEventListener('click', function () { openPick('study'); });
  els.challengeModeBtn.addEventListener('click', function () { openPick('challenge'); });
  els.pickClose.addEventListener('click', function () { els.pickSheet.hidden = true; });
  els.pickSheet.addEventListener('click', function (e) { if (e.target === els.pickSheet) els.pickSheet.hidden = true; });
  els.pickList.addEventListener('click', function (e) {
    var row = e.target.closest('.pick-row');
    if (row) pickGo(row.dataset.system);
  });

  /* ---------------- results code + class mode ---------------- */

  function b64url(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function unb64url(str) {
    var s2 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s2.length % 4) s2 += '=';
    var bin = atob(s2), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function myResults() {
    var out = {};
    SYSTEMS.forEach(function (sys) {
      var b = store.get('bb.best.' + sys.id, null), st = stagesDone(sys.id);
      if (b || st) out[sys.id] = { p: b ? b.score : 0, s: b ? b.stars : 0, t: st };
    });
    return out;
  }

  function makeCode() {
    /* Only a name the player actually typed is kept. An empty field keeps nothing,
       so nothing is sent for that player. */
    var typed = (els.codeName.value || '').trim().slice(0, 24);
    store.set('bb.name', typed);
    var payload = { v: 1, n: typed || 'Player', d: new Date().toISOString().slice(0, 10), s: myResults() };
    return 'BOD1.' + b64url(JSON.stringify(payload));
  }

  function openCodeSheet() {
    els.codeName.value = store.get('bb.name', '') || '';
    els.codeOut.value = makeCode();
    els.codeMsg.hidden = true;
    els.codeSheet.hidden = false;
  }

  function copyCode() {
    var text = els.codeOut.value;
    var done = function (ok) {
      els.codeMsg.hidden = false;
      els.codeMsg.classList.toggle('is-bad', !ok);
      els.codeMsg.textContent = ok ? 'Copied. Send it to your teacher.' : 'Select the code above and copy it.';
    };
    var fallback = function () {
      els.codeOut.focus(); els.codeOut.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
  }

  function decodeCode(code) {
    try {
      var o = JSON.parse(unb64url(code.slice(5)));
      if (!o || o.v !== 1 || !o.s || typeof o.s !== 'object') return null;
      var rows = {};
      SYSTEMS.forEach(function (sys) {
        var v = o.s[sys.id];
        if (v && typeof v === 'object') {
          rows[sys.id] = { p: Number(v.p) || 0, s: Number(v.s) || 0, t: Number(v.t) || 0 };
        }
      });
      return { name: String(o.n || 'Player').slice(0, 24), date: String(o.d || ''), rows: rows };
    } catch (e) { return null; }
  }

  function totalOf(r) {
    var t = 0;
    Object.keys(r.rows || {}).forEach(function (k) { t += r.rows[k].p || 0; });
    return t;
  }

  function savedClass() { return store.get('bb.class', []) || []; }

  function mergeClass(incoming) {
    var list = savedClass();
    incoming.forEach(function (r) {
      var at = -1;
      for (var k = 0; k < list.length; k++) {
        if (String(list[k].name).toLowerCase() === r.name.toLowerCase()) { at = k; break; }
      }
      if (at >= 0) { if (String(r.date) >= String(list[at].date)) list[at] = r; }
      else list.push(r);
    });
    list.sort(function (a, b) { return totalOf(b) - totalOf(a) || String(a.name).localeCompare(String(b.name)); });
    store.set('bb.class', list);
    return list;
  }

  function openClass() { show('class'); renderClass(); }

  function goClass() {
    if (location.hash === '#/class') openClass();
    else location.hash = '#/class';
  }

  function renderClass() {
    var list = savedClass();
    els.classCount.textContent = list.length + (list.length === 1 ? ' player' : ' players');
    if (!list.length) { els.classTableWrap.hidden = true; return; }
    var head = '<tr><th>Player</th>' + SYSTEMS.map(function (sys) {
      return '<th>' + escapeHtml(sys.short || sys.name) + '</th>';
    }).join('') + '<th>Total</th></tr>';
    var body = list.map(function (r) {
      var cells = SYSTEMS.map(function (sys) {
        var v = r.rows && r.rows[sys.id];
        return '<td>' + (v && v.p ? v.p : '–') + '</td>';
      }).join('');
      return '<tr><td><b>' + escapeHtml(r.name) + '</b></td>' + cells + '<td><b>' + totalOf(r) + '</b></td></tr>';
    }).join('');
    var avg = SYSTEMS.map(function (sys) {
      var sum = 0, n = 0;
      list.forEach(function (r) {
        var v = r.rows && r.rows[sys.id];
        if (v && v.p) { sum += v.p; n++; }
      });
      return '<td>' + (n ? Math.round(sum / n) : '–') + '</td>';
    }).join('');
    var classAvg = Math.round(list.reduce(function (a, r) { return a + totalOf(r); }, 0) / list.length);
    els.classTableWrap.innerHTML = '<table class="class-table"><thead>' + head + '</thead><tbody>' + body +
      '<tr class="is-avg"><td>Class average</td>' + avg + '<td>' + classAvg + '</td></tr></tbody></table>' +
      '<p class="class-note">Scroll sideways for the other systems. The CSV has every column.</p>';
    els.classTableWrap.hidden = false;
  }

  function readCodes() {
    var text = els.classCodes.value || '';
    var found = text.match(/BOD1\.[A-Za-z0-9_-]+/g) || [];
    els.classMsg.hidden = false;
    els.classMsg.classList.remove('is-bad');
    if (!found.length) {
      els.classMsg.classList.add('is-bad');
      els.classMsg.textContent = 'No result codes found. Paste the whole code, starting with BOD1.';
      return;
    }
    var rows = [], bad = 0;
    found.forEach(function (c) {
      var d = decodeCode(c);
      if (d) rows.push(d); else bad++;
    });
    var list = mergeClass(rows);
    renderClass();
    els.classCodes.value = '';
    els.classMsg.textContent = rows.length + ' code' + (rows.length === 1 ? '' : 's') + ' read · ' +
      list.length + ' player' + (list.length === 1 ? '' : 's') + ' in the table' +
      (bad ? ' · ' + bad + ' could not be read' : '');
  }

  function csvCell(t) {
    t = String(t);
    return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }

  function exportCsv() {
    var list = savedClass();
    els.classMsg.hidden = false;
    els.classMsg.classList.remove('is-bad');
    if (!list.length) {
      els.classMsg.classList.add('is-bad');
      els.classMsg.textContent = 'Nothing to export yet: read some codes first.';
      return;
    }
    var lines = [['Player'].concat(SYSTEMS.map(function (sys) { return sys.short || sys.name; })).concat(['Total']).join(',')];
    list.forEach(function (r) {
      var cells = [csvCell(r.name)];
      SYSTEMS.forEach(function (sys) {
        var v = r.rows && r.rows[sys.id];
        cells.push(v && v.p ? v.p : '');
      });
      cells.push(totalOf(r));
      lines.push(cells.join(','));
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'bodyssey-class.csv';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    els.classMsg.textContent = 'Exported ' + list.length + ' player' + (list.length === 1 ? '' : 's') + ' as a CSV file.';
  }

  els.myCodeBtn.addEventListener('click', openCodeSheet);
  els.classBtn.addEventListener('click', goClass);
  els.classBack.addEventListener('click', openHome);
  els.codeClose.addEventListener('click', function () { els.codeSheet.hidden = true; });
  els.codeSheet.addEventListener('click', function (e) { if (e.target === els.codeSheet) els.codeSheet.hidden = true; });
  els.codeName.addEventListener('input', function () { els.codeOut.value = makeCode(); });
  els.codeCopy.addEventListener('click', copyCode);
  if (els.sendName) {
    els.sendName.addEventListener('input', function () {
      var name = String(els.sendName.value || '').trim().slice(0, 24);
      store.set('bb.name', name);
      if (name && state.systemId && window.BodysseySync) window.BodysseySync.submit(state.systemId);
      paintSend(window.BodysseySync ? window.BodysseySync.status() : '');
    });
    if (window.BodysseySync) window.BodysseySync.on(function (status) { paintSend(status); });
  }
  els.classRead.addEventListener('click', readCodes);
  els.classClear.addEventListener('click', function () { els.classCodes.value = ''; els.classMsg.hidden = true; });
  els.classExport.addEventListener('click', exportCsv);

  /* ---------------- boot ---------------- */

  els.soundBtn.classList.toggle('is-muted', !state.sound);
  els.soundBtn.setAttribute('aria-pressed', String(state.sound));
  renderHome();
  route();
  requestAnimationFrame(fitStage);

  window.Bodyssey = {
    state: state,
    startLevel: startLevel,
    startStudy: startStudy,
    startStage2: startStage2,
    startStage3: startStage3,
    startCases: startCases,
    makeCode: makeCode,
    readCodes: readCodes,
    decodeCode: decodeCode,
    systems: SYSTEMS,
    cases: CASES
  };
})();
