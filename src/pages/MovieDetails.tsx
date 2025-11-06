import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useMovie } from "../hooks/useMovies";
import { useMovieActions } from "../hooks/useMovieActions";
import { formatRuntime } from "../helpers/formatters";
import { formatCurrency, getMainGenre, formatRating } from "../helpers/movieFormatters";
import AuthModal from "../components/AuthModal";
import TrailerModal from "../components/TrailerModal";
import { MovieHeader } from "../components/movie/MovieHeader";
import { AboutMovie } from "../components/movie/AboutMovie";
import { LoadingState } from "../components/movie/LoadingState";
import { ErrorState } from "../components/movie/ErrorState";
import { NotFoundState } from "../components/movie/NotFoundState";
import type { MovieInfo } from "../types";

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const movieId = id ? parseInt(id, 10) : 0;
  const { movie, loading, error } = useMovie(movieId);
  const [showTrailerModal, setShowTrailerModal] = useState(false);

  const {
    toggleFavorite,
    isFavorite,
    showLoginModal,
    setShowLoginModal
  } = useMovieActions(movie);

  const movieInfo = useMemo((): MovieInfo | null => {
    if (!movie) return null;

    return {
      rating: formatRating(movie.tmdbRating),
      mainGenre: getMainGenre(movie.genres),
      runtime: formatRuntime(movie.runtime),
      budget: formatCurrency(movie.budget),
      revenue: formatCurrency(movie.revenue),
    };
  }, [movie]);

  const handleShowTrailer = () => {
    if (movie?.trailerUrl) {
      setShowTrailerModal(true);
    }
  };

  const handleCloseTrailerModal = () => {
    setShowTrailerModal(false);
  };

  const handleCloseLoginModal = () => {
    setShowLoginModal(false);
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    if (movie) {
      toggleFavorite();
    }
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={`Ошибка: ${error}`} />;
  if (!movie || !movieInfo) return <NotFoundState />;

  return (
    <>
      <MovieHeader
        movie={movie}
        movieInfo={movieInfo}
        isFavorite={isFavorite}
        onShowTrailer={handleShowTrailer}
        onToggleFavorite={toggleFavorite}
      />     
      <AboutMovie
        movie={movie}
        movieInfo={movieInfo}
      />     
      <AuthModal
        isOpen={showLoginModal}
        onClose={handleCloseLoginModal}
        onSuccess={handleLoginSuccess}
      />      
      <TrailerModal
        isOpen={showTrailerModal}
        onClose={handleCloseTrailerModal}
        movieTitle={movie.title}
        trailerYouTubeId={movie.trailerYouTubeId || ""}
      />
    </>
  );
};

export default MovieDetails;