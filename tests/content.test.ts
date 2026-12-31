import { describe, expect, it } from 'vitest';
import { categories, difficulties, questions, totalQuestions, validateQuestions } from '../src/content';
import { completeQuestion, initialGame, restoreGame, undoQuestion } from '../src/game';
import { enUS, esSV } from '../src/locales';

describe('question bank', () => {
  it('uses the complete current dataset with variable difficulty distributions', () => {
    expect(totalQuestions).toBe(questions.length);
    expect(new Set(questions.map(q => q.category)).size).toBe(categories.length);
    expect(validateQuestions(questions)).toEqual([]);
    expect(difficulties.every(difficulty => questions.some(q => q.difficulty === difficulty))).toBe(true);
    expect(questions.every(q => !q.question.es.includes('¿'))).toBe(true);
    expect(questions.some(q => questions.some(other => q.id !== other.id && q.category === other.category && q.difficulty === other.difficulty))).toBe(true);
  });
  it('accepts uneven distributions and rejects duplicate question IDs and missing translations', () => {
    const fixture = questions.slice(0, 2);
    expect(validateQuestions(fixture)).toEqual([]);
    expect(validateQuestions([...fixture, fixture[0]])).not.toEqual([]);
    expect(validateQuestions([{ ...fixture[0], answer: { en: '', es: '' } }])).not.toEqual([]);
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
  it('recovers from invalid persistence and discards obsolete IDs and settings', () => {
    expect(restoreGame('corrupt')).toEqual(initialGame);
    const id = questions[0].id;
    expect(restoreGame(JSON.stringify({ completed: [id, id, 'unknown', 'salvador-history-001'], timerEnabled: true, duration: 45, started: true })))
      .toEqual({ completed: [id], started: true, quality: 'standard' });
  });
});
