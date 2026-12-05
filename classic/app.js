(() => {
  const SHAPES = ['▲', '◆', '●', '■'];
  const MAX_POINTS = 1000;
  const DEFAULT_TIME = 20;

  const $ = (id) => document.getElementById(id);
  const screens = { start: $('start'), question: $('question'), results: $('results') };

  let quiz = null;
  let state = null;
  let timer = null;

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
      throw new Error('questions.js must contain a non-empty "questions" array.');
    }
    data.questions.forEach((q, i) => {
      if (typeof q.question !== 'string' || !Array.isArray(q.choices) || q.choices.length < 2) {
        throw new Error(`Question ${i + 1} needs "question" text and at least 2 "choices".`);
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
        throw new Error('Could not load questions.js. Check that it exists and has no syntax errors (see the browser console).');
      }
      quiz = validate(QUIZ);
      $('quiz-title').textContent = quiz.title || 'Quiz';
      document.title = quiz.title || 'Quiz';
      $('quiz-info').textContent = `${quiz.questions.length} questions`;
      $('start-btn').disabled = false;
      $('name').focus();
    } catch (err) {
      $('quiz-title').textContent = 'Quiz unavailable';
      $('error').textContent = err.message;
      $('error').hidden = false;
    }
  }

  function start() {
    const name = $('name').value.trim() || 'Student';
    const ordered = quiz.shuffleQuestions === false ? quiz.questions : shuffle(quiz.questions);
    // Per-question display order of choices; indices still refer to the original "choices" array.
    const questions = ordered.map((q) => {
      const idx = q.choices.map((_, i) => i);
      const doShuffle = (q.shuffleAnswers ?? quiz.shuffleAnswers) !== false;
      return { ...q, order: doShuffle ? shuffle(idx) : idx };
    });
    state = { name, questions, index: 0, score: 0, correct: 0, log: [] };
    show('question');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.questions[state.index];
    const limit = q.timeLimit || quiz.timeLimit || DEFAULT_TIME;

    $('q-count').textContent = `Question ${state.index + 1} of ${state.questions.length}`;
    $('q-score').textContent = `${state.score} pts`;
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
    const points = correct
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
      ? `Correct! +${points} points`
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
    tot.textContent = `Score so far: ${state.score} · ${state.correct}/${state.index + 1} correct`;
    fb.appendChild(tot);
    fb.hidden = false;

    $('q-score').textContent = `${state.score} pts`;
    const last = state.index === state.questions.length - 1;
    $('next-btn').textContent = last ? 'See results' : 'Next';
    $('next-btn').hidden = false;
    $('next-btn').focus();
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
    $('r-points').textContent = state.score;
    $('r-correct').textContent =
      `${state.correct} / ${total} correct (${Math.round((state.correct / total) * 100)}%)`;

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
          td.className = 'num';
        }
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
  }

  $('start-btn').addEventListener('click', start);
  $('name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !$('start-btn').disabled) start();
  });
  $('next-btn').addEventListener('click', next);
  $('again-btn').addEventListener('click', () => { show('start'); $('name').focus(); });

  load();
})();
