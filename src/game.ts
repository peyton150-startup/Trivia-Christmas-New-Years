import { questions } from './content';

export const storageKey = 'new-years-trivia-2027-v1';
export type Game = { completed: string[]; started: boolean };
export const initialGame: Game = { completed: [], started: false };

export function restoreGame(raw: string | null): Game {
  try {
    const saved = JSON.parse(raw ?? 'null');
    if (!saved || typeof saved !== 'object') return { ...initialGame };
    const validIds = new Set(questions.map(question => question.id));
    return {
      completed: Array.isArray(saved.completed) ? [...new Set<string>(saved.completed.filter((id: unknown) => typeof id === 'string' && validIds.has(id)))] : [],
      started: saved.started === true,
    };
  } catch {
    return { ...initialGame };
  }
}

export function completeQuestion(game: Game, id: string): Game {
  if (game.completed.includes(id)) return game;
  return { ...game, started: true, completed: [...game.completed, id] };
}

export function undoQuestion(game: Game, id: string): Game {
  return { ...game, completed: game.completed.filter(completedId => completedId !== id) };
}
