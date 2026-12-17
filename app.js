(() => {
  'use strict';

  const TOTAL = 25;
  const PASS = 18;      // voto minimo in trentesimi
  const MAX_VOTE = 30;  // ogni risposta giusta vale 30/25 = 1,2 punti
  const fmtVote = (v) => (Math.round(v * 10) / 10).toLocaleString('it-IT');
  const EXAM_SECONDS = 2 * 60 * 60; // 2 ore (tempo esteso DSA)
  const LETTERS = ['A', 'B', 'C', 'D'];
  const HIST_KEY = 'pedagogia-quiz-history';
  // Memoria errori: peso 1 = normale. Sbagliata/saltata -> 3 (poi 4, tetto).
  // Indovinata -> il peso extra si dimezza; sotto 0,3 torna normale.
  const WEIGHT_KEY = 'pedagogia-quiz-weights';
  const W_WRONG = 3, W_MAX = 4, W_MIN_EXTRA = 0.3;
  const MAX_REVIEW_PER_SESSION = 8;
  // Options referring to the others ("nessuna delle precedenti", "tutte le risposte"...) keep their original order.
  const FIXED_ORDER = /precedent|tutte le|entrambe|nessuna delle|sopra|elencat/i;

  const $ = (id) => document.getElementById(id);
  const screens = { home: $('home'), quiz: $('quiz'), result: $('result') };

  let state = null;
  let timerId = null;

  // ---------- helpers ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtTime(s) {
    s = Math.max(0, Math.round(s));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const mm = String(m).padStart(2, '0'), ss = String(sec).padStart(2, '0');
    return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // ---------- Mochi ----------
  const MSG = {
    think: ['Pensaci con calma ♡', 'Tu ce la fai, lo so! ✨', 'Respira, leggi bene ♡', 'Una alla volta, principessa', 'Mochi fa il tifo per te!'],
    picked: ['Ok, segnata! ♡', 'Scelta fatta ✨', 'Avanti così!', 'Brava, continua ♡'],
    good: ['Esatto!! Sei un genio ✨', 'Yaaay, giusta! ♡', 'Bravissima principessa! 👑', 'Perfetta come sempre ✨', 'Mochi è fiero di te! ♡'],
    bad: ['Oh no… ma non importa ♡', 'Quasi! La prossima è tua ✨', 'Coraggio, si impara così ♡', 'Uffi! Guarda quella verde ♡'],
  };
  function mountMochi() {
    const tpl = document.getElementById('mochiTpl');
    document.querySelectorAll('.mascot-slot').forEach((el) => {
      if (!el.firstChild) el.appendChild(tpl.content.cloneNode(true));
    });
  }
  function mood(el, m, text) {
    el.dataset.mood = m;
    el.classList.remove('bounce'); void el.offsetWidth; el.classList.add('bounce');
    if (text) $('bubble').textContent = text;
  }
  function confetti() {
    const box = $('confetti');
    const bits = ['♡', '✦', '🎀', '✿', '♡', '⭐', '🌸', '♡'];
    const colors = ['#ff8fbd', '#f0609c', '#c9b6ff', '#7cc6f7', '#ffcf5c'];
    for (let i = 0; i < 70; i++) {
      const s = document.createElement('span');
      s.textContent = pick(bits);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.color = pick(colors);
      s.style.fontSize = 16 + Math.random() * 22 + 'px';
      s.style.animationDuration = 2.6 + Math.random() * 2.4 + 's';
      s.style.animationDelay = Math.random() * 1.2 + 's';
      box.appendChild(s);
    }
    setTimeout(() => (box.innerHTML = ''), 6500);
  }
  function show(name) {
    Object.entries(screens).forEach(([k, el]) => (el.hidden = k !== name));
    $('topbarRight').hidden = name !== 'quiz';
    window.scrollTo(0, 0);
  }
  function confirmBox(text) {
    const dlg = $('confirmDlg');
    $('confirmText').textContent = text;
    return new Promise((resolve) => {
      if (typeof dlg.showModal !== 'function') return resolve(window.confirm(text));
      dlg.returnValue = '';
      dlg.addEventListener('close', () => resolve(dlg.returnValue === 'yes'), { once: true });
      dlg.showModal();
    });
  }
  function storageGet() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch { return []; }
  }
  function storageSet(v) {
    try { localStorage.setItem(HIST_KEY, JSON.stringify(v)); } catch { /* private mode */ }
  }
  function getWeights() {
    try { return JSON.parse(localStorage.getItem(WEIGHT_KEY)) || {}; } catch { return {}; }
  }
  function setWeights(w) {
    try { localStorage.setItem(WEIGHT_KEY, JSON.stringify(w)); } catch { /* private mode */ }
  }
  function recordResult(it) {
    if (it.recorded) return;
    it.recorded = true;
    const w = getWeights();
    const id = it.q.id;
    const cur = w[id] || 1;
    if (it.answer === it.q.c) {
      const extra = (cur - 1) / 2;
      if (extra < W_MIN_EXTRA) delete w[id];
      else w[id] = 1 + extra;
    } else {
      w[id] = Math.min(W_MAX, Math.max(W_WRONG, cur + 1));
    }
    setWeights(w);
  }
  // Estrazione pesata senza ripetizioni (Efraimidis–Spirakis), con tetto sulle domande da ripassare.
  function weightedPick(list, n) {
    const w = getWeights();
    const keyed = list.map((q) => {
      const wt = w[q.id] || 1;
      return { q, boosted: wt > 1, key: Math.pow(Math.random(), 1 / wt) };
    }).sort((a, b) => b.key - a.key);
    const out = [];
    let boosted = 0;
    for (const k of keyed) {
      if (out.length >= n) break;
      if (k.boosted) {
        if (boosted >= MAX_REVIEW_PER_SESSION) continue;
        boosted++;
      }
      out.push(k.q);
    }
    return shuffle(out);
  }
  function reviewIds() {
    const w = getWeights();
    return Object.keys(w).map(Number).filter((id) => QUESTIONS[id])
      .sort((a, b) => w[b] - w[a]);
  }

  // ---------- pool / filters ----------
  function range() {
    let a = parseInt($('fromLez').value, 10) || 2;
    let b = parseInt($('toLez').value, 10) || 95;
    if (a > b) [a, b] = [b, a];
    return [a, b];
  }
  function pool() {
    const [a, b] = range();
    return QUESTIONS.map((q, i) => ({ ...q, id: i })).filter((q) => q.l >= a && q.l <= b);
  }
  function updatePoolInfo() {
    const [a, b] = range();
    const n = pool().length;
    $('poolCount').textContent = n + ' domande disponibili';
    $('rangeLabel').textContent = a === 2 && b === 95 ? '(tutte)' : `(lezioni ${a}–${b})`;
  }

  // ---------- session ----------
  function buildItem(q) {
    const idx = [0, 1, 2, 3];
    const order = q.o.some((o) => FIXED_ORDER.test(o)) ? idx : shuffle(idx);
    return { q, order, answer: null };
  }

  function start(mode, fromIds) {
    let chosen;
    if (fromIds) {
      chosen = shuffle(fromIds.map((id) => ({ ...QUESTIONS[id], id })));
    } else {
      const p = pool();
      if (p.length < 1) return;
      chosen = weightedPick(p, TOTAL);
    }
    state = {
      mode,
      items: chosen.map(buildItem),
      cur: 0,
      startedAt: Date.now(),
      remaining: EXAM_SECONDS,
      done: false,
    };
    buildGrid();
    render();
    show('quiz');
    clearInterval(timerId);
    if (mode === 'exam') {
      $('timer').hidden = false;
      tick();
      timerId = setInterval(tick, 1000);
    } else {
      $('timer').hidden = true;
    }
  }

  function tick() {
    const elapsed = (Date.now() - state.startedAt) / 1000;
    state.remaining = EXAM_SECONDS - elapsed;
    $('timer').textContent = fmtTime(state.remaining);
    $('timer').classList.toggle('warn', state.remaining <= 300);
    if (state.remaining <= 0) finish(true);
  }

  // ---------- rendering ----------
  function buildGrid() {
    const g = $('qgrid');
    g.innerHTML = '';
    state.items.forEach((_, i) => {
      const b = document.createElement('button');
      b.className = 'cell';
      b.textContent = i + 1;
      b.setAttribute('aria-label', 'Vai alla domanda ' + (i + 1));
      b.addEventListener('click', () => go(i));
      g.appendChild(b);
    });
  }

  function render() {
    const n = state.items.length;
    const it = state.items[state.cur];
    const train = state.mode === 'train';
    const locked = train && it.answer !== null;

    $('qNum').textContent = `Domanda ${state.cur + 1} di ${n}`;
    $('qLez').textContent = 'Lezione ' + it.q.l;
    $('qText').textContent = it.q.q;

    const ol = $('options');
    ol.innerHTML = '';
    it.order.forEach((origIdx, pos) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = `<span class="key">${LETTERS[pos]}</span><span class="txt"></span>`;
      b.querySelector('.txt').textContent = it.q.o[origIdx];
      if (it.answer === origIdx) b.classList.add('selected');
      if (locked) {
        b.disabled = true;
        if (origIdx === it.q.c) b.classList.add('correct');
        else if (origIdx === it.answer) b.classList.add('wrong');
      }
      b.addEventListener('click', () => choose(origIdx));
      li.appendChild(b);
      ol.appendChild(li);
    });

    const fb = $('feedback');
    if (locked) {
      const ok = it.answer === it.q.c;
      fb.hidden = false;
      fb.className = 'feedback ' + (ok ? 'ok' : 'ko');
      fb.textContent = ok ? '✓ Risposta giusta!' : '✕ Ops! Quella giusta è in verde ♡';
    } else {
      fb.hidden = true;
    }

    if (!locked && it.answer === null) mood($('mascotQuiz'), 'think', pick(MSG.think));
    $('prevBtn').disabled = state.cur === 0;
    $('nextBtn').disabled = state.cur === n - 1;

    const answered = state.items.filter((x) => x.answer !== null).length;
    $('answeredCount').textContent = `${answered}/${n} risposte`;
    $('progressBar').style.width = (answered / n) * 100 + '%';

    [...$('qgrid').children].forEach((c, i) => {
      const x = state.items[i];
      c.className = 'cell';
      if (x.answer !== null) {
        if (train) c.classList.add(x.answer === x.q.c ? 'good' : 'bad');
        else c.classList.add('answered');
      }
      if (i === state.cur) c.classList.add('current');
    });
  }

  function choose(origIdx) {
    const it = state.items[state.cur];
    if (state.mode === 'train' && it.answer !== null) return;
    it.answer = origIdx;
    render();
    if (state.mode === 'train') {
      recordResult(it);
      const ok = origIdx === it.q.c;
      mood($('mascotQuiz'), ok ? 'happy' : 'sad', pick(ok ? MSG.good : MSG.bad));
    } else {
      mood($('mascotQuiz'), 'happy', pick(MSG.picked));
    }
    if (state.mode === 'exam' && state.cur < state.items.length - 1) {
      setTimeout(() => { if (state && !state.done) go(state.cur + 1); }, 450);
    }
  }

  function go(i) {
    if (!state || i < 0 || i >= state.items.length) return;
    state.cur = i;
    render();
  }

  // ---------- finish ----------
  async function submit() {
    const blanks = state.items.filter((x) => x.answer === null).length;
    const msg = blanks
      ? `Hai ancora ${blanks} domand${blanks === 1 ? 'a' : 'e'} senza risposta: conteranno come errori. Consegno lo stesso?`
      : 'Hai risposto a tutto! Consegniamo? ✨';
    if (await confirmBox(msg)) finish(false);
  }

  function finish(timeout) {
    if (!state || state.done) return;
    state.done = true;
    clearInterval(timerId);
    state.items.forEach(recordResult);
    const n = state.items.length;
    const correct = state.items.filter((x) => x.answer === x.q.c).length;
    const blank = state.items.filter((x) => x.answer === null).length;
    const wrong = n - correct - blank;
    const elapsed = Math.min((Date.now() - state.startedAt) / 1000, state.mode === 'exam' ? EXAM_SECONDS : Infinity);
    const full = n === TOTAL;
    const vote = (correct / n) * MAX_VOTE;
    const threshold = Math.ceil((PASS / MAX_VOTE) * n - 1e-9); // 15 su 25
    const passed = correct >= threshold;

    const v = $('verdict');
    v.className = 'verdict ' + (passed ? 'pass' : 'fail');
    $('verdictLabel').textContent = passed ? '👑 Superato! 👑' : 'Non ancora… ♡';
    $('mascotResult').dataset.mood = passed ? 'cheer' : 'sad';
    $('scoreNum').textContent = fmtVote(vote);
    document.querySelector('.verdict-score .of').textContent = '/30';
    const miss = threshold - correct;
    const note = passed
      ? (correct === n ? `${correct} giuste su ${n}: tutte!! Sei una vera principessa della pedagogia ✨` : `${correct} giuste su ${n}, ne servivano ${threshold}: sei stata bravissima! ✨`)
      : `${correct} giuste su ${n}: ne servivano ${threshold} per il 18, te ne manca${miss === 1 ? '' : 'no'} solo ${miss}. Mochi crede in te ♡`;
    $('verdictNote').textContent = (timeout ? 'Tempo scaduto! ' : '') + note;
    $('stCorrect').textContent = correct;
    $('stWrong').textContent = wrong;
    $('stBlank').textContent = blank;
    $('stTime').textContent = fmtTime(elapsed);
    $('retryWrongBtn').disabled = correct === n;

    if (full && !state.review) {
      const h = storageGet();
      h.unshift({ d: Date.now(), s: correct, v: Math.round(vote * 10) / 10, p: passed, m: state.mode });
      storageSet(h.slice(0, 12));
    }
    renderReview();
    show('result');
    if (passed) confetti();
  }

  function renderReview() {
    const only = $('onlyWrong').checked;
    const box = $('review');
    box.innerHTML = '';
    state.items.forEach((x, i) => {
      const ok = x.answer === x.q.c;
      if (only && ok) return;
      const d = document.createElement('div');
      d.className = 'rv ' + (ok ? 'good' : x.answer === null ? '' : 'bad');
      const q = document.createElement('p');
      q.className = 'rv-q';
      q.innerHTML = `<small>${i + 1}. · Lez. ${x.q.l}</small>`;
      q.appendChild(document.createTextNode(x.q.q));
      d.appendChild(q);
      if (!ok) {
        const you = document.createElement('p');
        you.className = 'rv-line you';
        you.textContent = x.answer === null ? '✕ Nessuna risposta' : '✕ ' + x.q.o[x.answer];
        d.appendChild(you);
      }
      const right = document.createElement('p');
      right.className = 'rv-line right';
      right.textContent = '✓ ' + x.q.o[x.q.c];
      d.appendChild(right);
      box.appendChild(d);
    });
    if (!box.children.length) {
      box.innerHTML = '<p class="muted">Nessun errore, tutte giuste! ✨♡</p>';
    }
  }

  function renderHistory() {
    const h = storageGet();
    const box = $('history');
    if (!h.length) { box.innerHTML = ''; return; }
    const items = h.map((r) => {
      const d = new Date(r.d);
      const when = d.toLocaleDateString('it-IT', { day: '2-digit', month: 'short' }) + ' ' +
        d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
      return `<span class="hist-item">${r.p ? '👑' : '🌸'} <b class="${r.p ? 'pass' : 'fail'}">${fmtVote(r.v != null ? r.v : (r.s / TOTAL) * MAX_VOTE)}/30</b> · ${r.m === 'exam' ? 'Esame' : 'Allen.'} · ${when}</span>`;
    }).join('');
    box.innerHTML = `<h3>♡ Le tue ultime prove</h3><div class="hist-list">${items}</div>`;
  }

  function renderReviewBox() {
    const ids = reviewIds();
    const box = $('reviewBox');
    if (!ids.length) { box.hidden = true; return; }
    box.hidden = false;
    $('reviewCount').textContent = ids.length === 1
      ? '1 domanda da ripassare'
      : `${ids.length} domande da ripassare`;
  }
  function refreshHome() { renderHistory(); renderReviewBox(); }

  // ---------- events ----------
  document.querySelectorAll('.mode-card').forEach((b) =>
    b.addEventListener('click', () => start(b.dataset.mode)));
  $('prevBtn').addEventListener('click', () => go(state.cur - 1));
  $('nextBtn').addEventListener('click', () => go(state.cur + 1));
  $('submitBtn').addEventListener('click', submit);
  $('quitBtn').addEventListener('click', async () => {
    if (await confirmBox('Vuoi davvero uscire? Le risposte date andranno perse 🥺')) {
      clearInterval(timerId);
      state = null;
      refreshHome();
      show('home');
    }
  });
  $('againBtn').addEventListener('click', () => start(state.mode));
  $('retryWrongBtn').addEventListener('click', () => {
    const ids = state.items.filter((x) => x.answer !== x.q.c).map((x) => x.q.id);
    start('train', ids);
    state.review = true;
  });
  $('homeBtn').addEventListener('click', () => { refreshHome(); show('home'); });
  $('reviewStart').addEventListener('click', () => {
    const ids = reviewIds().slice(0, TOTAL);
    if (!ids.length) return;
    start('train', ids);
    state.review = true;
  });
  $('onlyWrong').addEventListener('change', renderReview);
  ['fromLez', 'toLez'].forEach((id) => $(id).addEventListener('input', updatePoolInfo));

  document.addEventListener('keydown', (e) => {
    if (!state || state.done || screens.quiz.hidden || e.target.tagName === 'INPUT') return;
    if ($('confirmDlg').open) return;
    const k = e.key.toUpperCase();
    const pos = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : LETTERS.indexOf(k);
    if (pos >= 0) { choose(state.items[state.cur].order[pos]); e.preventDefault(); }
    else if (e.key === 'ArrowRight') go(state.cur + 1);
    else if (e.key === 'ArrowLeft') go(state.cur - 1);
  });

  window.addEventListener('beforeunload', (e) => {
    if (state && !state.done && state.items.some((x) => x.answer !== null)) e.preventDefault();
  });

  mountMochi();
  updatePoolInfo();
  refreshHome();
})();
