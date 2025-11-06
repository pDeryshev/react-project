import React from "react";
import { useGenres } from "../hooks/useMovies";
import GenreCard from "../components/GenreCard";
import { LoadingState } from "../components/movie/LoadingState";

const Genres: React.FC = () => {
  const { genres, loading } = useGenres();

  if (loading) return (
    <div className="container">
      <LoadingState className="genres"/>
    </div>
  )
  return (
    <section className="genres">
      <div className="container">
        <h1 className="genres__title">Жанры фильмов</h1>
        <ul className="genres__list">
          {genres.map(genre => (
            <GenreCard key={genre} genre={genre} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Genres;