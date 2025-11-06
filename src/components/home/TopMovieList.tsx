import React from "react";
import type { Movie } from "../../types";
import MovieCard from "../movie/MovieCard";

interface TopMoviesListProps {
  movies: Movie[];
}

export const TopMoviesList: React.FC<TopMoviesListProps> = ({ movies }) => {
  if (!movies.length) {
    return <div>Фильмы не найдены</div>;
  }

  return (
    <ul className="top-movies__list">
      {movies.map((movie, index) => (
        <li key={movie.id} className="top-movies__list-item">
          <MovieCard movie={movie} rank={index + 1} />
        </li>
      ))}
    </ul>
  );
};