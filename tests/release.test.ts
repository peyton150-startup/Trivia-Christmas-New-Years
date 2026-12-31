import { expect, it } from 'vitest';
import { questions, validateQuestions } from '../src/content';

it('requires a valid active question bank for the release', () => {
  expect(validateQuestions(questions)).toEqual([]);
});

