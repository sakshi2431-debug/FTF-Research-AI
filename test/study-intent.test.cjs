const { test } = require('node:test');
const assert = require('node:assert/strict');
const parse = require('../study-intent.js');

const requests = [
  ['Create a quiz on Python variables', 'quiz', 'Python variables'],
  ['Quiz me on photosynthesis', 'quiz', 'photosynthesis'],
  ['Can you quiz me about accessibility?', 'quiz', 'accessibility'],
  ['I need a quiz about cell biology', 'quiz', 'cell biology'],
  ['Make me a Python quiz', 'quiz', 'Python'],
  ['Please generate a 5-question quiz on React hooks.', 'quiz', 'React hooks'],
  ['Make a quiz for me about ecology', 'quiz', 'ecology'],
  ['Quiz on data structures', 'quiz', 'data structures'],
  ['Create flashcards about accessibility', 'flash', 'accessibility'],
  ['Can you make me flash cards for UX research?', 'flash', 'UX research'],
  ['I’d like some flashcards about biology', 'flash', 'biology'],
  ['Build 10 UX flashcards', 'flash', 'UX'],
  ['Flashcards: climate change', 'flash', 'climate change'],
  ['Turn photosynthesis notes into flashcards', 'flash', 'photosynthesis notes'],
  ['Convert my biology notes to a quiz', 'quiz', 'my biology notes'],
  ['Give me flash-cards from my notes, please.', 'flash', 'my notes'],
  ['Create a quiz', 'quiz', ''],
  ['Can you quiz me?', 'quiz', ''],
  ['Make flashcards', 'flash', ''],
  ['Create a 5-question quiz', 'quiz', ''],
  ['Create a multiple-choice quiz', 'quiz', ''],
  ['Build 10 flashcards', 'flash', ''],
];
for (const [input, kind, topic] of requests) {
  test(input, () => assert.deepEqual(parse(input), { kind, topic }));
}

for (const input of [
  'Explain Python variables',
  'What are flashcards?',
  'How do I create a quiz?',
  'Can you explain how to make flashcards?',
  'Compare quizzes and flashcards',
  'Do not create a quiz on Python',
  'Please explain biology without flashcards',
  'Tell me about the quiz rules',
  'My teacher mentioned a quiz tomorrow',
  'Write a function to grade quizzes',
  '',
]) {
  test(`keeps general questions in the existing flow: ${input}`, () => assert.equal(parse(input), null));
}
