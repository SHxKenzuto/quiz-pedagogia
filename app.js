(() => {
  'use strict';

  const TOTAL = 25;
  const PASS = 18;
  const EXAM_SECONDS = 30 * 60;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const HIST_KEY = 'pedagogia-quiz-history';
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
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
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
      chosen = shuffle(p).slice(0, TOTAL);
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
    $('timer').classList.toggle('warn', state.remaining <= 120);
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
      fb.textContent = ok ? 'Risposta corretta.' : 'Risposta errata: la corretta è evidenziata in verde.';
    } else {
      fb.hidden = true;
    }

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
    if (state.mode === 'exam' && state.cur < state.items.length - 1) {
      setTimeout(() => { if (state && !state.done) go(state.cur + 1); }, 220);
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
      ? `Hai ancora ${blanks} domand${blanks === 1 ? 'a' : 'e'} senza risposta, che conteranno come errori. Consegnare comunque?`
      : 'Confermi la consegna?';
    if (await confirmBox(msg)) finish(false);
  }

  function finish(timeout) {
    if (!state || state.done) return;
    state.done = true;
    clearInterval(timerId);
    const n = state.items.length;
    const correct = state.items.filter((x) => x.answer === x.q.c).length;
    const blank = state.items.filter((x) => x.answer === null).length;
    const wrong = n - correct - blank;
    const elapsed = Math.min((Date.now() - state.startedAt) / 1000, state.mode === 'exam' ? EXAM_SECONDS : Infinity);
    const full = n === TOTAL;
    const threshold = full ? PASS : Math.ceil((PASS / TOTAL) * n);
    const passed = correct >= threshold;

    const v = $('verdict');
    v.className = 'verdict ' + (passed ? 'pass' : 'fail');
    $('verdictLabel').textContent = passed ? 'Superato' : 'Non superato';
    $('scoreNum').textContent = correct;
    document.querySelector('.verdict-score .of').textContent = '/' + n;
    const need = passed ? '' : ` Ti mancano ${threshold - correct} rispost${threshold - correct === 1 ? 'a' : 'e'} corrett${threshold - correct === 1 ? 'a' : 'e'}.`;
    $('verdictNote').textContent =
      (timeout ? 'Tempo scaduto. ' : '') + `Soglia: ${threshold} su ${n}.` + need;
    $('stCorrect').textContent = correct;
    $('stWrong').textContent = wrong;
    $('stBlank').textContent = blank;
    $('stTime').textContent = fmtTime(elapsed);
    $('retryWrongBtn').disabled = correct === n;

    if (full && !state.review) {
      const h = storageGet();
      h.unshift({ d: Date.now(), s: correct, p: passed, m: state.mode });
      storageSet(h.slice(0, 12));
    }
    renderReview();
    show('result');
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
      box.innerHTML = '<p class="muted">Nessun errore: tutte le risposte sono corrette.</p>';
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
      return `<span class="hist-item"><b class="${r.p ? 'pass' : 'fail'}">${r.s}/25</b> · ${r.m === 'exam' ? 'Esame' : 'Allen.'} · ${when}</span>`;
    }).join('');
    box.innerHTML = `<h3>Ultime prove</h3><div class="hist-list">${items}</div>`;
  }

  // ---------- events ----------
  document.querySelectorAll('.mode-card').forEach((b) =>
    b.addEventListener('click', () => start(b.dataset.mode)));
  $('prevBtn').addEventListener('click', () => go(state.cur - 1));
  $('nextBtn').addEventListener('click', () => go(state.cur + 1));
  $('submitBtn').addEventListener('click', submit);
  $('quitBtn').addEventListener('click', async () => {
    if (await confirmBox('Vuoi abbandonare la prova? Le risposte date andranno perse.')) {
      clearInterval(timerId);
      state = null;
      renderHistory();
      show('home');
    }
  });
  $('againBtn').addEventListener('click', () => start(state.mode));
  $('retryWrongBtn').addEventListener('click', () => {
    const ids = state.items.filter((x) => x.answer !== x.q.c).map((x) => x.q.id);
    start('train', ids);
    state.review = true;
  });
  $('homeBtn').addEventListener('click', () => { renderHistory(); show('home'); });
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

  updatePoolInfo();
  renderHistory();
})();
