import React from "react";
import type { Movie } from "../../types";
import MovieCard from "../movie/MovieCard";
import CloseIcon from "../../assets/images/icon/CloseIcon";

interface FavoriteMovieItemProps {
  movie: Movie;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onRemove: () => void;
}

export const FavoriteMovieItem: React.FC<FavoriteMovieItemProps> = ({
  movie,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onRemove
}) => {
  return (
    <li className="favorites-section__item">
      <div
        className="favorites-section__card-wrapper"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <MovieCard movie={movie} />
        {isHovered && (
          <button
            className="favorites-section__remove-btn"
            onClick={onRemove}
            aria-label={`Удалить ${movie.title} из избранного`}
          >
            <CloseIcon className="favorites-section__remove-icon" />
          </button>
        )}
      </div>
    </li>
  );
};