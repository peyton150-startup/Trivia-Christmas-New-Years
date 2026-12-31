import bank from './questions.json';

export type Bilingual = { en: string; es: string };
export type Difficulty = 'easy' | 'moderate' | 'hard';
export type Question = {
  id: string;
  category: string;
  difficulty: Difficulty;
  question: Bilingual;
  hint: Bilingual;
  answer: Bilingual;
  fact: Bilingual;
  alternatives?: Bilingual[];
  sources: string[];
  reviewNote?: Bilingual;
};

export const categories = [
  {
    "id": "usu_history",
    "icon": "landmark",
    "en": "Usulután — History",
    "es": "Usulután — Historia"
  },
  {
    "id": "usu_geography",
    "icon": "mountain",
    "en": "Usulután and Salvadoran Geography",
    "es": "Geografía de Usulután y El Salvador"
  },
  {
    "id": "usu_culture",
    "icon": "utensils",
    "en": "Usulután — Culture and Traditions",
    "es": "Usulután — Cultura y Tradiciones"
  },
  {
    "id": "latam_history",
    "icon": "book",
    "en": "Latin America — History and Civilizations",
    "es": "Latinoamérica — Historia y Civilizaciones"
  },
  {
    "id": "latam_geography",
    "icon": "globe",
    "en": "Latin America — Geography",
    "es": "Latinoamérica — Geografía"
  },
  {
    "id": "latam_culture",
    "icon": "music",
    "en": "Latin America — Culture and Entertainment",
    "es": "Latinoamérica — Cultura y Entretenimiento"
  },
  {
    "id": "us_history",
    "icon": "landmark",
    "en": "United States — History",
    "es": "Estados Unidos — Historia"
  },
  {
    "id": "north_america_general",
    "icon": "film",
    "en": "North America — Geography, Sports and Entertainment",
    "es": "Norteamérica — Geografía, Deportes y Entretenimiento"
  }
] as const;

export const difficulties: Difficulty[] = ['easy', 'moderate', 'hard'];
export const questions: Question[] = bank as Question[];
export const totalQuestions = questions.length;

export function validateQuestions(items: Question[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const prompts = { en: new Set<string>(), es: new Set<string>() };
  if (!items.length) errors.push("Question bank is empty.");
  for (const item of items) {
    if (!item.id?.trim() || ids.has(item.id)) errors.push(`Invalid or duplicate ID: ${item.id}`);
    ids.add(item.id);
    if (!categories.some(category => category.id === item.category)) errors.push(`Unknown category: ${item.id}`);
    if (!difficulties.includes(item.difficulty)) errors.push(`Unknown difficulty: ${item.id}`);
    for (const field of ['question', 'answer', 'fact', 'hint'] as const) {
      for (const language of ['en', 'es'] as const) {
        const value = item[field]?.[language]?.trim();
        if (!value) errors.push(`Missing ${field}.${language}: ${item.id}`);
        if (value && field === 'question') {
          const seen = prompts[language];
          const key = value.toLocaleLowerCase(language);
          if (seen.has(key)) errors.push(`Duplicate ${field}.${language}: ${item.id}`);
          seen.add(key);
        }
      }
    }
    if (item.question?.es?.includes('¿')) errors.push(`Opening Spanish question mark: ${item.id}`);
    if (item.alternatives?.some(alternative => !alternative.en?.trim() || !alternative.es?.trim())) errors.push(`Incomplete alternative answer: ${item.id}`);
    if (!item.sources?.length || item.sources.some(source => !/^https?:\/\//.test(source))) errors.push(`Missing or invalid sources: ${item.id}`);
  }
  return errors;
}
