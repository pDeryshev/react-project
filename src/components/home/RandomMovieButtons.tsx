import React from "react";
import { Link } from "react-router-dom";
import type { Movie } from "../../types";
import HeartIcon from "../../assets/images/icon/HeartIcon";
import HeartActiveIcon from "../../assets/images/icon/HeartActiveIcon";
import RemoveIcon from "../../assets/images/icon/RemoveIcon";

interface RandomMovieButtonsProps {
  movie: Movie;
  onShowTrailer: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  onRefetchRandom: () => void;
}

export const RandomMovieButtons: React.FC<RandomMovieButtonsProps> = ({
  movie,
  onShowTrailer,
  onToggleFavorite,
  isFavorite,
  onRefetchRandom
}) => {
  return (
    <div className="random-movie__buttons">
      <button
        className="btn btn--large random-movie__btn random-movie__btn--trailer"
        onClick={onShowTrailer}
        disabled={!movie.trailerUrl}
      >
        Трейлер
      </button>
      <div className="random-movie__buttons-inner">
        <Link to={`/movie/${movie.id}`}>
          <button className="btn btn--large random-movie__btn">
            О фильме
          </button>
        </Link>
        <button
          className="btn random-movie__btn-icon"
          aria-label="Добавить в избранное"
          onClick={onToggleFavorite}
        >
          {isFavorite ? (
            <HeartActiveIcon className="btn__heart btn__heart--active" />
          ) : (
            <HeartIcon className="btn__heart" />
          )}
        </button>
        <button
          className="btn random-movie__btn-icon"
          aria-label="Поменять фильм"
          onClick={onRefetchRandom}
        >
          <RemoveIcon />
        </button>
      </div>
    </div>
  );
};