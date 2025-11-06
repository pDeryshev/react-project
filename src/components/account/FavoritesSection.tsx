import React, { useCallback, useState } from "react";
import type { Movie } from "../../types";
import { FavoriteMovieItem } from "./FavoriteMovieItem";
import { LoadingState } from "../movie/LoadingState";

interface FavoritesSectionProps {
  favorites: Movie[];
  isLoading: boolean;
  onRemoveFromFavorites: (movieId: number) => void;
}

export const FavoritesSection: React.FC<FavoritesSectionProps> = ({
  favorites,
  isLoading,
  onRemoveFromFavorites
}) => {
  const [hoveredMovieId, setHoveredMovieId] = useState<number | null>(null);

  const handleMouseEnter = useCallback((movieId: number) => {
    setHoveredMovieId(movieId);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredMovieId(null);
  }, []);

  const handleRemove = useCallback((movieId: number) => {
    onRemoveFromFavorites(movieId);
  }, [onRemoveFromFavorites]);

  if (isLoading) {
    return (
      <LoadingState className="favorites-section"/>
    );
  }

  return (
    <div className="favorites-section">
      <ul className="favorites-section__list">
        {favorites.map(movie => (
          <FavoriteMovieItem
            key={movie.id}
            movie={movie}
            isHovered={hoveredMovieId === movie.id}
            onMouseEnter={() => handleMouseEnter(movie.id)}
            onMouseLeave={() => handleMouseLeave}
            onRemove={() => handleRemove(movie.id)}
          />
        ))}
      </ul>
    </div>
  );
};