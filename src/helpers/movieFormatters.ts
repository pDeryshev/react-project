export const formatCurrency = (amount: number | string | null): string => {
  if (!amount) return "Нет информации";
  return `${amount.toLocaleString("ru-RU")} руб.`;
};

export const getMainGenre = (genres: string[] | undefined): string => {
  return genres?.[0] || "Жанр не указан";
};

export const formatRating = (rating: number | undefined): string => {
  return rating?.toFixed(1) || "N/A";
};

export const formatLanguage = (languageCode: string | undefined | null): string => {
  if (!languageCode) return "Нет информации";

  try {
    const languageNames = new Intl.DisplayNames(["ru"], { type: "language" });
    const languageName = languageNames.of(languageCode);

    // Делаем первую букву заглавной
    return languageName
      ? languageName.charAt(0).toUpperCase() + languageName.slice(1)
      : languageCode;
  } catch (error) {
    console.warn(`Cannot format language: ${languageCode}`, error);
    return languageCode;
  }
};