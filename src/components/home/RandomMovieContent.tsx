import React from "react";
import type { Movie } from "../../types";
import { formatRuntime } from "../../helpers/formatters";
import { getRatingColor } from "../../helpers/ratingColor";
import { translateGenre } from "../../helpers/genreTranslator";
import StarIcon from "../../assets/images/icon/StarIcon";
import { RandomMovieButtons } from "./RandomMovieButtons";

interface RandomMovieContentProps {
  movie: Movie;
  onShowTrailer: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  onRefetchRandom: () => void;
}

export const RandomMovieContent: React.FC<RandomMovieContentProps> = ({
  movie,
  onShowTrailer,
  onToggleFavorite,
  isFavorite,
  onRefetchRandom
}) => {
  return (
    <div className="random-movie__wrapper">
      <div className="random-movie__description">
        <div className="random-movie__description-inner">
          <div className="random-movie__description-top">
            <span className={getRatingColor(movie.tmdbRating, "random-movie__rating")}>
              <StarIcon />
              {movie.tmdbRating.toFixed(1)}
            </span>
            <span className="random-movie__inner-desq">{movie.releaseYear}</span>
            <span className="random-movie__inner-desq">
              {translateGenre(movie.genres?.[0]) || "Жанр не указан"}
            </span>
            <span className="random-movie__inner-desq">{formatRuntime(movie.runtime)}</span>
          </div>
          <h2 className="random-movie__title">{movie.title}</h2>
          <p className="random-movie__plot">{movie.plot}</p>
        </div>
        <RandomMovieButtons
          movie={movie}
          onShowTrailer={onShowTrailer}
          onToggleFavorite={onToggleFavorite}
          isFavorite={isFavorite}
          onRefetchRandom={onRefetchRandom}
        />
      </div>
      <div className="random-movie__poster">
        <img
          className="random-movie__poster"
          src={movie.posterUrl}
          alt={movie.title}
        />
      </div>
    </div>
  );
};