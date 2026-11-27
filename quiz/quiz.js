/* Princess Talk — 🌟 오늘의 퀴즈 (4살 영어 단답형)

   · 하루 10문제: 날짜로 정해져서 하루 종일 같은 10문제, 다음 날엔 다른 10문제.
     165문항을 주제가 골고루 섞이도록 한 줄로 세워 두고 날마다 10문제씩 앞으로 갑니다(약 16일 한 바퀴).
   · 어른이 아주 쉬운 영어로 설명해 주고(🔊 천천히 읽어 줌), 아이는 영어 한 단어로 대답합니다.
   · 🎤 말해보기: 영어 정답 낱말이 들리면 자동 정답.
   · 💡 힌트: 첫 글자와 글자 수(B _ _ _ _ _)를 보여 주고 "It starts with B." 하고 읽어 줍니다.
   · 👀 정답 보기: 정답 그림과 말을 크게 보여 주고 읽어 줍니다. → ▶ 다음 문제
   · ⭕ 맞았어요: 부모님이 언제든 눌러 정답 처리(칭찬 + 스티커 + 다음 문제).
   · 10문제를 마치면 오늘 날짜에 출석 도장 👑 이 찍힙니다.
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
  /* 시드가 같으면 항상 같은 순서로 섞입니다 */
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
  /* 지역 시간 기준 날짜 번호 (자정에 바뀜) */
  function dayNumber(d) {
    d = d || new Date();
    return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  function words(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  const ROUND = 10;
  const PRAISES = ['Great job!', 'Yes! Good job!', 'Wonderful!', 'You got it!', 'Super!', 'Amazing!'];
  const CHEERS = ['괜찮아요! 다음 문제도 해 볼까요? 💪', '이제 알았죠? 따라 말해 봐요! 🌸', '하나 배웠어요! ⭐'];
  const RATE = 0.72; /* 4살 귀에 맞춘 느린 속도 */
  const STICKERS = ['👑', '⭐', '💎', '🌸', '🦋', '🌟', '🎀', '🍓', '🍰', '🌈'];
  const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

  const state = {
    round: [],
    index: 0,
    correct: [],
    revealed: false,
    hintOn: false,
    locked: false,
    bonus: false,
    stickers: (store.get('pt.quiz.stickers', []) || []).filter((x) => typeof x === 'string'),
    days: (store.get('pt.quiz.days', []) || []).filter((x) => typeof x === 'string')
  };

  function topicOf(id) { return QUIZ_TOPICS.filter((t) => t.id === id)[0] || { ko: id, emoji: '❓' }; }
  function cur() { return state.round[state.index] || null; }

  /* ------------------------------ 오늘의 10문제 ------------------------------ */
  /* 주제마다 고정된 순서로 섞고, 한 바퀴(lap)마다 주제를 한 문제씩 번갈아 세웁니다.
     → 연속한 10문제 안에 주제가 거의 겹치지 않습니다. */
  let SEQ = null;
  function sequence() {
    if (SEQ) return SEQ;
    const byTopic = {};
    QUIZ_TOPICS.forEach((t) => {
      byTopic[t.id] = shuffle(QUIZ_ITEMS.filter((i) => i.t === t.id), rng('pq-topic-' + t.id));
    });
    const laps = Math.max.apply(null, QUIZ_TOPICS.map((t) => byTopic[t.id].length));
    const seq = [];
    for (let lap = 0; lap < laps; lap++) {
      shuffle(QUIZ_TOPICS.map((t) => t.id), rng('pq-lap-' + lap)).forEach((tid) => {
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
    return shuffle(picked, rng('pq-day-' + dayKey(d)));
  }
  function bonusSet() {
    const today = todaySet();
    const rest = QUIZ_ITEMS.filter((i) => today.indexOf(i) < 0);
    const pickedTopics = {};
    const out = [];
    shuffle(rest).forEach((it) => {
      if (out.length >= ROUND) return;
      if (pickedTopics[it.t]) return;
      pickedTopics[it.t] = 1;
      out.push(it);
    });
    shuffle(rest).forEach((it) => { if (out.length < ROUND && out.indexOf(it) < 0) out.push(it); });
    return out;
  }

  /* ------------------------------ 음성 (영어) ------------------------------ */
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
  let speakTimer = null;
  let speakSeq = 0;
  function stopSpeak() {
    speakSeq += 1;
    clearTimeout(speakTimer);
    if (synth) { try { synth.cancel(); } catch (e) {} }
    $$('.is-speaking').forEach((el) => el.classList.remove('is-speaking'));
  }
  function speak(text, opts) {
    opts = opts || {};
    if (!synth || !text) { if (opts.onend) opts.onend(); return false; }
    const my = ++speakSeq;
    try {
      clearTimeout(speakTimer);
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      if (voice) u.voice = voice;
      u.rate = opts.rate || RATE;
      u.pitch = opts.pitch || 1.12;
      const done = () => { if (my === speakSeq && opts.onend) opts.onend(); };
      u.onend = done;
      u.onerror = done;
      speakTimer = setTimeout(() => {
        if (my !== speakSeq) return;
        try { synth.speak(u); } catch (e) { done(); }
      }, 60);
      return true;
    } catch (e) { return false; }
  }
  function readQuestion() {
    const c = cur();
    if (!c) return;
    const qEl = $('#q-text');
    if (qEl) qEl.classList.add('is-speaking');
    speak(c.q, { onend: () => { if (qEl) qEl.classList.remove('is-speaking'); } });
  }

  /* ------------------------------ 힌트 ------------------------------ */
  /* 'Ice cream' → 'I _ _   _ _ _ _ _' (첫 글자만 보여 주고 나머지는 빈칸) */
  function hintText(a) {
    const chars = Array.from(String(a).trim());
    if (!chars.length) return '';
    return chars.map((ch, i) => (i === 0 ? ch.toUpperCase() : (ch === ' ' ? ' ' : '_'))).join(' ');
  }

  /* ------------------------------ 화면 ------------------------------ */
  function show(id) {
    $$('.screen').forEach((s) => s.classList.toggle('is-active', s.id === 'screen-' + id));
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

  function streak() {
    let n = 0;
    const d = new Date();
    if (state.days.indexOf(dayKey(d)) < 0) d.setDate(d.getDate() - 1); /* 오늘 아직이면 어제부터 셉니다 */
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
    if (startBtn) startBtn.textContent = done ? '오늘 퀴즈 다시 풀기 🔁' : '오늘의 퀴즈 시작 ✨';
    const bonusBtn = $('#btn-bonus-home');
    if (bonusBtn) bonusBtn.classList.toggle('is-hidden', !done);
    const info = $('#pool-info');
    if (info) info.textContent = QUIZ_TOPICS.length + '가지 주제 · ' + QUIZ_ITEMS.length + '문항 · 하루 10문제가 매일 바뀌어요';
    renderWeek();
    renderStickers();
  }

  function renderProgress() {
    $$('#progress span').forEach((s, i) => {
      s.classList.toggle('is-done', i < state.index);
      s.classList.toggle('is-now', i === state.index);
    });
    const t = $('#play-title');
    const c = cur();
    if (t && c) {
      const tp = topicOf(c.t);
      t.textContent = (state.bonus ? '보너스 ' : '') + (state.index + 1) + '/' + state.round.length + ' · ' + tp.emoji + ' ' + tp.ko;
    }
  }

  function renderQuestion() {
    const c = cur();
    if (!c) return;
    state.revealed = false;
    state.hintOn = false;
    state.locked = false;

    const pic = $('#q-pic');
    if (pic) { pic.textContent = c.p; pic.classList.remove('is-pop'); void pic.offsetWidth; pic.classList.add('is-pop'); }
    const tag = $('#q-topic');
    if (tag) { const tp = topicOf(c.t); tag.textContent = tp.emoji + ' ' + tp.ko; }
    const q = $('#q-text');
    if (q) q.textContent = c.q;
    const ko = $('#q-ko');
    if (ko) ko.textContent = c.ko || '';
    const heard = $('#q-heard');
    if (heard) heard.textContent = '';

    const hint = $('#hint-card');
    if (hint) hint.classList.add('is-hidden');
    const ht = $('#hint-text');
    if (ht) ht.textContent = hintText(c.a);
    const hb = $('#btn-hint');
    if (hb) hb.classList.remove('is-on');

    const ans = $('#answer-card');
    if (ans) ans.classList.add('is-hidden');
    const ae = $('#answer-pic');
    if (ae) ae.textContent = c.e;
    const at = $('#answer-text');
    if (at) at.textContent = c.a;

    const reveal = $('#btn-reveal');
    if (reveal) reveal.innerHTML = '<span>👀</span> 정답 보기';
    const pass = $('#btn-pass');
    if (pass) pass.classList.remove('is-win');

    renderProgress();
    readQuestion();
  }

  /* ------------------------------ 진행 ------------------------------ */
  let advanceTimer = null;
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

  function showAnswer() {
    const c = cur();
    const ans = $('#answer-card');
    if (ans) ans.classList.remove('is-hidden');
    const hint = $('#hint-card');
    if (hint) hint.classList.add('is-hidden');
    const hb = $('#btn-hint');
    if (hb) hb.classList.remove('is-on');
    state.hintOn = false;
    return c;
  }

  function win() {
    if (state.locked) return;
    state.locked = true;
    stopListening();
    const c = showAnswer();
    state.correct[state.index] = true;
    const praise = PRAISES[Math.floor(Math.random() * PRAISES.length)];
    const st = addSticker();
    toast(praise + ' ' + st, 'ok');
    confetti(30);
    const pass = $('#btn-pass');
    if (pass) pass.classList.add('is-win');
    clearTimeout(advanceTimer);
    let moved = false;
    const go = () => { if (moved) return; moved = true; clearTimeout(advanceTimer); next(); };
    speak(praise + ' ' + c.a + '!', { rate: 0.85, pitch: 1.18, onend: () => { advanceTimer = setTimeout(go, 350); } });
    advanceTimer = setTimeout(go, 4200); /* 음성이 없거나 멈춰도 넘어갑니다 */
  }

  function reveal() {
    if (state.locked) return;
    if (!state.revealed) {
      stopListening();
      state.revealed = true;
      const c = showAnswer();
      const btn = $('#btn-reveal');
      if (btn) btn.innerHTML = '다음 문제 <span>▶</span>';
      speak('The answer is… ' + c.a + '! ' + c.a + '!', { rate: RATE });
      return;
    }
    /* 정답을 보고 넘어가기 — 틀려도 괜찮아요 */
    state.locked = true;
    state.correct[state.index] = !!state.correct[state.index];
    const cheer = CHEERS[Math.floor(Math.random() * CHEERS.length)];
    toast(cheer, '');
    stopSpeak();
    next();
  }

  function toggleHint() {
    if (state.locked || state.revealed) return;
    const c = cur();
    const hint = $('#hint-card');
    const btn = $('#btn-hint');
    state.hintOn = !state.hintOn;
    if (hint) hint.classList.toggle('is-hidden', !state.hintOn);
    if (btn) btn.classList.toggle('is-on', state.hintOn);
    if (state.hintOn && c) {
      const first = String(c.a).trim().charAt(0).toUpperCase();
      speak('It starts with ' + first + '.', { rate: RATE });
    }
  }

  function next() {
    if (state.index >= state.round.length - 1) { finish(); return; }
    state.index += 1;
    renderQuestion();
  }

  function finish() {
    stopSpeak();
    stopListening();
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
    if (title) title.textContent = ok >= n - 1 ? '최고예요!' : (ok >= n / 2 ? '참 잘했어요!' : '끝까지 다 했어요!');
    const sub = $('#result-sub');
    if (sub) sub.textContent = n + '문제 중 ' + ok + '문제를 맞혔어요!';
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
    speak('Wonderful! You got ' + ok + '! Great job!', { rate: 0.85, pitch: 1.15 });
    show('result');
  }

  function start(bonus) {
    clearTimeout(advanceTimer);
    stopListening();
    state.bonus = !!bonus;
    state.round = bonus ? bonusSet() : todaySet();
    state.index = 0;
    state.correct = [];
    show('play');
    renderQuestion();
  }

  function goHome() {
    clearTimeout(advanceTimer);
    stopSpeak();
    stopListening();
    show('home');
    renderHome();
  }

  /* ------------------------------ 마이크 (영어) ------------------------------ */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recog = null;
  let listenTimer = null;
  let lastHeard = '';

  /* 낱말 단위로 맞춰 봅니다: 'red' 는 'red', 'reds' 는 정답, 'bored' 는 아님.
     'ice cream' 처럼 띄어 쓴 정답은 문장 안에 그 말이 이어서 들리면 정답. */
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
    clearTimeout(listenTimer);
    const r = recog;
    recog = null;
    const btn = $('#btn-mic');
    if (btn) btn.classList.remove('is-hot');
    if (!r) return;
    r.onresult = null; r.onerror = null; r.onend = null;
    try { r.abort(); } catch (e) {}
  }

  function startListening() {
    if (state.locked) return;
    if (recog) { stopListening(); return; }
    if (!SR) { toast('이 브라우저는 마이크를 쓸 수 없어요. 말로 대답하고 ⭕를 눌러 주세요.', 'no'); return; }
    stopSpeak();
    const item = cur();
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.continuous = false;
    recog = r;
    lastHeard = '';
    const btn = $('#btn-mic');
    if (btn) btn.classList.add('is-hot');
    toast('듣고 있어요… 영어로 크게 말해 보세요!', '');
    r.onresult = (ev) => {
      if (recog !== r || cur() !== item) return;
      const all = [];
      for (let i = 0; i < ev.results.length; i++) {
        for (let j = 0; j < ev.results[i].length; j++) all.push(ev.results[i][j].transcript || '');
      }
      lastHeard = (ev.results[ev.results.length - 1][0].transcript || '').trim() || lastHeard;
      const heard = $('#q-heard');
      if (heard && lastHeard) heard.textContent = '🗣 ' + lastHeard;
      if (all.some((t) => matches(t, item))) { stopListening(); win(); }
    };
    r.onerror = (ev) => {
      if (recog !== r) return;
      const err = (ev && ev.error) || '';
      if (err === 'not-allowed' || err === 'service-not-allowed') toast('마이크 권한이 없어요. 말로 대답하고 ⭕를 눌러 주세요.', 'no');
    };
    r.onend = () => {
      if (recog !== r) return;
      stopListening();
      if (state.locked) return;
      if (lastHeard) toast('"' + lastHeard + '" 라고 들렸어요. 💡 힌트를 볼까요?', 'no');
      else toast('잘 안 들렸어요. 🎤를 누르고 다시 말해 볼까요?', 'no');
    };
    try { r.start(); } catch (e) { stopListening(); toast('마이크를 열지 못했어요. ⭕로 계속할 수 있어요.', 'no'); return; }
    listenTimer = setTimeout(() => { if (recog === r) { try { r.stop(); } catch (e) {} } }, 7000);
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
  on('#btn-hear', () => { stopListening(); readQuestion(); });
  on('#q-pic', () => { stopListening(); readQuestion(); });
  on('#btn-hint', toggleHint);
  on('#btn-mic', startListening);
  on('#btn-reveal', reveal);
  on('#btn-pass', win);
  on('#btn-again', () => start(state.bonus));
  on('#btn-bonus', () => start(true));
  on('#btn-home', goHome);

  /* 테스트용으로 몇 가지를 열어 둡니다 */
  window.__quiz = { todaySet, bonusSet, sequence, hintText, matches, dayNumber, state };

  renderHome();
})();
