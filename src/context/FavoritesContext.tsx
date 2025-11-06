import React, { createContext, useState, useContext, useEffect, useCallback } from "react";
import type { Movie } from "../types";
import { apiService } from "../services/api";
import { useAuth } from "./AuthContext";

interface FavoritesContextType {
  favorites: Movie[];
  addToFavorites: (movie: Movie) => Promise<void>;
  removeFromFavorites: (movieId: number) => Promise<void>;
  isFavorite: (movieId: number) => boolean;
  isLoading: boolean;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const loadFavorites = useCallback(async () => {
    if (!isAuthenticated) {
      setFavorites([]);
      return;
    }
    setIsLoading(true);
    try {
      const favoritesData = await apiService.getFavorites();
      setFavorites(favoritesData || []);
    } catch (error) {
      console.error("Error loading favorites:", error);
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  const refreshFavorites = useCallback(async () => {
    await loadFavorites();
  }, [loadFavorites]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const addToFavorites = async (movie: Movie) => {
    if (!isAuthenticated) {
      throw new Error("Пользователь не авторизован");
    }
    try {
      await apiService.addToFavorites(movie.id);
      setFavorites(prev => [...prev, movie]);
    } catch (error) {
      console.error("Error adding to favorites:", error);
      await refreshFavorites();
      throw error;
    }
  };

  const removeFromFavorites = async (movieId: number) => {
    if (!isAuthenticated) {
      throw new Error("Пользователь не авторизован");
    }
    try {
      await apiService.removeFromFavorites(movieId);
      setFavorites(prev => prev.filter(movie => movie.id !== movieId));
    } catch (error) {
      console.error("Error removing from favorites:", error);
      await refreshFavorites();
      throw error;
    }
  };

  const isFavorite = (movieId: number) => {
    return favorites.some(movie => movie.id === movieId);
  };

  const value: FavoritesContextType = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    isLoading,
    refreshFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};