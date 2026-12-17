(() => {
  'use strict';

  // versione dei file (il ?v= dello script), usata anche per i dati caricati dopo
  const ASSET_V = (document.currentScript && new URL(document.currentScript.src).searchParams.get('v')) || '1';
  const TOTAL = 26;     // 24 crocette + 2 aperte
  const PASS = 18;      // voto minimo in trentesimi
  const MAX_VOTE = 30;  // aperte 0-2 punti ciascuna, le 24 crocette si dividono gli altri 26 punti
  const fmtVote = (v) => (Math.round(v * 10) / 10).toLocaleString('it-IT');
  const EXAM_SECONDS = 2 * 60 * 60; // 2 ore (tempo esteso DSA)
  const LETTERS = ['A', 'B', 'C', 'D'];
  const HIST_KEY = 'pedagogia-quiz-history';
  // Memoria errori: peso 1 = normale. Sbagliata/saltata -> 3 (poi 4, tetto).
  // Indovinata -> il peso extra si dimezza; sotto 0,3 torna normale.
  const W_WRONG = 3, W_MAX = 4, W_MIN_EXTRA = 0.3;
  const MAX_REVIEW_PER_SESSION = 8;
  // Options referring to the others ("nessuna delle precedenti", "tutte le risposte"...) keep their original order.
  const FIXED_ORDER = /precedent|tutte le|entrambe|nessuna delle|sopra|elencat/i;

  const $ = (id) => document.getElementById(id);
  const screens = { home: $('home'), quiz: $('quiz'), result: $('result'), open: $('open'), openResult: $('openResult') };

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
    $('topbarRight').hidden = name !== 'quiz' && name !== 'open';
    $('timer').hidden = name !== 'quiz' || !state || state.mode !== 'exam';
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
  // ---------- memoria errori (riusata per chiuse e aperte) ----------
  // weights: peso di estrazione, scende gradualmente.
  // pending: domande "da ripassare" in home; esce appena viene indovinata una volta.
  function makeMemory(weightKey, pendingKey) {
    const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
    const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
    // migrazione: chi aveva già pesi salvati ma non la lista "da ripassare"
    if (localStorage.getItem(pendingKey) === null && localStorage.getItem(weightKey) !== null) {
      save(pendingKey, Object.keys(load(weightKey, {})).map(Number));
    }
    return {
      weights: () => load(weightKey, {}),
      pending: () => load(pendingKey, []),
      record(id, ok) {
        const w = load(weightKey, {});
        const pend = new Set(load(pendingKey, []));
        const cur = w[id] || 1;
        if (ok) {
          const extra = (cur - 1) / 2;
          if (extra < W_MIN_EXTRA) delete w[id]; else w[id] = 1 + extra;
          pend.delete(id);
        } else {
          w[id] = Math.min(W_MAX, Math.max(W_WRONG, cur + 1));
          pend.add(id);
        }
        save(weightKey, w);
        save(pendingKey, [...pend]);
      },
      // Estrazione pesata senza ripetizioni (Efraimidis–Spirakis), con tetto sulle domande "pesanti".
      pick(list, n, cap) {
        const w = load(weightKey, {});
        const keyed = list.map((q) => {
          const wt = w[q.id] || 1;
          return { q, boosted: wt > 1, key: Math.pow(Math.random(), 1 / wt) };
        }).sort((a, b) => b.key - a.key);
        const out = [];
        let boosted = 0;
        for (const k of keyed) {
          if (out.length >= n) break;
          if (k.boosted) {
            if (boosted >= cap) continue;
            boosted++;
          }
          out.push(k.q);
        }
        return shuffle(out);
      },
      reviewIds(max) {
        const w = load(weightKey, {});
        return load(pendingKey, []).sort((a, b) => (w[b] || 1) - (w[a] || 1)).slice(0, max);
      },
    };
  }
  const closedMem = makeMemory('pedagogia-quiz-weights', 'pedagogia-quiz-pending');
  function recordResult(it) {
    if (it.recorded) return;
    if (it.kind === 'o') {
      if (!it.result) return;
      it.recorded = true;
      openMem.record(it.q.id, it.result.cls === 'good');
      return;
    }
    it.recorded = true;
    closedMem.record(it.q.id, it.answer === it.q.c);
  }
  const weightedPick = (list, n) => closedMem.pick(list, n, MAX_REVIEW_PER_SESSION);
  const reviewIds = () => closedMem.reviewIds(Infinity).filter((id) => QUESTIONS[id]);

  // ---------- pool / filters ----------
  function range() {
    let a = parseInt($('fromLez').value, 10) || 2;
    let b = parseInt($('toLez').value, 10) || 96;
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
    $('rangeLabel').textContent = a === 2 && b === 96 ? '(tutte)' : `(lezioni ${a}–${b})`;
  }

  // ---------- session ----------
  // Ogni quiz: 26 domande, di cui OPEN_MIN..OPEN_MAX aperte (in fondo). Totale sempre 30:
  // ogni aperta vale da 0 a 2 punti, le chiuse si dividono i punti rimanenti.
  const OPEN_MIN = 2, OPEN_MAX = 2, OPEN_POINTS = 2;
  function buildItem(q) {
    const idx = [0, 1, 2, 3];
    const order = q.o.some((o) => FIXED_ORDER.test(o)) ? idx : shuffle(idx);
    return { kind: 'c', q, order, answer: null };
  }
  const buildOpenItem = (q) => ({ kind: 'o', q, answer: '', result: null });
  const isAnswered = (x) => (x.kind === 'o' ? x.answer.trim() !== '' || !!x.result : x.answer !== null);
  const isGood = (x) => (x.kind === 'o' ? !!x.result && x.result.cls === 'good' : x.answer === x.q.c);
  function pointValues(items) {
    const k = items.filter((x) => x.kind === 'o').length;
    const c = items.length - k;
    if (!c) return { open: MAX_VOTE / k, closed: 0 };
    let open = k ? OPEN_POINTS : 0;
    if (k * open >= MAX_VOTE) open = MAX_VOTE / items.length; // solo nei ripassi con tante aperte
    return { open, closed: (MAX_VOTE - k * open) / c };
  }
  // punti di una risposta aperta: arrotondati al mezzo punto
  function openPoints(result, max) {
    if (!result) return 0;
    const s = result.ai ? result.score : Math.min(1, result.score / 0.6);
    return Math.round(s * max * 2) / 2;
  }

  // ids = { c: [...], o: [...] } per i ripassi; senza ids si genera un quiz nuovo
  function start(mode, ids) {
    let closed, opens;
    if (ids) {
      closed = shuffle((ids.c || []).map((id) => ({ ...QUESTIONS[id], id })));
      opens = shuffle((ids.o || []).map((id) => ({ ...OPEN_QUESTIONS[id], id })));
      if (!closed.length && !opens.length) return;
    } else {
      const op = openPool();
      const k = Math.min(op.length, OPEN_MIN + Math.floor(Math.random() * (OPEN_MAX - OPEN_MIN + 1)));
      opens = openMem.pick(op, k, 2);
      const p = pool();
      if (p.length < 1 && !opens.length) return;
      closed = weightedPick(p, TOTAL - opens.length);
    }
    ostate = null;
    state = {
      mode,
      items: [...closed.map(buildItem), ...opens.map(buildOpenItem)],
      cur: 0,
      startedAt: Date.now(),
      remaining: EXAM_SECONDS,
      done: false,
      review: !!ids,
    };
    state.points = pointValues(state.items);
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
    state.items.forEach((x, i) => {
      const b = document.createElement('button');
      b.className = 'cell';
      b.textContent = i + 1;
      b.setAttribute('aria-label', 'Vai alla domanda ' + (i + 1) + (x.kind === 'o' ? ' (aperta)' : ''));
      b.addEventListener('click', () => go(i));
      g.appendChild(b);
    });
  }

  // blocco con l'esito di una risposta aperta (usato nel ripasso e nella revisione finale)
  function openResultBlock(x, max) {
    const r = x.result;
    const wrap = document.createElement('div');
    wrap.className = 'ocheck';
    const pts = openPoints(r, max);
    const pct = Math.round(r.score * 100);
    wrap.innerHTML = `<div class="oscore"><span class="oscore-label ${r.cls}"></span><div class="meter"><div class="meter-bar ${r.cls}" style="width:${r.ai ? pct : Math.min(100, Math.round(r.score / 0.6 * 100))}%"></div></div><span class="oscore-pct"></span></div>`;
    wrap.querySelector('.oscore-label').textContent = r.cls === 'good' ? '✓ Corretta' : r.cls === 'mid' ? '~ Parziale' : '✕ Da rivedere';
    wrap.querySelector('.oscore-pct').textContent = `${fmtVote(pts)}/${fmtVote(max)} punti`;
    if (r.feedback) {
      const f = document.createElement('p'); f.className = 'ofeedback'; f.textContent = r.feedback; wrap.appendChild(f);
    }
    const t = document.createElement('p'); t.className = 'omodel-title'; t.textContent = 'Risposta di riferimento'; wrap.appendChild(t);
    const m = document.createElement('p'); m.className = 'omodel';
    if (r.ai) m.textContent = x.q.a; else m.innerHTML = highlightModel(x.q.a, r.concepts || []);
    wrap.appendChild(m);
    if (r.cls !== 'good') {
      const ex = explainWidget(x.q.q, x.q.a, x.answer.trim());
      t.classList.add('with-explain');
      t.appendChild(ex.btn);
      wrap.appendChild(ex.box);
    }
    const miss = document.createElement('p'); miss.className = 'omissing';
    const list = r.ai ? r.missing : (r.concepts || []).filter((c) => !c.hit).map((c) => c.raw);
    miss.textContent = list.length ? (r.ai ? 'Da aggiungere o correggere: ' + list.join(' · ') : 'Concetti che mancano: ' + list.join(', ')) : (r.skipped ? '' : 'Non manca niente di importante! ✨');
    wrap.appendChild(miss);
    const src = document.createElement('p'); src.className = 'osource';
    src.textContent = r.skipped ? '' : r.ai ? '✨ Corretta da Gemini' : '⚡ Correzione rapida a parole chiave' + (AI_URL ? ' (Gemini non disponibile ora)' : '');
    wrap.appendChild(src);
    return wrap;
  }

  function render() {
    const n = state.items.length;
    const it = state.items[state.cur];
    const train = state.mode === 'train';
    const isOpen = it.kind === 'o';
    const locked = train && (isOpen ? !!it.result : it.answer !== null);

    $('qNum').textContent = `Domanda ${state.cur + 1} di ${n}`;
    $('qLez').textContent = (isOpen ? `✎ Aperta · ${fmtVote(state.points.open)} punti · ` : '') + 'Lezione ' + it.q.l;
    $('qText').textContent = it.q.q;

    const ol = $('options');
    ol.innerHTML = '';
    ol.hidden = isOpen;
    $('qOpenBox').hidden = !isOpen;
    const fb = $('feedback');
    fb.hidden = true;
    $('explainSlot').innerHTML = '';

    if (isOpen) {
      const ta = $('qAnswer');
      ta.value = it.answer;
      ta.readOnly = locked || state.done;
      $('qOpenHint').textContent = train
        ? 'Scrivi la risposta con parole tue, poi premi Correggi.'
        : 'Scrivi la risposta con parole tue: Mochi la corregge alla consegna ♡';
      $('qCorrect').hidden = !train || locked;
      $('qSkipOpen').hidden = !train || locked;
      const res = $('qOpenResult');
      res.innerHTML = '';
      if (locked) res.appendChild(openResultBlock(it, state.points.open));
    } else {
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
      if (locked) {
        const ok = it.answer === it.q.c;
        fb.hidden = false;
        fb.className = 'feedback ' + (ok ? 'ok' : 'ko');
        fb.textContent = ok ? '✓ Risposta giusta!' : '✕ Ops! Quella giusta è in verde ♡';
        if (!ok) {
          const ex = explainWidget(it.q.q, it.q.o[it.q.c], it.answer === null ? '' : it.q.o[it.answer], { id: it.q.id, chosenIdx: it.answer });
          fb.classList.add('with-explain');
          fb.appendChild(ex.btn);
          $('explainSlot').appendChild(ex.box);
        }
      }
    }

    if (!locked && !isAnswered(it) && !state.grading) mood($('mascotQuiz'), 'think', isOpen ? pick(['Scrivi tutto quello che ti viene in mente ♡', 'Con parole tue, va benissimo ✨']) : pick(MSG.think));
    $('prevBtn').disabled = state.cur === 0;
    $('nextBtn').disabled = state.cur === n - 1;
    updateProgress();
  }

  function updateProgress() {
    const n = state.items.length;
    const train = state.mode === 'train';
    const answered = state.items.filter(isAnswered).length;
    $('answeredCount').textContent = `${answered}/${n} risposte`;
    $('progressBar').style.width = (answered / n) * 100 + '%';
    [...$('qgrid').children].forEach((c, i) => {
      const x = state.items[i];
      c.className = 'cell' + (x.kind === 'o' ? ' open' : '');
      if (isAnswered(x)) {
        if (train && (x.kind === 'c' || x.result)) c.classList.add(isGood(x) ? 'good' : (x.kind === 'o' && x.result.cls === 'mid' ? 'mid' : 'bad'));
        else c.classList.add('answered');
      }
      if (i === state.cur) c.classList.add('current');
    });
  }

  function choose(origIdx) {
    const it = state.items[state.cur];
    if (it.kind !== 'c') return;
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

  async function correctOpenInQuiz(skip) {
    const it = state.items[state.cur];
    if (it.kind !== 'o' || it.result) return;
    if (!skip && !$('qAnswer').value.trim()) { mood($('mascotQuiz'), 'think', 'Scrivi qualcosa, anche poche parole ♡'); return; }
    const session = state;
    it.answer = skip ? '' : $('qAnswer').value.trim();
    $('qCorrect').disabled = true; $('qSkipOpen').disabled = true;
    $('qCorrect').textContent = 'Mochi sta correggendo…';
    if (!skip) mood($('mascotQuiz'), 'think', 'Fammi leggere con calma… ♡');
    const result = await gradeAnswer(it.q, it.answer, skip);
    $('qCorrect').disabled = false; $('qSkipOpen').disabled = false;
    $('qCorrect').textContent = 'Correggi ✨';
    if (state !== session || it.result) return;
    it.result = result;
    recordResult(it);
    mood($('mascotQuiz'), result.cls === 'good' ? 'happy' : result.cls === 'mid' ? 'think' : 'sad', pick(OMSG[result.cls]));
    if (session.items[session.cur] === it) render(); else updateProgress();
  }

  function go(i) {
    if (!state || i < 0 || i >= state.items.length) return;
    state.cur = i;
    render();
    window.scrollTo(0, 0);
  }

  // ---------- finish ----------
  async function submit() {
    const blanks = state.items.filter((x) => !isAnswered(x)).length;
    const msg = blanks
      ? `Hai ancora ${blanks} domand${blanks === 1 ? 'a' : 'e'} senza risposta: conteranno come errori. Consegno lo stesso?`
      : 'Hai risposto a tutto! Consegniamo? ✨';
    if (await confirmBox(msg)) finish(false);
  }

  async function finish(timeout) {
    if (!state || state.done) return;
    const session = state;
    state.done = true;
    clearInterval(timerId);
    const elapsed = Math.min((Date.now() - state.startedAt) / 1000, state.mode === 'exam' ? EXAM_SECONDS : Infinity);

    // correggo le aperte non ancora corrette (in esame: tutte)
    const toGrade = state.items.filter((x) => x.kind === 'o' && !x.result);
    if (toGrade.length) {
      state.grading = true;
      $('grading').hidden = false;
      $('verdictBody').hidden = true;
      $('reviewWrap').hidden = true;
      show('result');
      mood($('mascotResult'), 'think');
      await Promise.all(toGrade.map(async (x) => {
        x.result = await gradeAnswer(x.q, x.answer.trim(), !x.answer.trim());
      }));
      if (state !== session) return;
      state.grading = false;
    }
    $('grading').hidden = true;
    $('verdictBody').hidden = false;
    $('reviewWrap').hidden = false;
    state.items.forEach(recordResult);

    const P = state.points;
    const closedItems = state.items.filter((x) => x.kind === 'c');
    const openItems = state.items.filter((x) => x.kind === 'o');
    const correct = closedItems.filter((x) => x.answer === x.q.c).length;
    const blank = state.items.filter((x) => (x.kind === 'o' ? !x.answer.trim() : x.answer === null)).length;
    const openPts = openItems.reduce((s, x) => s + openPoints(x.result, P.open), 0);
    const vote = Math.min(MAX_VOTE, correct * P.closed + openPts);
    const voteR = Math.round(vote * 10) / 10;
    const passed = voteR >= PASS;
    const full = state.items.length === TOTAL;

    $('verdict').className = 'verdict ' + (passed ? 'pass' : 'fail');
    $('verdictLabel').textContent = passed ? '👑 Superato! 👑' : 'Non ancora… ♡';
    $('mascotResult').dataset.mood = passed ? 'cheer' : 'sad';
    $('scoreNum').textContent = fmtVote(vote);
    document.querySelector('.verdict-score .of').textContent = '/30';
    const miss = Math.max(0, PASS - voteR);
    const note = passed
      ? (voteR >= MAX_VOTE ? 'Punteggio pieno!! Sei una vera principessa della pedagogia ✨' : 'Ne servivano 18: sei stata bravissima! ✨')
      : `Per il 18 ti manca${miss <= 1 ? '' : 'no'} solo ${fmtVote(miss)} punt${miss === 1 ? 'o' : 'i'}. Mochi crede in te ♡`;
    $('verdictNote').textContent = (timeout ? 'Tempo scaduto! ' : '') + note;
    $('stCorrect').textContent = `${correct}/${closedItems.length}`;
    $('stOpen').textContent = openItems.length ? `${fmtVote(openPts)}/${fmtVote(openItems.length * P.open)}` : '—';
    $('stBlank').textContent = blank;
    $('stTime').textContent = fmtTime(elapsed);
    $('stPointsInfo').textContent = openItems.length
      ? `Ogni crocetta vale ${(Math.round(P.closed * 100) / 100).toLocaleString('it-IT')} punti, ogni aperta fino a ${fmtVote(P.open)}.`
      : '';
    $('retryWrongBtn').disabled = state.items.every(isGood);

    if (full && !state.review) {
      const h = storageGet();
      h.unshift({ d: Date.now(), s: correct, v: voteR, p: passed, m: state.mode });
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
      const ok = isGood(x);
      if (only && ok) return;
      const d = document.createElement('div');
      d.className = 'rv ' + (ok ? 'good' : !isAnswered(x) ? '' : 'bad');
      const q = document.createElement('p');
      q.className = 'rv-q';
      q.innerHTML = `<small>${i + 1}. · Lez. ${x.q.l}${x.kind === 'o' ? ' · aperta' : ''}</small>`;
      q.appendChild(document.createTextNode(x.q.q));
      d.appendChild(q);
      if (x.kind === 'o') {
        const y = document.createElement('p');
        y.className = 'rv-yours';
        y.textContent = x.answer.trim() ? 'La tua: ' + x.answer.trim() : 'Nessuna risposta';
        d.appendChild(y);
        if (x.result) d.appendChild(openResultBlock(x, state.points.open));
      } else {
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
        if (!ok) {
          const ex = explainWidget(x.q.q, x.q.o[x.q.c], x.answer === null ? '' : x.q.o[x.answer], { id: x.q.id, chosenIdx: x.answer });
          right.classList.add('with-explain');
          right.appendChild(ex.btn);
          d.appendChild(ex.box);
        }
      }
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
    const c = reviewIds().length;
    const o = openReviewIds().length;
    const box = $('reviewBox');
    if (!c && !o) { box.hidden = true; return; }
    box.hidden = false;
    const parts = [];
    if (c) parts.push(`${c} a crocette`);
    if (o) parts.push(`${o} apert${o === 1 ? 'a' : 'e'}`);
    const tot = c + o;
    $('reviewCount').textContent = `${tot} domand${tot === 1 ? 'a' : 'e'} da ripassare (${parts.join(' + ')})`;
    $('reviewStart').hidden = !c;
    $('reviewOpenStart').hidden = !o;
  }
  function refreshHome() { renderHistory(); renderReviewBox(); }

  // ---------- domande aperte: correzione automatica per concetti chiave ----------
  const OPEN_TOTAL = 10;
  // Correttore AI (Cloudflare Worker -> Gemini). Vuoto = solo correzione a parole chiave.
  const AI_URL = 'https://quiz-pedagogia-correttore.quiz-pedagogia.workers.dev';
  const AI_TIMEOUT_MS = 45000; // il Worker può ritentare se Gemini è sovraccarico
  async function gradeWithAI(q, answer) {
    if (!AI_URL) throw new Error('no ai');
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), AI_TIMEOUT_MS);
    try {
      const res = await fetch(AI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q.q, reference: q.a, answer }),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error('ai ' + res.status);
      const r = await res.json();
      if (typeof r.score !== 'number') throw new Error('ai bad');
      return r;
    } finally { clearTimeout(t); }
  }
  // correzione di una risposta aperta: Gemini se disponibile, altrimenti parole chiave
  async function gradeAnswer(q, answer, skip) {
    if (!skip && answer && AI_URL) {
      try {
        const r = await gradeWithAI(q, answer);
        const cls = r.verdict === 'corretta' ? 'good' : r.verdict === 'parziale' ? 'mid' : 'bad';
        return { ai: true, score: r.score / 100, cls, feedback: r.feedback, missing: r.missing || [] };
      } catch { /* riserva sotto */ }
    }
    const g = gradeOpen(q.a, skip ? '' : answer);
    return { ...g, ai: false, skipped: skip || !answer, cls: g.score >= OPEN_PASS ? 'good' : g.score >= OPEN_MID ? 'mid' : 'bad' };
  }
  // ---------- Approfondisci: spiegazione estesa di una risposta, scritta da Gemini ----------
  const EXPLAIN_KEY = 'pedagogia-explain';
  const EXPLAIN_MAX = 150;
  const explainCache = (() => { try { return JSON.parse(localStorage.getItem(EXPLAIN_KEY)) || {}; } catch { return {}; } })();
  function saveExplain(key, text) {
    explainCache[key] = text;
    const keys = Object.keys(explainCache);
    keys.slice(0, Math.max(0, keys.length - EXPLAIN_MAX)).forEach((k) => delete explainCache[k]);
    try { localStorage.setItem(EXPLAIN_KEY, JSON.stringify(explainCache)); } catch { /* spazio pieno: pazienza */ }
  }
  // chiamata al Worker per spiegazioni e approfondimenti
  async function aiExplain(body) {
    if (!AI_URL) throw new Error('no ai');
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), AI_TIMEOUT_MS);
    try {
      const res = await fetch(AI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        const e = new Error('ai ' + res.status);
        e.busy = res.status === 502 || res.status === 429;
        throw e;
      }
      const r = await res.json();
      if (!r.explanation) throw new Error('ai bad');
      return r.explanation;
    } finally { clearTimeout(t); }
  }
  const aiErrorText = (e) => (e && e.busy
    ? 'Gemini è molto occupato in questo momento: riprova tra un minutino ♡'
    : 'Ora Mochi non riesce a spiegartela, riprova tra un attimo ♡');

  // spiegazioni delle crocette preparate in anticipo (caricate solo al primo bisogno)
  let preparedPromise = null;
  function loadPrepared() {
    if (!preparedPromise) {
      preparedPromise = fetch('explanations.json?v=' + ASSET_V)
        .then((r) => (r.ok ? r.json() : { c: {} }))
        .catch(() => { preparedPromise = null; return { c: {} }; });
    }
    return preparedPromise;
  }

  // Bottone "Approfondisci" (vicino alla risposta corretta) + riquadro con la spiegazione.
  // closed = { id, chosenIdx } per le crocette: si usa la spiegazione pronta, se c'è.
  // Dentro il riquadro, "Approfondisci ancora" chiede all'AI di andare oltre quanto già letto.
  function explainWidget(question, correct, chosen, closed) {
    const key = question + '|' + correct + '|' + (chosen || '');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'explain-btn';
    btn.textContent = 'Approfondisci ✨';
    const box = document.createElement('div');
    box.className = 'explain-box';
    box.hidden = true;
    const para = (cls, text) => { const p = document.createElement('p'); p.className = cls; p.textContent = text; return p; };

    function showDeep(text) {
      box.querySelector('.explain-deep-wrap')?.remove();
      const w = document.createElement('div');
      w.className = 'explain-deep-wrap';
      w.append(para('explain-deep-title', 'Approfondimento ✨'), para('explain-text', text));
      box.insertBefore(w, box.querySelector('.explain-note'));
    }
    function show(text, prepared) {
      box.innerHTML = '';
      box.appendChild(para('explain-text', text));
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'explain-btn explain-more';
      more.textContent = 'Approfondisci ancora ✨';
      box.appendChild(more);
      box.appendChild(para('explain-note', (prepared ? 'Spiegazione preparata con Gemini' : 'Spiegazione scritta da Gemini') + ': può contenere imprecisioni. Nel dubbio fa fede il materiale del corso.'));
      box.hidden = false;
      btn.hidden = true;
      const deepKey = 'deep|' + key;
      if (explainCache[deepKey]) { showDeep(explainCache[deepKey]); more.hidden = true; }
      more.addEventListener('click', async () => {
        more.disabled = true;
        more.textContent = 'Mochi sta cercando…';
        box.querySelector('.explain-err')?.remove();
        try {
          const deep = await aiExplain({ mode: 'deepen', question, correct, chosen: chosen || '', previous: text });
          saveExplain(deepKey, deep);
          showDeep(deep);
          more.hidden = true;
        } catch (e) {
          more.disabled = false;
          more.textContent = 'Riprova ✨';
          more.after(para('explain-text explain-err', aiErrorText(e)));
        }
      });
    }

    btn.addEventListener('click', async () => {
      if (closed) {
        btn.disabled = true;
        const data = await loadPrepared();
        btn.disabled = false;
        const pr = data.c && data.c[closed.id];
        if (pr && pr.e) {
          const why = closed.chosenIdx != null && pr.w ? pr.w[closed.chosenIdx] : '';
          show(pr.e + (why ? '\n\nSulla tua risposta: ' + why : ''), true);
          return;
        }
      }
      if (explainCache[key]) { show(explainCache[key], false); return; }
      btn.disabled = true;
      btn.textContent = 'Mochi sta cercando…';
      try {
        const text = await aiExplain({ mode: 'explain', question, correct, chosen: chosen || '' });
        saveExplain(key, text);
        show(text, false);
      } catch (e) {
        btn.disabled = false;
        btn.textContent = 'Riprova ✨';
        box.innerHTML = '';
        box.appendChild(para('explain-text', aiErrorText(e)));
        box.hidden = false;
      }
    });
    return { btn, box };
  }

  const OPEN_PASS = 0.4;   // >= 40% dei concetti chiave: risposta valida
  const OPEN_MID = 0.2;    // 20-40%: parziale
  const openMem = makeMemory('pedagogia-open-weights', 'pedagogia-open-pending');
  const openReviewIds = () => openMem.reviewIds(Infinity).filter((id) => OPEN_QUESTIONS[id]);
  const STOP = new Set(('a ad al allo ai agli all alla alle anche ancora avere aveva avevano c che chi ci come con contro cosa cui da dal dallo dai dagli dall dalla dalle de degli dei del dell della delle dello deve devono di dove e ed egli era erano essa esse essere essi esso fa fare fino fra gli ha hanno il in infatti invece io l la le lei li lo loro lui ma mai molto ne negli nei nel nell nella nelle nello no non nostro o ogni oltre per perche perché più piu poi poiche può puo quale quali quando quanto quella quelle quelli quello questa queste questi questo se sei senza si sia siano solo sono stata stati stato su sua sue sugli sui sul sull sulla sulle suo suoi tale tali tra tutta tutte tutti tutto un una uno vi viene vengono cioè cioe ossia così cosi mentre dunque quindi però pero sempre stesso stessa stessi propria proprio propri proprie modo parte attraverso secondo verso dopo prima durante tramite rispetto base ogni alcuni alcune altro altra altri altre essere favorisce favorire permette permettere rende rendere').split(' '));
  const norm = (w) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const words = (t) => (t.match(/[A-Za-zÀ-ÿ']+/g) || []).map((w) => w.replace(/^[a-zA-Z]{1,3}'/, '')).filter(Boolean);
  // due parole "coincidono" se condividono la radice (plurali, femminili, desinenze verbali)
  function sameRoot(a, b) {
    if (a === b) return true;
    const min = Math.min(a.length, b.length);
    if (min < 4) return false;
    const need = min <= 5 ? min - 1 : 5;
    let i = 0;
    while (i < min && a[i] === b[i]) i++;
    return i >= need;
  }
  function keyConcepts(model) {
    const seen = [];
    const out = [];
    const toks = model.split(/(\s+)/);
    let sentenceStart = true;
    for (const raw of words(model)) {
      const w = norm(raw);
      const isName = /^[A-ZÀ-Ý]/.test(raw) && !sentenceStart;
      sentenceStart = /[.;:!?]$/.test(raw);
      if (w.length < 4 || STOP.has(w)) continue;
      if (seen.some((x) => sameRoot(x, w))) continue;
      seen.push(w);
      out.push({ w, raw, weight: isName ? 2 : 1 });
    }
    return out;
  }
  function gradeOpen(model, answer) {
    const concepts = keyConcepts(model);
    const mine = words(answer).map(norm).filter((w) => w.length >= 3);
    let got = 0, tot = 0;
    concepts.forEach((c) => {
      c.hit = mine.some((m) => sameRoot(m, c.w));
      tot += c.weight;
      if (c.hit) got += c.weight;
    });
    return { score: tot ? got / tot : 0, concepts };
  }
  function highlightModel(model, concepts) {
    const esc = (t) => t.replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
    return model.split(/([A-Za-zÀ-ÿ']+)/).map((tok) => {
      if (!/[A-Za-zÀ-ÿ]/.test(tok)) return esc(tok);
      const w = norm(tok.replace(/^[a-zA-Z]{1,3}'/, ''));
      const c = concepts.find((x) => w.length >= 4 && !STOP.has(w) && sameRoot(x.w, w));
      if (!c) return esc(tok);
      return `<span class="${c.hit ? 'hit' : 'miss'}">${esc(tok)}</span>`;
    }).join('');
  }

  let ostate = null;
  const OMSG = {
    good: ['Wow, hai centrato i concetti! ✨', 'Bravissima, risposta da 30! 👑', 'Perfetta, Mochi è fiero di te ♡'],
    mid: ['Ci sei quasi! Guarda cosa manca ♡', 'Buona base, aggiungi qualche concetto ✨'],
    bad: ['Niente paura, rileggi quella giusta ♡', 'Questa la ripassiamo insieme ♡'],
  };
  function openPool() {
    const [a, b] = range();
    return OPEN_QUESTIONS.map((q, i) => ({ ...q, id: i })).filter((q) => q.l >= a && q.l <= b);
  }
  function startOpen(fromIds) {
    const chosen = fromIds
      ? shuffle(fromIds.map((id) => ({ ...OPEN_QUESTIONS[id], id }))).slice(0, OPEN_TOTAL)
      : openMem.pick(openPool(), OPEN_TOTAL, 4);
    if (!chosen.length) return;
    state = null;
    ostate = { items: chosen.map((q) => ({ q, answer: '', result: null })), cur: 0 };
    renderOpen();
    show('open');
  }
  function renderOpen() {
    const n = ostate.items.length;
    const it = ostate.items[ostate.cur];
    $('oNum').textContent = `Domanda ${ostate.cur + 1} di ${n}`;
    $('oLez').textContent = 'Lezione ' + it.q.l;
    $('oText').textContent = it.q.q;
    const ta = $('oAnswer');
    ta.value = it.answer;
    ta.readOnly = !!it.result;
    $('oProgressBar').style.width = (ostate.items.filter((x) => x.result).length / n) * 100 + '%';
    const done = !!it.result;
    $('oCheck').hidden = !done;
    $('oSubmit').hidden = done;
    $('oSkip').hidden = done;
    $('oNext').hidden = !done;
    $('oNext').textContent = ostate.cur === n - 1 ? 'Vedi il risultato ✨' : 'Avanti →';
    if (!done) {
      mood($('mascotOpen'), 'think');
      $('oBubble').textContent = pick(['Scrivi tutto quello che ti viene in mente ♡', 'Con parole tue, va benissimo ✨', 'Prenditi il tuo tempo ♡']);
      setTimeout(() => ta.focus(), 50);
      return;
    }
    const r = it.result;
    const pct = Math.round(r.score * 100);
    const cls = r.cls;
    $('oLabel').className = 'oscore-label ' + cls;
    $('oLabel').textContent = cls === 'good' ? '✓ Corretta' : cls === 'mid' ? '~ Parziale' : '✕ Da rivedere';
    $('oMeter').className = 'meter-bar ' + cls;
    $('oMeter').style.width = pct + '%';
    $('oPct').textContent = r.ai ? pct + '/100' : pct + '% dei concetti';
    $('oFeedback').hidden = !r.feedback;
    $('oFeedback').textContent = r.feedback || '';
    $('oSource').textContent = r.ai ? '✨ Corretta da Gemini' : (r.skipped ? '' : '⚡ Correzione rapida a parole chiave' + (AI_URL ? ' (Gemini non disponibile ora)' : ''));
    if (r.ai) {
      $('oModelHint').textContent = '';
      $('oModel').textContent = it.q.a;
      $('oMissing').textContent = r.missing.length ? 'Da aggiungere o correggere: ' + r.missing.join(' · ') : 'Non manca niente di importante! ✨';
    } else {
      $('oModelHint').textContent = '(in rosa acceso i concetti che hai centrato, in rosa chiaro quelli da aggiungere)';
      $('oModel').innerHTML = highlightModel(it.q.a, r.concepts);
      const missing = r.concepts.filter((c) => !c.hit).map((c) => c.raw);
      $('oMissing').textContent = missing.length ? 'Concetti che mancano: ' + missing.join(', ') : 'Hai toccato tutti i concetti chiave! ✨';
    }
    $('oExplainBtn').innerHTML = '';
    $('oExplainSlot').innerHTML = '';
    if (cls !== 'good') {
      const ex = explainWidget(it.q.q, it.q.a, it.answer);
      $('oExplainBtn').appendChild(ex.btn);
      $('oExplainSlot').appendChild(ex.box);
    }
  }
  async function checkOpen(skip) {
    const it = ostate.items[ostate.cur];
    const session = ostate;
    it.answer = skip ? '' : $('oAnswer').value.trim();
    $('oSubmit').disabled = true; $('oSkip').disabled = true;
    if (!skip) {
      $('oSubmit').textContent = 'Mochi sta correggendo…';
      mood($('mascotOpen'), 'think');
      $('oBubble').textContent = 'Fammi leggere con calma… ♡';
    }
    const result = await gradeAnswer(it.q, it.answer, skip);
    $('oSubmit').disabled = false; $('oSkip').disabled = false;
    $('oSubmit').textContent = 'Correggi ✨';
    if (ostate !== session) return; // è uscita nel frattempo
    it.result = result;
    const ok = result.cls === 'good';
    openMem.record(it.q.id, ok);
    const cls = result.cls;
    mood($('mascotOpen'), ok ? 'happy' : cls === 'mid' ? 'think' : 'sad');
    $('oBubble').textContent = pick(OMSG[cls]);
    renderOpen();
  }
  function nextOpen() {
    if (ostate.cur < ostate.items.length - 1) { ostate.cur++; renderOpen(); window.scrollTo(0, 0); return; }
    finishOpen();
  }
  function finishOpen() {
    const n = ostate.items.length;
    const good = ostate.items.filter((x) => x.result && x.result.cls === 'good').length;
    const passed = good >= Math.ceil(n * 0.6);
    $('oVerdict').className = 'verdict ' + (passed ? 'pass' : 'fail');
    $('oVerdictLabel').textContent = passed ? '👑 Ottimo lavoro! 👑' : 'Continuiamo a ripassare ♡';
    $('mascotOpenResult').dataset.mood = passed ? 'cheer' : 'sad';
    $('oScoreNum').textContent = good;
    document.querySelector('#oVerdict .of').textContent = '/' + n;
    $('oVerdictNote').textContent = `Risposte corrette: ${good} su ${n}.`;
    const box = $('oReview');
    box.innerHTML = '';
    ostate.items.filter((x) => x.result.cls !== 'good').forEach((x) => {
      const d = document.createElement('div');
      d.className = 'rv bad';
      const q = document.createElement('p');
      q.className = 'rv-q';
      q.innerHTML = `<small>Lez. ${x.q.l} · ${Math.round(x.result.score * 100)}${x.result.ai ? '/100' : '%'}</small>`;
      q.appendChild(document.createTextNode(x.q.q));
      const m = document.createElement('p');
      m.className = 'rv-model';
      m.textContent = '✓ ' + x.q.a;
      d.append(q, m);
      const ex = explainWidget(x.q.q, x.q.a, x.answer);
      m.classList.add('with-explain');
      m.appendChild(ex.btn);
      d.appendChild(ex.box);
      if (x.answer) {
        const y = document.createElement('p');
        y.className = 'rv-yours';
        y.textContent = 'La tua: ' + x.answer;
        d.appendChild(y);
      }
      box.appendChild(d);
    });
    if (!box.children.length) box.innerHTML = '<p class="muted">Niente da rivedere, tutte centrate! ✨♡</p>';
    show('openResult');
    if (passed) confetti();
  }
  $('openModeBtn').addEventListener('click', () => startOpen());
  $('oSubmit').addEventListener('click', () => {
    if (!$('oAnswer').value.trim()) { $('oBubble').textContent = 'Scrivi qualcosa, anche poche parole ♡'; mood($('mascotOpen'), 'think'); return; }
    checkOpen(false);
  });
  $('oSkip').addEventListener('click', () => checkOpen(true));
  $('oNext').addEventListener('click', nextOpen);
  $('oAnswer').addEventListener('input', () => { if (ostate) ostate.items[ostate.cur].answer = $('oAnswer').value; });
  $('oAgainBtn').addEventListener('click', () => startOpen());
  $('oHomeBtn').addEventListener('click', () => { refreshHome(); show('home'); });
  $('reviewOpenStart').addEventListener('click', () => startOpen(openReviewIds()));

  // ---------- events ----------
  document.querySelectorAll('.mode-card[data-mode]').forEach((b) =>
    b.addEventListener('click', () => start(b.dataset.mode)));
  $('prevBtn').addEventListener('click', () => go(state.cur - 1));
  $('nextBtn').addEventListener('click', () => go(state.cur + 1));
  $('submitBtn').addEventListener('click', submit);
  $('quitBtn').addEventListener('click', async () => {
    if (await confirmBox('Vuoi davvero uscire? Le risposte date andranno perse 🥺')) {
      clearInterval(timerId);
      state = null;
      ostate = null;
      refreshHome();
      show('home');
    }
  });
  $('againBtn').addEventListener('click', () => start(state.review ? 'train' : state.mode));
  $('qCorrect').addEventListener('click', () => correctOpenInQuiz(false));
  $('qSkipOpen').addEventListener('click', () => correctOpenInQuiz(true));
  $('qAnswer').addEventListener('input', () => {
    if (!state || state.done) return;
    const it = state.items[state.cur];
    if (it.kind === 'o' && !it.result) { it.answer = $('qAnswer').value; updateProgress(); }
  });
  $('retryWrongBtn').addEventListener('click', () => {
    const wrong = state.items.filter((x) => !isGood(x));
    start('train', { c: wrong.filter((x) => x.kind === 'c').map((x) => x.q.id), o: wrong.filter((x) => x.kind === 'o').map((x) => x.q.id) });
  });
  $('homeBtn').addEventListener('click', () => { refreshHome(); show('home'); });
  $('reviewStart').addEventListener('click', () => {
    const ids = reviewIds().slice(0, TOTAL);
    if (!ids.length) return;
    start('train', { c: ids });
  });
  $('onlyWrong').addEventListener('change', renderReview);
  ['fromLez', 'toLez'].forEach((id) => $(id).addEventListener('input', updatePoolInfo));

  document.addEventListener('keydown', (e) => {
    if (!state || state.done || screens.quiz.hidden || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (state.items[state.cur].kind !== 'c' && e.key.length === 1) return;
    if ($('confirmDlg').open) return;
    const k = e.key.toUpperCase();
    const pos = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : LETTERS.indexOf(k);
    if (pos >= 0) { choose(state.items[state.cur].order[pos]); e.preventDefault(); }
    else if (e.key === 'ArrowRight') go(state.cur + 1);
    else if (e.key === 'ArrowLeft') go(state.cur - 1);
  });

  window.addEventListener('beforeunload', (e) => {
    if (state && !state.done && state.items.some(isAnswered)) e.preventDefault();
  });

  mountMochi();
  updatePoolInfo();
  refreshHome();
})();
