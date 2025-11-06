import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import { useAuth } from "../context/AuthContext";
import type { Movie } from "../types";

export const useMovieActions = (movie: Movie | null) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { addToFavorites, removeFromFavorites, isFavorite, refreshFavorites } = useFavorites();
  const { isAuthenticated } = useAuth();

  const handleAddToFavorites = async () => {
    if (!movie) return;

    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }

    try {
      await addToFavorites(movie);
      await refreshFavorites();
    } catch (error) {
      console.error("Failed to add to favorites:", error);
    }
  };

  const handleRemoveFromFavorites = async () => {
    if (!movie) return;

    try {
      await removeFromFavorites(movie.id);
      await refreshFavorites();
    } catch (error) {
      console.error("Failed to remove from favorites:", error);
    }
  };

  const toggleFavorite = async () => {
    if (!movie) return;

    if (isFavorite(movie.id)) {
      await handleRemoveFromFavorites();
    } else {
      await handleAddToFavorites();
    }
  };

  return {
    handleAddToFavorites,
    handleRemoveFromFavorites,
    toggleFavorite,
    isFavorite: movie ? isFavorite(movie.id) : false,
    showLoginModal,
    setShowLoginModal,
  };
};