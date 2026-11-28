/* Princess Talk — 🌟 오늘의 퀴즈 (엄마가 읽어 주는 4살 영어 수수께끼)

   화면 한 장에 한 문제: 엄마가 영어 설명 2문장 + "What is it?"을 읽어 주고, 아이가 영어로 맞힙니다.
   · 👀 정답 보기 : 영어 정답과 한국어 뜻을 크게 보여 줍니다.
   · ⭕ 맞혔어요  : 칭찬 스티커를 주고 다음 문제로.
   · ▶ 다음 / ◀ 이전 : 문제 넘기기.
   · 🔊 읽어 주기 : 엄마 대신 기계 음성이 읽어 줄 수도 있어요(선택).
   · 하루 10문제가 날짜로 정해지고(하루 종일 같은 10문제) 다음 날엔 다른 10문제(120문항, 12일 한 바퀴).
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

  const ROUND = 10;
  const STICKERS = ['👑', '⭐', '💎', '🌸', '🦋', '🌟', '🎀', '🍓', '🍰', '🌈'];
  const PRAISES = ['Great job!', 'You got it!', 'Wonderful!', 'Super!', 'Amazing!'];
  const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

  const state = {
    round: [],
    index: 0,
    correct: [],
    revealed: false,
    bonus: false,
    showKo: store.get('pt.quiz.ko', true) !== false,
    stickers: (store.get('pt.quiz.stickers', []) || []).filter((x) => typeof x === 'string'),
    days: (store.get('pt.quiz.days', []) || []).filter((x) => typeof x === 'string')
  };

  function topicOf(id) { return QUIZ_TOPICS.filter((t) => t.id === id)[0] || { ko: id, en: '', emoji: '❓' }; }
  function cur() { return state.round[state.index] || null; }

  /* ------------------------------ 오늘의 10문제 ------------------------------ */
  let SEQ = null;
  function sequence() {
    if (SEQ) return SEQ;
    const byTopic = {};
    QUIZ_TOPICS.forEach((t) => {
      byTopic[t.id] = shuffle(QUIZ_ITEMS.filter((i) => i.t === t.id), rng('pq3-topic-' + t.id));
    });
    const laps = Math.max.apply(null, QUIZ_TOPICS.map((t) => byTopic[t.id].length));
    const seq = [];
    for (let lap = 0; lap < laps; lap++) {
      shuffle(QUIZ_TOPICS.map((t) => t.id), rng('pq3-lap-' + lap)).forEach((tid) => {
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
    return shuffle(picked, rng('pq3-day-' + dayKey(d)));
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

  /* ------------------------------ 읽어 주기 (선택) ------------------------------ */
  const synth = window.speechSynthesis;
  let voice = null;
  function loadVoices() {
    if (!synth) return;
    const voices = synth.getVoices() || [];
    const en = voices.filter((v) => /^en(-|_|$)/i.test(v.lang));
    const prefer = ['Google US English', 'Samantha', 'Karen', 'Microsoft Aria', 'Microsoft Zira', 'Google UK English Female'];
    for (const name of prefer) {
      const hit = en.find((v) => v.name && v.name.indexOf(name) !== -1);
      if (hit) { voice = hit; return; }
    }
    voice = en[0] || null;
  }
  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') synth.onvoiceschanged = loadVoices;
  }
  function speak(text) {
    if (!synth || !text) return;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/\s*_{2,}\s*/g, ', hmm hmm, ').replace(/"/g, ''));
      u.lang = 'en-US';
      if (voice) u.voice = voice;
      u.rate = 0.75;
      u.pitch = 1.1;
      synth.speak(u);
    } catch (e) {}
  }
  function stopSpeak() { if (synth) { try { synth.cancel(); } catch (e) {} } }

  /* ------------------------------ 화면 ------------------------------ */
  function show(id) {
    $$('.screen').forEach((s) => s.classList.toggle('is-active', s.id === 'screen-' + id));
    window.scrollTo(0, 0);
  }
  function toast(msg, kind) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast is-on' + (kind ? ' is-' + kind : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.className = 'toast'; }, 1800);
  }

  function renderQuestion() {
    const c = cur();
    if (!c) return;
    state.revealed = false;
    const tp = topicOf(c.t);
    $('#q-topic').textContent = tp.emoji + ' ' + tp.en + ' · ' + tp.ko;
    $('#q-num').textContent = 'No. ' + (state.index + 1);
    const box = $('#clue-lines');
    box.textContent = '';
    c.clues.forEach((txt) => {
      const p = document.createElement('p');
      p.className = 'clue-line';
      p.textContent = txt;
      box.appendChild(p);
    });
    const ask = document.createElement('p');
    ask.className = 'clue-line clue-ask';
    ask.textContent = 'What is it?';
    box.appendChild(ask);
    const ko = $('#clue-ko');
    ko.textContent = c.koClue + ' 뭘까요?';
    ko.classList.toggle('is-hidden', !state.showKo);
    $('#answer-text').textContent = c.a;
    $('#answer-ko').textContent = c.ko;
    $('#answer-card').classList.add('is-hidden');
    $('#btn-reveal').classList.remove('is-hidden');
    $('#btn-prev').disabled = state.index === 0;
    $('#btn-next').innerHTML = state.index >= state.round.length - 1 ? '끝 <span>🏁</span>' : '다음 <span>▶</span>';
    $('#btn-pass').classList.toggle('is-done', !!state.correct[state.index]);
    $$('#progress span').forEach((s, i) => {
      s.classList.toggle('is-done', !!state.correct[i] || i < state.index);
      s.classList.toggle('is-now', i === state.index);
    });
    $('#play-title').textContent = (state.bonus ? '보너스 ' : '오늘의 퀴즈 ') + (state.index + 1) + '/' + state.round.length;
    $('#btn-ko').classList.toggle('is-on', state.showKo);
  }

  function reveal() {
    const c = cur();
    if (!c) return;
    state.revealed = true;
    $('#answer-card').classList.remove('is-hidden');
    $('#btn-reveal').classList.add('is-hidden');
  }

  function addSticker() {
    const st = STICKERS[Math.floor(Math.random() * STICKERS.length)];
    state.stickers = state.stickers.concat([st]).slice(-40);
    store.set('pt.quiz.stickers', state.stickers);
    return st;
  }

  let passTimer = null;
  function pass() {
    const c = cur();
    if (!c) return;
    if (!state.correct[state.index]) {
      state.correct[state.index] = true;
      const st = addSticker();
      toast(PRAISES[Math.floor(Math.random() * PRAISES.length)] + ' ' + st, 'ok');
      confetti(36);
    }
    reveal();
    $('#btn-pass').classList.add('is-done');
    clearTimeout(passTimer);
    passTimer = setTimeout(next, 1300);
  }

  function next() {
    clearTimeout(passTimer);
    stopSpeak();
    if (state.index >= state.round.length - 1) { finish(); return; }
    state.index += 1;
    renderQuestion();
  }
  function prev() {
    clearTimeout(passTimer);
    stopSpeak();
    if (state.index <= 0) return;
    state.index -= 1;
    renderQuestion();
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
    $('#streak').textContent = s > 0 ? '🔥 ' + s + '일 연속으로 퀴즈를 풀었어요!' : '오늘 퀴즈를 풀고 도장을 받아요!';
  }
  function renderStickers() {
    const list = $('#home-sticker-list');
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
  function renderHome() {
    const now = new Date();
    $('#today-date').textContent = (now.getMonth() + 1) + '월 ' + now.getDate() + '일 ' + WEEK[now.getDay()] + '요일';
    const chips = $('#topic-chips');
    chips.textContent = '';
    todaySet().forEach((it) => {
      const tp = topicOf(it.t);
      const e = document.createElement('span');
      e.className = 'topic-chip';
      e.textContent = tp.emoji + ' ' + tp.ko;
      chips.appendChild(e);
    });
    const done = state.days.indexOf(dayKey()) >= 0;
    $('#btn-start').textContent = done ? '🔁 오늘 문제 다시 내기' : '오늘의 퀴즈 시작 ✨';
    $('#btn-bonus-home').classList.toggle('is-hidden', !done);
    $('#pool-info').textContent = QUIZ_TOPICS.length + '가지 주제 · ' + QUIZ_ITEMS.length + '문항 · 하루 10문제가 매일 바뀌어요';
    renderWeek();
    renderStickers();
  }

  function start(bonus) {
    clearTimeout(passTimer);
    state.bonus = !!bonus;
    state.round = bonus ? bonusSet() : todaySet();
    state.index = 0;
    state.correct = [];
    show('play');
    renderQuestion();
  }

  function finish() {
    stopSpeak();
    const n = state.round.length;
    const ok = state.correct.filter(Boolean).length;
    const stars = $('#result-stars');
    stars.textContent = '';
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.textContent = state.correct[i] ? '⭐' : '🤍';
      s.style.animationDelay = (i * 60) + 'ms';
      stars.appendChild(s);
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
    $('#result-title').textContent = ok >= n - 1 ? '최고예요!' : (ok >= n / 2 ? '참 잘했어요!' : '끝까지 다 했어요!');
    $('#result-sub').textContent = n + '문제 중 ' + ok + '문제를 맞혔어요!';
    const s = streak();
    $('#result-stamp').textContent = state.bonus
      ? '보너스 문제까지 풀었어요! 🌟'
      : (stamped ? '오늘 출석 도장 쾅! 👑' : '오늘 도장은 이미 받았어요 👑') + (s > 1 ? ' · 🔥 ' + s + '일 연속' : '');
    const st = $('#result-stickers');
    st.textContent = '';
    state.stickers.slice(-10).forEach((x) => {
      const e = document.createElement('span');
      e.textContent = x;
      st.appendChild(e);
    });
    confetti(70);
    show('result');
  }

  function goHome() {
    clearTimeout(passTimer);
    stopSpeak();
    show('home');
    renderHome();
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
  on('#btn-reveal', reveal);
  on('#btn-pass', pass);
  on('#btn-next', next);
  on('#btn-prev', prev);
  on('#btn-speak', () => { const c = cur(); if (c) speak(c.clues.join(' ') + ' What is it?'); });
  on('#btn-ko', () => {
    state.showKo = !state.showKo;
    store.set('pt.quiz.ko', state.showKo);
    $('#clue-ko').classList.toggle('is-hidden', !state.showKo);
    $('#btn-ko').classList.toggle('is-on', state.showKo);
  });
  on('#btn-again', () => start(state.bonus));
  on('#btn-bonus', () => start(true));
  on('#btn-home', goHome);

  window.__quiz = { todaySet, bonusSet, sequence, dayNumber, state };

  renderHome();
})();
