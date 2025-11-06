import React from "react";
import type { Movie, MovieInfo } from "../../types";
import { getRatingColor } from "../../helpers/ratingColor";
import { translateGenre } from "../../helpers/genreTranslator";
import StarIcon from "../../assets/images/icon/StarIcon";
import { MovieActions } from "./MovieAction";

interface MovieHeaderProps {
  movie: Movie;
  movieInfo: MovieInfo;
  isFavorite: boolean;
  onShowTrailer: () => void;
  onToggleFavorite: () => void;
}

export const MovieHeader: React.FC<MovieHeaderProps> = ({
  movie,
  movieInfo,
  isFavorite,
  onShowTrailer,
  onToggleFavorite
}) => {
  return (
    <section className="movie-details">
      <h1 className="visually-hidden">Детальная информация о фильме {movie.title}</h1>
      <div className="container">
        <div className="movie-details__wrapper">
          <div className="movie-details__description">
            <div className="movie-details__description-inner">
              <div className="movie-details__description-top">
                <span className={getRatingColor(movie.tmdbRating, "movie-details__rating")}>
                  <StarIcon />
                  {movieInfo.rating}
                </span>
                <span className="movie-details__inner-desc">{movie.releaseYear}</span>
                <span className="movie-details__inner-desc">{translateGenre(movieInfo.mainGenre)}</span>
                <span className="movie-details__inner-desc">{movieInfo.runtime}</span>
              </div>
              <h2 className="movie-details__title">{movie.title}</h2>
              <p className="movie-details__plot">{movie.plot}</p>
            </div>
            <MovieActions
              hasTrailer={!!movie.trailerUrl}
              isFavorite={isFavorite}
              onShowTrailer={onShowTrailer}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
          <div className="movie-details__poster">
            <img
              className="movie-details__poster-img"
              src={movie.posterUrl}
              alt={`Постер фильма "${movie.title}"`}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};