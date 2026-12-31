import { describe, expect, it } from 'vitest';
import { categories, difficulties, questions, totalQuestions, validateQuestions, type Question } from '../src/content';
import { completeQuestion, initialGame, restoreGame, undoQuestion } from '../src/game';
import { enUS, esSV } from '../src/locales';

describe('question bank', () => {
  it('defines ten categories with one question per difficulty', () => {
    expect(categories).toHaveLength(10);
    expect(difficulties).toHaveLength(3);
    expect(totalQuestions).toBe(30);
    expect(validateQuestions(questions)).toEqual([]);
    expect(questions).toHaveLength(30);
    expect(questions.filter(question => question.alternatives?.length)).toHaveLength(2);
    expect(questions.every(question => !question.question.es.includes('¿'))).toBe(true);
    expect(JSON.stringify(questions)).not.toMatch(/Home Alone|Panama Canal|Canal de Panamá|salvador-history-001/i);
  });
  it('requires the complete bilingual bank in release validation', () => {
    const fixture: Question[] = categories.flatMap(category =>
      difficulties.map(difficulty => {
        const id = `${category.id}-${difficulty}`;
        return { id, category: category.id, difficulty, question: { en: `Question ${id}`, es: `Pregunta ${id}` },
          answer: { en: `Answer ${id}`, es: `Respuesta ${id}` }, fact: { en: 'Fact', es: 'Dato' }, sources: ['https://example.com'] };
      }));
    expect(validateQuestions(fixture)).toEqual([]);
    expect(validateQuestions(fixture.slice(1))).not.toEqual([]);
    expect(validateQuestions([...fixture, fixture[0]])).not.toEqual([]);
  });
  it('keeps locale keys and values complete', () => {
    expect(Object.keys(esSV).sort()).toEqual(Object.keys(enUS).sort());
    for (const value of [...Object.values(esSV), ...Object.values(enUS)]) expect(value.trim()).not.toBe('');
  });
});

describe('game progress', () => {
  it('completes each question once and supports undo', () => {
    const id = questions[0].id;
    const completed = completeQuestion(initialGame, id);
    expect(completeQuestion(completed, id)).toBe(completed);
    expect(undoQuestion(completed, id).completed).toEqual([]);
  });
  it('recovers from invalid persistence and restores valid settings', () => {
    expect(restoreGame('corrupt')).toEqual(initialGame);
    const id = questions[0].id;
    expect(restoreGame(JSON.stringify({ completed: [id, id, 'unknown', 'salvador-history-001'], timerEnabled: true, duration: 45, started: true })))
      .toEqual({ completed: [id], timerEnabled: true, duration: 45, started: true });
  });
});
