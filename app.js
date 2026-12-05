(() => {
  const SHAPES = ['▲', '◆', '●', '■'];
  const MAX_POINTS = 1000;
  const DEFAULT_TIME = 20;
  const NO_TOPIC = 'Other';

  const $ = (id) => document.getElementById(id);
  const screens = { start: $('start'), topics: $('topics'), question: $('question'), results: $('results') };

  let quiz = null;
  let state = null;
  let timer = null;
  let topics = []; // [{ name, count }] in order of first appearance

  const topicOf = (q) => (typeof q.topic === 'string' && q.topic.trim()) || NO_TOPIC;

  function show(name) {
    for (const [k, el] of Object.entries(screens)) el.hidden = k !== name;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function validate(data) {
    if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
      throw new Error('questions-v2.js must contain a non-empty "questions" array.');
    }
    data.questions.forEach((q, i) => {
      if (typeof q.question !== 'string' || !Array.isArray(q.choices) || q.choices.length < 2) {
        throw new Error(`Question ${i + 1} needs "question" text and at least 2 "choices".`);
      }
      if (q.topic !== undefined && typeof q.topic !== 'string') {
        throw new Error(`Question ${i + 1} has a "topic" that is not text.`);
      }
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) {
        throw new Error(`Question ${i + 1} has an invalid "answer" index.`);
      }
    });
    return data;
  }

  function load() {
    try {
      if (typeof QUIZ === 'undefined') {
        throw new Error('Could not load questions-v2.js. Check that it exists and has no syntax errors (see the browser console).');
      }
      quiz = validate(QUIZ);
      $('quiz-title').textContent = quiz.title || 'Quiz';
      document.title = quiz.title || 'Quiz';
      $('quiz-info').textContent = `${quiz.questions.length} questions`;
      buildTopics();
      $('start-btn').textContent = topics.length > 1 ? 'Next' : 'Start';
      $('start-btn').disabled = false;
      $('name').focus();
    } catch (err) {
      $('quiz-title').textContent = 'Quiz unavailable';
      $('error').textContent = err.message;
      $('error').hidden = false;
    }
  }

  function buildTopics() {
    const counts = new Map();
    for (const q of quiz.questions) counts.set(topicOf(q), (counts.get(topicOf(q)) || 0) + 1);
    topics = [...counts].map(([name, count]) => ({ name, count }));

    const list = $('topic-list');
    list.innerHTML = '';
    for (const t of topics) {
      const row = document.createElement('label');
      row.className = 'topic-row';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = true;
      cb.value = t.name;
      cb.addEventListener('change', updateTopicSummary);
      const name = document.createElement('span');
      name.className = 'topic-name';
      name.textContent = t.name;
      const count = document.createElement('span');
      count.className = 'topic-count';
      count.textContent = `${t.count} question${t.count === 1 ? '' : 's'}`;
      row.append(cb, name, count);
      list.appendChild(row);
    }
    updateTopicSummary();
  }

  const topicBoxes = () => [...$('topic-list').querySelectorAll('input[type=checkbox]')];
  const selectedTopics = () => new Set(topicBoxes().filter((cb) => cb.checked).map((cb) => cb.value));

  function updateTopicSummary() {
    const boxes = topicBoxes();
    const checked = boxes.filter((cb) => cb.checked).length;
    const all = $('topic-all');
    all.checked = checked === boxes.length;
    all.indeterminate = checked > 0 && checked < boxes.length;

    const sel = selectedTopics();
    const n = quiz.questions.filter((q) => sel.has(topicOf(q))).length;
    $('topic-summary').textContent = n === 0
      ? 'Select at least one topic.'
      : `${n} question${n === 1 ? '' : 's'} from ${checked} topic${checked === 1 ? '' : 's'}`;
    $('go-btn').disabled = n === 0;
  }

  function toTopics() {
    if (topics.length > 1) {
      show('topics');
      $('topic-all').focus();
    } else {
      start();
    }
  }

  function start() {
    const name = $('name').value.trim() || 'Student';
    const sel = selectedTopics();
    const pool = topics.length > 1 ? quiz.questions.filter((q) => sel.has(topicOf(q))) : quiz.questions;
    if (pool.length === 0) return;
    const ordered = quiz.shuffleQuestions === false ? pool : shuffle(pool);
    // Per-question display order of choices; indices still refer to the original "choices" array.
    const questions = ordered.map((q) => {
      const idx = q.choices.map((_, i) => i);
      const doShuffle = (q.shuffleAnswers ?? quiz.shuffleAnswers) !== false;
      return { ...q, order: doShuffle ? shuffle(idx) : idx };
    });
    const timed = document.querySelector('input[name=mode]:checked').value === 'timed';
    state = { name, timed, questions, index: 0, score: 0, correct: 0, log: [] };
    show('question');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.questions[state.index];
    const limit = q.timeLimit || quiz.timeLimit || DEFAULT_TIME;

    $('q-count').textContent = `Question ${state.index + 1} of ${state.questions.length}`;
    $('q-score').textContent = scoreLabel();
    $('q-topic').textContent = topics.length > 1 ? topicOf(q) : '';
    $('q-text').textContent = q.question;
    $('feedback').hidden = true;
    $('next-btn').hidden = true;

    const box = $('choices');
    box.innerHTML = '';
    q.order.forEach((i, pos) => {
      const text = q.choices[i];
      const b = document.createElement('button');
      b.className = 'choice';
      b.dataset.index = i;
      const shape = document.createElement('span');
      shape.className = 'shape';
      shape.setAttribute('aria-hidden', 'true');
      shape.textContent = SHAPES[pos % SHAPES.length];
      const label = document.createElement('span');
      label.textContent = text;
      b.append(shape, label);
      b.addEventListener('click', () => answer(i));
      box.appendChild(b);
    });

    const startedAt = performance.now();
    state.startedAt = startedAt;
    state.limit = limit;
    clearInterval(timer);
    $('timer').hidden = !state.timed;
    if (!state.timed) return;
    const tick = () => {
      const left = Math.max(0, limit - (performance.now() - startedAt) / 1000);
      $('timer-fill').style.width = `${(left / limit) * 100}%`;
      $('timer-num').textContent = Math.ceil(left);
      if (left <= 0) answer(null);
    };
    tick();
    timer = setInterval(tick, 100);
  }

  function answer(choice) {
    clearInterval(timer);
    const q = state.questions[state.index];
    if (state.log.length > state.index) return; // already answered

    const elapsed = (performance.now() - state.startedAt) / 1000;
    const correct = choice === q.answer;
    // Kahoot-style: faster correct answers earn more, minimum half points.
    const points = correct && state.timed
      ? Math.round(MAX_POINTS * (1 - Math.min(elapsed / state.limit, 1) / 2))
      : 0;

    state.score += points;
    if (correct) state.correct++;
    state.log.push({ q, choice, correct, points });

    for (const b of $('choices').children) {
      const i = Number(b.dataset.index);
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct');
      else b.classList.add('dim');
      if (i === choice) b.classList.add('picked');
    }

    const fb = $('feedback');
    fb.className = 'feedback ' + (correct ? 'ok' : 'bad');
    fb.innerHTML = '';
    const head = document.createElement('div');
    head.className = 'fb-head';
    head.textContent = correct
      ? (state.timed ? `Correct! +${points} points` : 'Correct!')
      : choice === null ? "Time's up!" : 'Incorrect';
    fb.appendChild(head);
    if (!correct) {
      const ans = document.createElement('div');
      ans.textContent = `Correct answer: ${q.choices[q.answer]}`;
      fb.appendChild(ans);
    }
    if (q.explanation) {
      const ex = document.createElement('div');
      ex.className = 'fb-explain';
      ex.textContent = q.explanation;
      fb.appendChild(ex);
    }
    const tot = document.createElement('div');
    tot.className = 'fb-total';
    tot.textContent = state.timed
      ? `Score so far: ${state.score} · ${state.correct}/${state.index + 1} correct`
      : `Score so far: ${state.correct}/${state.index + 1} correct`;
    fb.appendChild(tot);
    fb.hidden = false;

    $('q-score').textContent = scoreLabel();
    const last = state.index === state.questions.length - 1;
    $('next-btn').textContent = last ? 'See results' : 'Next';
    $('next-btn').hidden = false;
    $('next-btn').focus();
  }

  function scoreLabel() {
    return state.timed ? `${state.score} pts` : `${state.correct} correct`;
  }

  function next() {
    state.index++;
    if (state.index < state.questions.length) renderQuestion();
    else showResults();
  }

  function showResults() {
    show('results');
    const total = state.questions.length;
    $('r-name').textContent = state.name;
    const pct = Math.round((state.correct / total) * 100);
    screens.results.classList.toggle('untimed', !state.timed);
    if (state.timed) {
      $('r-points').textContent = state.score;
      $('r-unit').textContent = 'points';
      $('r-correct').textContent = `${state.correct} / ${total} correct (${pct}%)`;
    } else {
      $('r-points').textContent = `${state.correct} / ${total}`;
      $('r-unit').textContent = 'correct';
      $('r-correct').textContent = `${pct}% · untimed`;
    }

    renderTopicBreakdown();

    const body = $('r-review');
    body.innerHTML = '';
    let running = 0;
    state.log.forEach(({ q, choice, correct, points }, n) => {
      running += points;
      const tr = document.createElement('tr');
      const cells = [
        String(n + 1),
        null,
        correct ? `+${points}` : '0',
        String(running),
      ];
      cells.forEach((text, c) => {
        const td = document.createElement('td');
        if (c === 1) {
          const qEl = document.createElement('div');
          qEl.className = 'q';
          qEl.textContent = q.question;
          const aEl = document.createElement('div');
          aEl.className = correct ? 'ok' : 'bad';
          aEl.textContent = correct
            ? `✓ ${q.choices[q.answer]}`
            : `✗ ${choice === null ? 'No answer' : q.choices[choice]} (correct: ${q.choices[q.answer]})`;
          td.append(qEl, aEl);
        } else {
          td.textContent = text;
          td.className = c >= 2 ? 'num pts' : 'num';
        }
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  function renderTopicBreakdown() {
    const stats = new Map();
    for (const { q, correct, points } of state.log) {
      const t = topicOf(q);
      const s = stats.get(t) || { total: 0, correct: 0, points: 0 };
      s.total++;
      if (correct) s.correct++;
      s.points += points;
      stats.set(t, s);
    }
    const wrap = $('r-topics-wrap');
    wrap.hidden = stats.size < 2;
    const body = $('r-topics');
    body.innerHTML = '';
    // Keep the same topic order as the selection screen.
    for (const { name } of topics) {
      const s = stats.get(name);
      if (!s) continue;
      const pct = Math.round((s.correct / s.total) * 100);
      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.textContent = name;
      const tdCorrect = document.createElement('td');
      tdCorrect.className = 'num';
      tdCorrect.textContent = `${s.correct} / ${s.total}`;
      const tdPct = document.createElement('td');
      const bar = document.createElement('div');
      bar.className = 'pct';
      const track = document.createElement('div');
      track.className = 'pct-bar';
      const fill = document.createElement('div');
      fill.className = 'pct-fill' + (pct < 50 ? ' low' : pct < 75 ? ' mid' : '');
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      const num = document.createElement('span');
      num.className = 'pct-num';
      num.textContent = `${pct}%`;
      bar.append(track, num);
      tdPct.appendChild(bar);
      const tdPts = document.createElement('td');
      tdPts.className = 'num pts';
      tdPts.textContent = String(s.points);

      tr.append(tdName, tdCorrect, tdPct, tdPts);
      body.appendChild(tr);
    }
  }

  $('start-btn').addEventListener('click', toTopics);
  $('name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !$('start-btn').disabled) {
      e.preventDefault();
      toTopics();
    }
  });
  $('topic-all').addEventListener('change', (e) => {
    for (const cb of topicBoxes()) cb.checked = e.target.checked;
    updateTopicSummary();
  });
  $('back-btn').addEventListener('click', () => { show('start'); $('name').focus(); });
  $('go-btn').addEventListener('click', start);
  $('next-btn').addEventListener('click', next);
  $('again-btn').addEventListener('click', () => {
    if (topics.length > 1) toTopics();
    else { show('start'); $('name').focus(); }
  });

  load();
})();
