export function capitalizeFirstLetter(genres: string) {
  if (!genres) return "";
  return genres.charAt(0).toUpperCase() + genres.slice(1);
}