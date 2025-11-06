import { useState, useEffect } from "react";
import type { Movie } from "../types";
import { apiService } from "../services/api";

export const useDropdownSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Эффект для поиска фильмов
  useEffect(() => {
    const searchMovies = async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        setShowDropdown(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const results = await apiService.searchMovies(searchQuery);
        const limitedResults = Array.isArray(results) ? results.slice(0, 5) : [];
        setSearchResults(limitedResults);
        setShowDropdown(true);
      } catch (err) {
        console.error("Search error:", err);
        setError("Ошибка при поиске фильмов");
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(searchMovies, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleInputChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleInputFocus = () => {
    if (searchResults.length > 0 && searchQuery.trim()) {
      setShowDropdown(true);
    }
  };

  const resetSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowDropdown(false);
    setError(null);
  };

  const closeDropdown = () => {
    setShowDropdown(false);
  };

  return {
    // Состояние
    searchQuery,
    searchResults,
    isLoading,
    showDropdown,
    error,

    // Функции
    handleInputChange,
    handleInputFocus,
    resetSearch,
    closeDropdown,
    setShowDropdown
  };
};