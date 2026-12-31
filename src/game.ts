import { questions } from './content';

export const storageKey = 'navidad-guanaca-v1';
export const durations = [15, 30, 45, 60] as const;
export type Duration = typeof durations[number];
export type Game = { completed: string[]; timerEnabled: boolean; duration: Duration; started: boolean };
export const initialGame: Game = { completed: [], timerEnabled: false, duration: 30, started: false };

export function restoreGame(raw: string | null): Game {
  try {
    const saved = JSON.parse(raw ?? 'null');
    if (!saved || typeof saved !== 'object') return { ...initialGame };
    const validIds = new Set(questions.map(question => question.id));
    return {
      completed: Array.isArray(saved.completed) ? [...new Set<string>(saved.completed.filter((id: unknown) => typeof id === 'string' && validIds.has(id)))] : [],
      timerEnabled: saved.timerEnabled === true,
      duration: durations.includes(saved.duration) ? saved.duration : initialGame.duration,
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
