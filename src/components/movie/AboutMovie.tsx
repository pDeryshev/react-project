import React from "react";
import type { Movie, MovieInfo } from "../../types";
import MovieInfoItem from "./MovieInfoItem";
import { formatLanguage } from "../../helpers/movieFormatters";

interface AboutMovieProps {
  movie: Movie;
  movieInfo: MovieInfo;
}

export const AboutMovie: React.FC<AboutMovieProps> = ({ movie, movieInfo }) => {
  const aboutMovieItems = [
    { label: "Язык оригинала", value: formatLanguage(movie.language) },
    { label: "Бюджет", value: movieInfo.budget },
    { label: "Выручка", value: movieInfo.revenue },
    { label: "Режиссёр", value: movie.director },
    { label: "Продакшен", value: movie.production },
    { label: "Награды", value: movie.awardsSummary },
  ];

  return (
    <section className="about-movie">
      <div className="container">
        <h2 className="about-movie__title">О фильме</h2>
        <ul className="about-movie__list">
          {aboutMovieItems.map((item, index) => (
            <MovieInfoItem
              key={index}
              label={item.label}
              value={item.value}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};