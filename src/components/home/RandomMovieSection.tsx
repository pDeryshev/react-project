import React from "react";
import type { Movie } from "../../types";
import { RandomMovieContent } from "./RandomMovieContent";

interface RandomMovieSectionProps {
  randomMovie: Movie | null;
  onShowTrailer: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  onRefetchRandom: () => void;
}

export const RandomMovieSection: React.FC<RandomMovieSectionProps> = ({
  randomMovie,
  onShowTrailer,
  onToggleFavorite,
  isFavorite,
  onRefetchRandom
}) => {
  if (!randomMovie) return null;

  return (
    <section className="random-movie">
      <h1 className="visually-hidden">Маруся - фильмотека</h1>
      <div className="container">
        <RandomMovieContent
          movie={randomMovie}
          onShowTrailer={onShowTrailer}
          onToggleFavorite={onToggleFavorite}
          isFavorite={isFavorite}
          onRefetchRandom={onRefetchRandom}
        />
      </div>
    </section>
  );
};