import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMoviesByGenre } from "../hooks/useMovies";
import MovieCard from "../components/movie/MovieCard";
import { translateGenre } from "../helpers/genreTranslator";
import BackArrowIcon from "../assets/images/icon/BackArrowIcon";
import { LoadingState } from "../components/movie/LoadingState";

const GenreMovies: React.FC = () => {
  const { genre } = useParams<{ genre: string }>();
  const { movies, loading, hasMore, loadMore } = useMoviesByGenre(genre || "");
  const genreName = translateGenre(genre || "");
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1)
  }

  if (loading && movies.length === 0) return (
    <div className="container">
      <LoadingState className="genre-page"/>
    </div>
  );

  return (
    <div className="genre-page">
      <div className="container">
        <button
          className="btn genre-page__back-btn"
          onClick={handleBackClick}
          aria-label="Вернуться назад"
        >
          <BackArrowIcon className="genre-page__icon" />
          <h1 className="genre-page__name">
            {genreName}
          </h1>
        </button>
        <ul className="genre-page__list">
          {movies?.map(movie => (
            <li className="genre-page__item" key={movie.id}>
              <MovieCard className="genre-page__card" movie={movie} />
            </li>
          ))}
        </ul>

        {hasMore && (
          <button className="btn btn--large genre-page__load-more" onClick={loadMore} disabled={loading}>
            {loading ? "Загрузка..." : "Показать еще"}
          </button>
        )}
      </div>
    </div>
  );
};

export default GenreMovies;