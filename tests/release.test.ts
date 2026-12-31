import { expect, it } from 'vitest';
import { questions, validateQuestions } from '../src/content';

it('requires all 30 validated questions for the release', () => {
  expect(validateQuestions(questions)).toEqual([]);
});
