// Quiz content. Edit the data below; keep the `const QUIZ =` line and the final semicolon.
// "answer" is the 0-based index of the correct choice in "choices" (0 = first).
const QUIZ = {
  "title": "General Knowledge Quiz",
  "timeLimit": 20,
  "shuffleQuestions": true,
  "shuffleAnswers": true,
  "questions": [
    {
      "question": "What is the chemical symbol for water?",
      "choices": ["H2O", "CO2", "O2", "NaCl"],
      "answer": 0,
      "explanation": "Each water molecule is two hydrogen atoms bonded to one oxygen atom."
    },
    {
      "question": "Which planet is known as the Red Planet?",
      "choices": ["Venus", "Mars", "Jupiter", "Saturn"],
      "answer": 1,
      "explanation": "Iron oxide (rust) on its surface gives Mars its reddish color."
    },
    {
      "question": "What is 7 × 8?",
      "choices": ["54", "56", "63", "48"],
      "answer": 1,
      "explanation": "7 × 8 = 56."
    },
    {
      "question": "Who wrote \"Romeo and Juliet\"?",
      "choices": ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"],
      "answer": 2,
      "explanation": "Shakespeare wrote it around 1595."
    },
    {
      "question": "The Earth orbits the Sun.",
      "choices": ["True", "False"],
      "answer": 0,
      "timeLimit": 10,
      "explanation": "The Earth takes about 365.25 days to orbit the Sun.",
      "shuffleAnswers": false
    }
  ]
};
