// Функция для определения цвета рейтинга
export const getRatingColor = (rating: number, className: string): string => {
  if (rating >= 8) return `${className} ${className}--excellent` // Отличный - зеленый
  if (rating >= 7) return `${className} ${className}--good`; // Хороший - оранжевый
  if (rating >= 6) return `${className} ${className}--average`; // Средний - желтый
  return `${className} ${className}--poor`; // Низкий - красный
}