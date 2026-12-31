import bank from './questions.json';

export type Bilingual = { en: string; es: string };
export type Difficulty = 'easy' | 'moderate' | 'hard';
export type Question = {
  id: string;
  category: string;
  difficulty: Difficulty;
  question: Bilingual;
  answer: Bilingual;
  fact: Bilingual;
  alternatives?: Bilingual[];
  sources: string[];
};

export const categories = [
  { id: 'salvador-history', icon: 'landmark', en: 'Salvadoran History', es: 'Historia de El Salvador' },
  { id: 'salvador-geography', icon: 'mountain', en: 'Salvadoran Geography', es: 'Geografía de El Salvador' },
  { id: 'salvador-cuisine', icon: 'utensils', en: 'Salvadoran Cuisine', es: 'Gastronomía Salvadoreña' },
  { id: 'salvador-slang', icon: 'message', en: 'Salvadoran Slang and Sayings', es: 'Caliche y Dichos Salvadoreños' },
  { id: 'christmas-history', icon: 'book', en: 'Christmas History', es: 'Historia de la Navidad' },
  { id: 'world-traditions', icon: 'globe', en: 'Christmas Traditions Around the World', es: 'Tradiciones Navideñas del Mundo' },
  { id: 'christmas-media', icon: 'film', en: 'Christmas Movies and Songs', es: 'Películas y Canciones Navideñas' },
  { id: 'latin-music', icon: 'music', en: 'Latin Music and Artists', es: 'Música y Artistas Latinos' },
  { id: 'central-america', icon: 'map', en: 'Central American History', es: 'Historia de Centroamérica' },
  { id: 'general-knowledge', icon: 'lightbulb', en: 'General Knowledge', es: 'Cultura General' },
] as const;

export const difficulties: Difficulty[] = ['easy', 'moderate', 'hard'];
export const questions: Question[] = bank as Question[];
export const questionsPerCategory = difficulties.length;
export const totalQuestions = categories.length * questionsPerCategory;

export function validateQuestions(items: Question[], complete = true): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const prompts = { en: new Set<string>(), es: new Set<string>() };
  const answers = { en: new Set<string>(), es: new Set<string>() };
  if (complete && items.length !== totalQuestions) errors.push(`Expected exactly ${totalQuestions} questions.`);
  for (const item of items) {
    if (!item.id?.trim() || ids.has(item.id)) errors.push(`Invalid or duplicate ID: ${item.id}`);
    ids.add(item.id);
    if (!categories.some(category => category.id === item.category)) errors.push(`Unknown category: ${item.id}`);
    if (!difficulties.includes(item.difficulty)) errors.push(`Unknown difficulty: ${item.id}`);
    for (const field of ['question', 'answer', 'fact'] as const) {
      for (const language of ['en', 'es'] as const) {
        const value = item[field]?.[language]?.trim();
        if (!value) errors.push(`Missing ${field}.${language}: ${item.id}`);
        if (value && field !== 'fact') {
          const seen = field === 'question' ? prompts[language] : answers[language];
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
  for (const category of categories) {
    for (const difficulty of difficulties) {
      const count = items.filter(item => item.category === category.id && item.difficulty === difficulty).length;
      if (count > 1 || (complete && count !== 1)) errors.push(`${category.id}/${difficulty}: expected one question, found ${count}`);
    }
  }
  return errors;
}
