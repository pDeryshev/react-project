import { capitalizeFirstLetter } from "./capitalizeFirstLetter";

// Для жанров используем fallback
export const createGenreTranslator = () => {
  const fallbackTranslations: Record<string, string> = {
    "history": "исторический",
    "horror": "ужасы",
    "scifi": "научная фантастика",
    "stand-up": "стендап",
    "fantasy": "фэнтези",
    "drama": "драма",
    "mystery": "мистика",
    "family": "семейный",
    "comedy": "комедия",
    "romance": "мелодрама",
    "music": "музыкальный",
    "crime": "криминал",
    "tv-movie": "телевизионный фильм",
    "documentary": "документальный",
    "action": "боевик",
    "thriller": "триллер",
    "western": "вестерн",
    "animation": "анимация",
    "war": "военный",
    "adventure": "приключения"
  };

  return (genre: string): string => {
    const translated = fallbackTranslations[genre] || genre;
    return capitalizeFirstLetter(translated);
  };
};

// Экспортируем готовую функцию для русского языка
export const translateGenre = createGenreTranslator();