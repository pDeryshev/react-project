import React, { useState } from "react";
import { useRandomMovie, useTopMovies } from "../hooks/useMovies";
import { useMovieActions } from "../hooks/useMovieActions";
import AuthModal from "../components/AuthModal";
import TrailerModal from "../components/TrailerModal";
import { RandomMovieSection } from "../components/home/RandomMovieSection";
import { TopMoviesSection } from "../components/home/TopMovieSection";

const Home: React.FC = () => {
  const { movie: randomMovie, refetch: refetchRandom } = useRandomMovie();
  const { topMovies, loading: topLoading, error: topError } = useTopMovies();
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  
  const {
    toggleFavorite,
    isFavorite,
    showLoginModal,
    setShowLoginModal
  } = useMovieActions(randomMovie);

  const handleShowTrailer = () => {
    if (randomMovie?.trailerUrl) {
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
    if (randomMovie) {
      toggleFavorite();
    }
  };

  return (
    <>
      <RandomMovieSection
        randomMovie={randomMovie}
        onShowTrailer={handleShowTrailer}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        onRefetchRandom={refetchRandom}
      />     
      <TopMoviesSection
        topMovies={topMovies}
        loading={topLoading}
        error={topError}
      />     
      <AuthModal
        isOpen={showLoginModal}
        onClose={handleCloseLoginModal}
        onSuccess={handleLoginSuccess}
      />     
      <TrailerModal
        isOpen={showTrailerModal}
        onClose={handleCloseTrailerModal}
        movieTitle={randomMovie?.title || ""}
        trailerYouTubeId={randomMovie?.trailerYouTubeId || ""}
      />
    </>
  );
};

export default Home;