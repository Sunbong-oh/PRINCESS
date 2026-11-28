/* Princess Talk — 🌟 오늘의 퀴즈 (4살 영어 스무고개 · 운전 중 듣기용)

   화면을 보지 않아도 되도록, 시작만 누르면 끝까지 소리로 자동 진행합니다.
     "Number one!"
     단서1 "Is it an animal?" → "Yes!" → (생각할 시간)
     단서2 "Is it a pet?"     → "Yes!" → (생각할 시간)
     단서3 "Does it say woof woof?" → "Yes!" → (생각할 시간)
     "What is it?" → (생각할 시간) → "It's… Dog! Dog!" → 다음 문제
   · 아이가 중간에 맞히면 ⭕ 맞았어요(또는 🎤 자동 듣기)로 바로 칭찬 + 다음 문제.
   · ⏸ 잠깐 / ⏭ 넘기기 / 🔁 처음부터 — 운전 중에는 누르지 않아도 됩니다.
   · 하루 10문제: 날짜로 정해져서 하루 종일 같은 10문제, 다음 날엔 다른 10문제(120문항, 12일 한 바퀴).
   · 진행 중에는 화면이 꺼지지 않게 잠가 둡니다(Wake Lock, 지원하는 브라우저).
*/
(function () {
  'use strict';

  /* ------------------------------ helpers ------------------------------ */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = hashStr(String(seed)) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    rand = rand || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const pad = (n) => String(n).padStart(2, '0');
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function dayNumber(d) {
    d = d || new Date();
    return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  function words(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  const ROUND = 10;
  const RATE = 0.72;                 /* 4살 귀에 맞춘 느린 속도 */
  const NUM_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const PRAISES = ['Yes! Great job!', 'Wow! You got it!', 'Yes! Super!', 'Wonderful!', 'Amazing! Good job!'];
  const STICKERS = ['👑', '⭐', '💎', '🌸', '🦋', '🌟', '🎀', '🍓', '🍰', '🌈'];
  const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  const WAITS = { 4: '짧게', 7: '보통', 10: '길게' };

  const state = {
    round: [],
    index: 0,
    correct: [],
    clueAt: -1,          /* 지금 들려준 단서 번호 (-1 = 아직) */
    revealed: false,
    paused: false,
    bonus: false,
    wait: Number(store.get('pt.quiz.wait', 7)) || 7,
    mic: !!store.get('pt.quiz.mic', false),
    stickers: (store.get('pt.quiz.stickers', []) || []).filter((x) => typeof x === 'string'),
    days: (store.get('pt.quiz.days', []) || []).filter((x) => typeof x === 'string')
  };
  if (!WAITS[state.wait]) state.wait = 7;

  function topicOf(id) { return QUIZ_TOPICS.filter((t) => t.id === id)[0] || { ko: id, emoji: '❓' }; }
  function cur() { return state.round[state.index] || null; }

  /* ------------------------------ 오늘의 10문제 ------------------------------ */
  let SEQ = null;
  function sequence() {
    if (SEQ) return SEQ;
    const byTopic = {};
    QUIZ_TOPICS.forEach((t) => {
      byTopic[t.id] = shuffle(QUIZ_ITEMS.filter((i) => i.t === t.id), rng('pq2-topic-' + t.id));
    });
    const laps = Math.max.apply(null, QUIZ_TOPICS.map((t) => byTopic[t.id].length));
    const seq = [];
    for (let lap = 0; lap < laps; lap++) {
      shuffle(QUIZ_TOPICS.map((t) => t.id), rng('pq2-lap-' + lap)).forEach((tid) => {
        const it = byTopic[tid][lap];
        if (it) seq.push(it);
      });
    }
    SEQ = seq;
    return seq;
  }
  function todaySet(d) {
    const seq = sequence();
    const n = seq.length;
    const start = ((dayNumber(d) * ROUND) % n + n) % n;
    const picked = [];
    for (let i = 0; i < ROUND && i < n; i++) picked.push(seq[(start + i) % n]);
    return shuffle(picked, rng('pq2-day-' + dayKey(d)));
  }
  function bonusSet() {
    const today = todaySet();
    const rest = shuffle(QUIZ_ITEMS.filter((i) => today.indexOf(i) < 0));
    const seen = {};
    const out = [];
    rest.forEach((it) => { if (out.length < ROUND && !seen[it.t]) { seen[it.t] = 1; out.push(it); } });
    rest.forEach((it) => { if (out.length < ROUND && out.indexOf(it) < 0) out.push(it); });
    return out;
  }

  /* ------------------------------ 음성 ------------------------------ */
  const synth = window.speechSynthesis;
  let voice = null;
  function loadVoices() {
    if (!synth) return;
    const voices = synth.getVoices() || [];
    if (!voices.length) return;
    const en = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
    const prefer = ['Google US English', 'Samantha', 'Karen', 'Microsoft Aria', 'Microsoft Zira', 'Google UK English Female', 'Moira'];
    for (const name of prefer) {
      const hit = en.find((v) => v.name && v.name.indexOf(name) !== -1);
      if (hit) { voice = hit; return; }
    }
    voice = en.find((v) => /female|woman/i.test(v.name)) || en[0] || null;
  }
  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') synth.onvoiceschanged = loadVoices;
  }
  /* 화면 글자 "Baby ___" → 소리로는 "Baby, hmm hmm," */
  function spoken(text) {
    return String(text).replace(/\s*_{2,}\s*,?/g, ', hmm hmm, ').replace(/"/g, '');
  }
  function stopSpeak() { if (synth) { try { synth.cancel(); } catch (e) {} } }

  /* ------------------------------ 진행기 ------------------------------ */
  /* run 번호가 바뀌면(넘기기·잠깐·맞았어요) 진행 중이던 말하기·기다리기가 모두 멈춥니다. */
  let run = 0;
  let waitTimer = null;
  let waitResolve = null;
  function cancelRun() {
    run += 1;
    clearTimeout(waitTimer);
    if (waitResolve) { const r = waitResolve; waitResolve = null; r(false); }
    stopSpeak();
    stopListening();
    stopCountdown();
  }
  function say(text, my, opts) {
    opts = opts || {};
    return new Promise((resolve) => {
      if (my !== run) { resolve(false); return; }
      const t = spoken(text);
      let done = false;
      const fin = () => { if (done) return; done = true; clearTimeout(guard); resolve(my === run); };
      /* onend 가 오지 않는 기기를 위한 안전장치 */
      const guard = setTimeout(fin, 1500 + t.length * 95 / (opts.rate || RATE));
      if (!synth) { setTimeout(fin, 400 + t.length * 40); return; }
      try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(t);
        u.lang = 'en-US';
        if (voice) u.voice = voice;
        u.rate = opts.rate || RATE;
        u.pitch = opts.pitch || 1.12;
        u.onend = fin;
        u.onerror = fin;
        setTimeout(() => { if (my === run && !done) { try { synth.speak(u); } catch (e) { fin(); } } }, 60);
      } catch (e) { fin(); }
    });
  }
  function pause(ms, my) {
    return new Promise((resolve) => {
      if (my !== run) { resolve(false); return; }
      waitResolve = resolve;
      waitTimer = setTimeout(() => { waitResolve = null; resolve(my === run); }, ms);
    });
  }
  /* 생각할 시간: 카운트다운 막대를 보여 주고, 🎤 자동 듣기가 켜져 있으면 이때만 듣습니다 */
  async function think(ms, my) {
    startCountdown(ms);
    if (state.mic) startListening(my);
    const ok = await pause(ms, my);
    stopListening();
    stopCountdown();
    return ok;
  }

  /* 한 문제를 단서 from 번째부터 진행합니다 */
  async function playQuestion(from, noIntro) {
    const my = ++run;
    const c = cur();
    if (!c) return;
    state.revealed = false;
    renderClues();
    if (from <= 0 && !noIntro) {
      if (!(await say('Number ' + NUM_WORDS[state.index] + '! What is it?', my, { pitch: 1.18 }))) return;
      if (!(await pause(500, my))) return;
    }
    for (let i = Math.max(0, from); i < c.clues.length; i++) {
      state.clueAt = i;
      renderClues();
      if (!(await say(c.clues[i], my))) return;
      if (c.clues[i].indexOf('___') < 0) {
        if (!(await pause(350, my))) return;
        if (!(await say('Yes!', my, { rate: 0.9, pitch: 1.25 }))) return;
      }
      if (!(await think(state.wait * 1000, my))) return;
    }
    state.clueAt = c.clues.length;
    renderClues();
    if (!(await say('What is it?', my, { pitch: 1.2 }))) return;
    if (!(await think((state.wait + 2) * 1000, my))) return;
    await revealAndNext(my, false);
  }

  async function revealAndNext(my, won) {
    const c = cur();
    state.revealed = true;
    renderClues();
    if (won) {
      state.correct[state.index] = true;
      const st = addSticker();
      const praise = PRAISES[Math.floor(Math.random() * PRAISES.length)];
      toast(praise + ' ' + st, 'ok');
      confetti(36);
      if (!(await say(praise + ' ' + c.a + '!', my, { rate: 0.85, pitch: 1.2 }))) return;
    } else {
      if (!(await say('It\'s… ' + c.a + '! ' + c.a + '!', my))) return;
      if (!(await pause(600, my))) return;
      if (!(await say('Say it! ' + c.a + '!', my, { pitch: 1.18 }))) return;
      if (!(await pause(2500, my))) return;
    }
    if (!(await pause(1200, my))) return;
    next();
  }

  function next() {
    if (state.index >= state.round.length - 1) { finish(); return; }
    state.index += 1;
    state.clueAt = -1;
    renderQuestion();
    playQuestion(0);
  }

  /* ------------------------------ 버튼 동작 ------------------------------ */
  function win() {
    if (state.revealed || state.paused) return;
    cancelRun();
    revealAndNext(++run, true);
  }
  function skip() {
    if (state.paused) togglePause();
    const c = cur();
    if (!c) return;
    cancelRun();
    if (state.revealed) { next(); return; }
    if (state.clueAt < c.clues.length - 1) { playQuestion(state.clueAt + 1, true); return; }
    revealAndNext(++run, false);
  }
  function restartQuestion() {
    if (state.paused) { state.paused = false; renderPause(); }
    cancelRun();
    state.clueAt = -1;
    playQuestion(0);
  }
  function togglePause() {
    state.paused = !state.paused;
    if (state.paused) {
      cancelRun();
    } else if (!state.revealed) {
      /* 지금 단서부터 다시 들려줍니다 */
      playQuestion(Math.max(0, Math.min(state.clueAt, cur().clues.length - 1)), state.clueAt >= 0);
    } else {
      next();
    }
    renderPause();
  }

  /* ------------------------------ 화면 ------------------------------ */
  function show(id) {
    $$('.screen').forEach((s) => s.classList.toggle('is-active', s.id === 'screen-' + id));
  }
  function toast(msg, kind) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast is-on' + (kind ? ' is-' + kind : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.className = 'toast'; }, 2200);
  }
  function addSticker() {
    const st = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    state.stickers = state.stickers.concat([st]).slice(-40);
    store.set('pt.quiz.stickers', state.stickers);
    return st;
  }

  let cdTimer = null;
  function startCountdown(ms) {
    const bar = $('#think-bar');
    if (!bar) return;
    bar.classList.add('is-on');
    const fill = bar.firstElementChild;
    fill.style.transition = 'none';
    fill.style.width = '100%';
    void fill.offsetWidth;
    fill.style.transition = 'width ' + ms + 'ms linear';
    fill.style.width = '0%';
    clearTimeout(cdTimer);
  }
  function stopCountdown() {
    const bar = $('#think-bar');
    if (bar) bar.classList.remove('is-on');
  }

  function renderClues() {
    const c = cur();
    const box = $('#clue-list');
    if (!c || !box) return;
    box.textContent = '';
    c.clues.forEach((txt, i) => {
      if (i > state.clueAt) return;
      const li = document.createElement('li');
      li.className = 'clue' + (i === state.clueAt && !state.revealed ? ' is-now' : '');
      const n = document.createElement('span');
      n.className = 'clue-n';
      n.textContent = String(i + 1);
      const tx = document.createElement('span');
      tx.className = 'clue-t';
      tx.textContent = txt;
      li.appendChild(n);
      li.appendChild(tx);
      if (txt.indexOf('___') < 0) {
        const y = document.createElement('span');
        y.className = 'clue-yes';
        y.textContent = 'Yes!';
        li.appendChild(y);
      }
      box.appendChild(li);
    });
    if (state.clueAt >= c.clues.length) {
      const li = document.createElement('li');
      li.className = 'clue clue-ask' + (state.revealed ? '' : ' is-now');
      li.textContent = 'What is it? 🤔';
      box.appendChild(li);
    }
    const step = $('#clue-step');
    if (step) {
      step.textContent = state.clueAt < 0 ? '잘 들어 봐요 👂'
        : (state.clueAt >= c.clues.length ? '무엇일까요?' : '고개 ' + (state.clueAt + 1) + ' / ' + c.clues.length);
    }
    const ans = $('#answer-card');
    if (ans) ans.classList.toggle('is-hidden', !state.revealed);
    const skipBtn = $('#btn-skip');
    if (skipBtn) skipBtn.innerHTML = state.revealed ? '<span>⏭</span> 다음 문제'
      : (state.clueAt >= c.clues.length - 1 ? '<span>⏭</span> 정답' : '<span>⏭</span> 다음 단서');
  }

  function renderQuestion() {
    const c = cur();
    if (!c) return;
    const tp = topicOf(c.t);
    const tag = $('#q-topic');
    if (tag) tag.textContent = tp.emoji + ' ' + tp.en + ' · ' + tp.ko;
    const ae = $('#answer-text');
    if (ae) ae.textContent = c.a;
    const ak = $('#answer-ko');
    if (ak) ak.textContent = c.ko;
    $$('#progress span').forEach((s, i) => {
      s.classList.toggle('is-done', i < state.index);
      s.classList.toggle('is-now', i === state.index);
    });
    const t = $('#play-title');
    if (t) t.textContent = (state.bonus ? '보너스 ' : '') + (state.index + 1) + '/' + state.round.length + ' · ' + tp.emoji + ' ' + tp.ko;
    renderClues();
    renderPause();
  }

  function renderPause() {
    const b = $('#btn-pause');
    if (b) b.innerHTML = state.paused ? '<span>▶</span> 계속' : '<span>⏸</span> 잠깐';
    const app = $('#screen-play');
    if (app) app.classList.toggle('is-paused', state.paused);
  }

  function streak() {
    let n = 0;
    const d = new Date();
    if (state.days.indexOf(dayKey(d)) < 0) d.setDate(d.getDate() - 1);
    while (state.days.indexOf(dayKey(d)) >= 0) { n += 1; d.setDate(d.getDate() - 1); }
    return n;
  }
  function renderWeek() {
    const box = $('#week-stamps');
    if (!box) return;
    box.textContent = '';
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const k = dayKey(d);
      const done = state.days.indexOf(k) >= 0;
      const isToday = k === dayKey(today);
      const cell = document.createElement('div');
      cell.className = 'stamp' + (done ? ' is-done' : '') + (isToday ? ' is-today' : '');
      const mark = document.createElement('span');
      mark.className = 'stamp-mark';
      mark.textContent = done ? '👑' : (isToday ? '✨' : '·');
      const lab = document.createElement('span');
      lab.className = 'stamp-day';
      lab.textContent = WEEK[d.getDay()];
      cell.appendChild(mark);
      cell.appendChild(lab);
      box.appendChild(cell);
    }
    const s = streak();
    const st = $('#streak');
    if (st) st.textContent = s > 0 ? '🔥 ' + s + '일 연속으로 퀴즈를 풀었어요!' : '오늘 퀴즈를 풀고 도장을 받아요!';
  }
  function renderStickers() {
    const list = $('#home-sticker-list');
    if (!list) return;
    list.textContent = '';
    if (!state.stickers.length) {
      const e = document.createElement('span');
      e.className = 'st-none';
      e.textContent = '아직 없어요 — 맞히면 하나씩 모여요';
      list.appendChild(e);
      return;
    }
    state.stickers.slice(-10).forEach((s) => {
      const e = document.createElement('span');
      e.className = 'st';
      e.textContent = s;
      list.appendChild(e);
    });
  }
  function renderSettings() {
    $$('.wait-btn').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.wait) === state.wait));
    const m = $('#btn-mic-toggle');
    if (m) {
      m.classList.toggle('is-on', state.mic);
      m.textContent = state.mic ? '🎤 자동 듣기 켜짐' : '🎤 자동 듣기 꺼짐';
      if (!SR) { m.disabled = true; m.textContent = '🎤 이 브라우저는 마이크 없음'; }
    }
  }
  function renderHome() {
    const now = new Date();
    const date = $('#today-date');
    if (date) date.textContent = (now.getMonth() + 1) + '월 ' + now.getDate() + '일 ' + WEEK[now.getDay()] + '요일';
    const chips = $('#topic-chips');
    if (chips) {
      chips.textContent = '';
      const seen = {};
      todaySet().forEach((it) => {
        if (seen[it.t]) return;
        seen[it.t] = 1;
        const tp = topicOf(it.t);
        const e = document.createElement('span');
        e.className = 'topic-chip';
        e.textContent = tp.emoji + ' ' + tp.ko;
        chips.appendChild(e);
      });
    }
    const done = state.days.indexOf(dayKey()) >= 0;
    const startBtn = $('#btn-start');
    if (startBtn) startBtn.textContent = done ? '🚗 오늘 퀴즈 다시 듣기' : '🚗 오늘의 퀴즈 시작';
    const bonusBtn = $('#btn-bonus-home');
    if (bonusBtn) bonusBtn.classList.toggle('is-hidden', !done);
    const info = $('#pool-info');
    if (info) info.textContent = QUIZ_TOPICS.length + '가지 주제 · ' + QUIZ_ITEMS.length + '문항 · 하루 10문제가 매일 바뀌어요';
    renderSettings();
    renderWeek();
    renderStickers();
  }

  /* ------------------------------ 시작·끝 ------------------------------ */
  let wakeLock = null;
  async function keepAwake() {
    try {
      if ('wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
    } catch (e) { wakeLock = null; }
  }
  function letSleep() { try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null; }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && $('#screen-play').classList.contains('is-active')) keepAwake();
  });

  function start(bonus) {
    cancelRun();
    state.bonus = !!bonus;
    state.round = bonus ? bonusSet() : todaySet();
    state.index = 0;
    state.correct = [];
    state.clueAt = -1;
    state.paused = false;
    show('play');
    renderQuestion();
    keepAwake();
    /* 모바일은 첫 소리를 사용자 터치 안에서 내야 해서, 바로 짧게 한 번 말합니다 */
    if (synth) { try { synth.cancel(); synth.speak(new SpeechSynthesisUtterance(' ')); } catch (e) {} }
    playQuestion(0);
  }

  function finish() {
    cancelRun();
    const n = state.round.length;
    const ok = state.correct.filter(Boolean).length;
    const stars = $('#result-stars');
    if (stars) {
      stars.textContent = '';
      for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.textContent = state.correct[i] ? '⭐' : '🤍';
        s.style.animationDelay = (i * 60) + 'ms';
        stars.appendChild(s);
      }
    }
    let stamped = false;
    if (!state.bonus) {
      const k = dayKey();
      if (state.days.indexOf(k) < 0) {
        state.days = state.days.concat([k]).slice(-400);
        store.set('pt.quiz.days', state.days);
        stamped = true;
      }
    }
    const title = $('#result-title');
    if (title) title.textContent = '끝까지 다 들었어요!';
    const sub = $('#result-sub');
    if (sub) sub.textContent = n + '문제 중 ' + ok + '문제를 먼저 맞혔어요!';
    const stamp = $('#result-stamp');
    if (stamp) {
      const s = streak();
      stamp.textContent = state.bonus
        ? '보너스 문제까지 풀었어요! 🌟'
        : (stamped ? '오늘 출석 도장 쾅! 👑' : '오늘 도장은 이미 받았어요 👑') + (s > 1 ? ' · 🔥 ' + s + '일 연속' : '');
    }
    const st = $('#result-stickers');
    if (st) {
      st.textContent = '';
      state.stickers.slice(-10).forEach((x) => {
        const e = document.createElement('span');
        e.textContent = x;
        st.appendChild(e);
      });
    }
    confetti(70);
    show('result');
    const my = ++run;
    say('All done! Great job! See you tomorrow!', my, { rate: 0.85, pitch: 1.15 });
    letSleep();
  }

  function goHome() {
    cancelRun();
    letSleep();
    state.paused = false;
    show('home');
    renderHome();
  }

  /* ------------------------------ 마이크 (영어, 생각할 시간에만) ------------------------------ */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recog = null;

  /* 낱말 단위로 맞춰 봅니다: 'cat' 은 'cat', 'cats' 는 정답, 'catch' 는 아님. */
  function matches(text, item) {
    const t = words(text);
    if (!t || !item) return false;
    const toks = t.split(' ');
    return (item.k || []).some((k) => {
      const kk = words(k);
      if (!kk) return false;
      if (kk.indexOf(' ') >= 0) return (' ' + t + ' ').indexOf(' ' + kk + ' ') >= 0;
      return toks.some((w) => w === kk || w === kk + 's' || w === kk + 'es');
    });
  }
  function stopListening() {
    const r = recog;
    recog = null;
    const dot = $('#mic-dot');
    if (dot) dot.classList.remove('is-on');
    if (!r) return;
    r.onresult = null; r.onerror = null; r.onend = null;
    try { r.abort(); } catch (e) {}
  }
  function startListening(my) {
    if (!SR || recog) return;
    const item = cur();
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.continuous = true;
    recog = r;
    const dot = $('#mic-dot');
    if (dot) dot.classList.add('is-on');
    r.onresult = (ev) => {
      if (recog !== r || my !== run || cur() !== item) return;
      const all = [];
      for (let i = 0; i < ev.results.length; i++) {
        for (let j = 0; j < ev.results[i].length; j++) all.push(ev.results[i][j].transcript || '');
      }
      const heard = $('#q-heard');
      const last = (ev.results[ev.results.length - 1][0].transcript || '').trim();
      if (heard && last) heard.textContent = '🗣 ' + last;
      if (all.some((t) => matches(t, item))) { stopListening(); win(); }
    };
    r.onerror = (ev) => {
      const err = (ev && ev.error) || '';
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        state.mic = false;
        store.set('pt.quiz.mic', false);
        toast('마이크 권한이 없어 자동 듣기를 껐어요.', 'no');
      }
    };
    r.onend = () => { if (recog === r) recog = null; if (dot) dot.classList.remove('is-on'); };
    try { r.start(); } catch (e) { recog = null; }
  }

  /* ------------------------------ confetti ------------------------------ */
  const canvas = $('#fx');
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  let particles = [];
  let raf = null;
  const COLORS = ['#ff8fc4', '#ffd166', '#8d68ff', '#63d2ff', '#7ef0b0', '#ffb3d9', '#fff1a8'];
  function sizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function confetti(n) {
    if (!ctx) return;
    for (let i = 0; i < n; i++) {
      particles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * (0.3 + Math.random() * 0.15),
        vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 7 - 2,
        g: 0.18 + Math.random() * 0.1, r: 3 + Math.random() * 5,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, life: 120
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.life > 0 && p.y < window.innerHeight + 20);
    particles.forEach((p) => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      ctx.restore();
    });
    raf = particles.length ? requestAnimationFrame(tick) : null;
    if (!raf) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', sizeCanvas);
  sizeCanvas();

  /* ------------------------------ 이벤트 ------------------------------ */
  const on = (sel, fn) => { const el = $(sel); if (el) el.addEventListener('click', fn); };
  on('#btn-start', () => start(false));
  on('#btn-bonus-home', () => start(true));
  on('#btn-quit', goHome);
  on('#btn-pass', win);
  on('#btn-skip', skip);
  on('#btn-pause', togglePause);
  on('#btn-replay', restartQuestion);
  on('#btn-again', () => start(state.bonus));
  on('#btn-bonus', () => start(true));
  on('#btn-home', goHome);
  $$('.wait-btn').forEach((b) => b.addEventListener('click', () => {
    state.wait = Number(b.dataset.wait) || 7;
    store.set('pt.quiz.wait', state.wait);
    renderSettings();
  }));
  on('#btn-mic-toggle', () => {
    state.mic = !state.mic;
    store.set('pt.quiz.mic', state.mic);
    renderSettings();
  });

  /* 테스트용으로 몇 가지를 열어 둡니다 */
  window.__quiz = { todaySet, bonusSet, sequence, matches, spoken, dayNumber, state, skip, win };

  renderHome();
})();
