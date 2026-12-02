# Quiz

A Kahoot-style multiple-choice quiz that runs in the browser. Students enter a name, answer timed questions (faster correct answers earn more points), and see their score with a per-question review at the end.

## Editing questions

All content lives in `questions.json`:

```json
{
  "title": "General Knowledge Quiz",
  "timeLimit": 20,
  "shuffleQuestions": false,
  "questions": [
    {
      "question": "Which planet is known as the Red Planet?",
      "choices": ["Venus", "Mars", "Jupiter", "Saturn"],
      "answer": 1,
      "timeLimit": 15
    }
  ]
}
```

- `answer` is the **0-based index** of the correct choice (`0` = first choice).
- `choices` can have 2 or more entries (4 fits the layout best).
- `timeLimit` (seconds) is optional, both quiz-wide and per question; default is 20.
- `shuffleQuestions` (optional) randomizes question order for each attempt.

## Running

It's a static site, but it must be served over HTTP (browsers block `fetch` of local files opened via `file://`).

Locally:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

To host it for students, enable **GitHub Pages** (Settings → Pages → deploy from branch, root folder). The quiz will be at `https://<user>.github.io/<repo>/`.

## Scoring

Correct answers earn 500–1000 points depending on speed; wrong or timed-out answers earn 0.

Note: because everything runs in the browser, the answer key in `questions.json` is visible to anyone who opens dev tools. Fine for practice, not for graded exams.
