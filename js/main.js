/**
 * Application entry point: initializes routing, flashcards, and quiz modules.
 */
document.addEventListener("DOMContentLoaded", () => {
  const data = window.DiscussLearnData || { examples: [], words: [], quizQuestions: [] };

  window.DiscussLearnRouter.init();
  window.DiscussLearnExamples.init(data.examples);
  window.DiscussLearnFlashcards.init(data.words);
  window.DiscussLearnQuiz.init(data.quizQuestions);
});
