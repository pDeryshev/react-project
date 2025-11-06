import type { Movie } from "../../types";
import { SearchResultItem } from "./SearchResultItem";

interface SearchResultsProps {
  results: Movie[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  onMovieClick: () => void;
  variant?: "desktop" | "mobile";
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  isLoading,
  error,
  searchQuery,
  onMovieClick,
  variant = "desktop"
}) => {
  if (isLoading) {
    return <div className={`${variant === "mobile" ? "mobile-search" : "search-result"}__loading`}>Поиск...</div>;
  }

  if (error) {
    return <div className={`${variant === "mobile" ? "mobile-search" : "search-result"}__error`}>{error}</div>;
  }

  if (results.length > 0) {
    return (
      <ul className={`${variant === "mobile" ? "mobile-search" : "search-result"}__list`}>
        {results.map((movie) => (
          <SearchResultItem
            key={movie.id}
            movie={movie}
            variant={variant}
            onClick={onMovieClick}
          />
        ))}
      </ul>
    );
  }

  if (searchQuery.trim()) {
    return <div className={`${variant === "mobile" ? "mobile-search" : "search-result"}__empty`}>Фильмы не найдены</div>;
  }

  return variant === "mobile" ? (
    <div className="mobile-search-placeholder">Введите название фильма для поиска</div>
  ) : null;
};