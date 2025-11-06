import React from "react";
import type { Movie } from "../../types";
import { TopMoviesList } from "./TopMovieList";
import { LoadingState } from "../movie/LoadingState";

interface TopMoviesSectionProps {
  topMovies: Movie[];
  loading: boolean;
  error: string | null;
}

export const TopMoviesSection: React.FC<TopMoviesSectionProps> = ({
  topMovies,
  loading,
  error
}) => {
  return (
    <section className="top-movies">
      <div className="container">
        <h2 className="top-movies__title">Топ 10 фильмов</h2>
        {loading && (
          <LoadingState className="top-movies"/>
        )}
        {error && (
          <div className="top-movies__loading">
            Не удалось загрузить список фильмов
          </div>
        )}
        {!loading && !error && (
          <TopMoviesList movies={topMovies} />
        )}
      </div>
    </section>
  );
};