# Quiz

A Kahoot-style multiple-choice quiz that runs in the browser. Students enter a name, choose timed or untimed scoring, pick which topics to cover, and answer the questions. In timed mode, faster correct answers earn more points. After each question they get feedback, and at the end they see their total score with a breakdown for each question.

## Running

Double-click `index.html` to open it. No server is needed.

To host it for students, enable **GitHub Pages** (Settings → Pages → deploy from branch, root folder). The quiz will be at `https://<user>.github.io/<repo>/`.

## Classic version

`classic/` holds a frozen copy of the original version, with its own `questions.js` and no topic selection or untimed mode. The new version's start screen links to it, and it links back. Edit `classic/questions.js` to change its questions; the root `questions-v2.js` only affects the new version.

## Editing questions

All content lives in `questions-v2.js` (the classic version uses `classic/questions.js`). It is JSON with `const QUIZ =` in front and a `;` at the end. The app uses a `.js` file instead of `.json` because browsers allow a page opened from disk to load a script but not a JSON file.

```js
const QUIZ = {
  "title": "General Knowledge Quiz",
  "timeLimit": 20,
  "shuffleQuestions": true,
  "shuffleAnswers": true,
  "questions": [
    {
      "topic": "Ch. 4: The Solar System",
      "question": "Which planet is known as the Red Planet?",
      "choices": ["Venus", "Mars", "Jupiter", "Saturn"],
      "answer": 1,
      "explanation": "Iron oxide on its surface gives Mars its reddish color.",
      "timeLimit": 15
    }
  ]
};
```

| Field | Where | Meaning |
|---|---|---|
| `topic` | question | Optional. Used to group questions, such as by textbook chapter. When the quiz has more than one topic, students choose topics with checkboxes before starting, and the results show a breakdown by topic. Topics are listed in the order they first appear in the file. Questions without a topic are grouped under "Other". |
| `question`, `choices` | question | Required. Give 2 or more choices; 4 fits the layout best. |
| `answer` | question | Required. The **0-based index** into `choices` as written, so `0` is the first choice. This stays correct even when the choices are shuffled. |
| `explanation` | question | Optional. Shown in the feedback after the student answers. |
| `timeLimit` | quiz or question | Optional, in seconds. The default is 20. Applies only in timed mode. |
| `shuffleQuestions` | quiz | Optional. Randomizes question order on each attempt. The default is `true`. |
| `shuffleAnswers` | quiz or question | Optional. Randomizes the order choices are displayed in. The default is `true`. Set it to `false` on a single question to keep a fixed order, such as True/False. |

If the page says "Quiz unavailable", the question file has a syntax error, usually a missing comma or quote. The browser console (F12) shows the line.

## Scoring

Students choose a scoring mode on the first screen:

- **Timed**: each question has a countdown (`timeLimit`). Correct answers earn 500–1000 points depending on speed, and wrong or timed-out answers earn 0.
- **Untimed**: no countdown. The score is the number of questions answered correctly, and points aren't shown.

The results screen shows the total, a by-topic breakdown (number correct and percentage per topic, plus points in timed mode), and a by-question review.

Because everything runs in the browser, anyone who opens dev tools can see the answer key in the question file. That's fine for practice, but don't use it for graded tests.

## Browser caching

Browsers can keep showing an old copy of the question file after it changes. Giving the file a new name (for example `questions-v3.js`) and updating the `<script src="...">` line in `index.html` forces every browser to load the new questions.
