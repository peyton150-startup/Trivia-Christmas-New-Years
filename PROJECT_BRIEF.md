# 2027 New Year's Trivia

Bilingual English and Salvadoran Spanish family trivia, locally hosted and playable offline. The active bank is `src/questions.json`, with category metadata in `src/content.ts`. The initial 2027 bank has 57 questions in eight categories, with 19 easy, 24 moderate and 14 hard. Question and category totals and progress derive from the dataset. Any category may contain any number of questions at any difficulty.

Gameplay uses green, gold and red firework selectors, simultaneous bilingual questions, optional hints, answer reveal, background explanations, replay, undo, category completion, reset and fullscreen. Answering is untimed and there is no scoring. Completion unlocks the ceremonial ball drop, countdown, fireworks and confetti. Players may leave the finale at any time.

The midnight navy and metallic gold visual theme uses locally rendered crystal ball, clocks, balloons, stars and fireworks. Control visual settings in `src/celebration.tsx` and `src/styles.css`. Reduced motion removes ongoing movement and advances the finale immediately.

Run `npm run ci` to check content, types, production build and browser interaction. Source references are stored in the bank; review notes identify remaining evidence limitations. See README for Windows setup.
