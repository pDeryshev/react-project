import { useState, useEffect } from "react";
import { type Movie } from "../types";
import { apiService } from "../services/api";

export const useMovie = (id: number) => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const movieData = await apiService.getMovie(id);
        setMovie(movieData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch movie");
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);
  return { movie, loading, error };
};

export const useTopMovies = () => {
  const [topMovies, setTopMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTopMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const movies = await apiService.getTopMovies(); 
      setTopMovies(movies);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch top movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopMovies();
  }, []);

  return { topMovies, loading, error };
};

export const useRandomMovie = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRandomMovie = async () => {
    setLoading(true);
    setError(null);
    try {
      const randomMovie = await apiService.getRandomMovie();
      setMovie(randomMovie);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch random movie");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomMovie();
  }, []);

  return { movie, loading, error, refetch: fetchRandomMovie };
};

export const useGenres = () => {
  const [genres, setGenres] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchGenres = async () => {
    setLoading(true);
    setError(null);
    try {
      const genresList = await apiService.getGenres();
      setGenres(genresList);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch genres");
    } finally {
      setLoading(false);
    }
  };

  return { genres, loading, error };
};

export const useMoviesByGenre = (genre: string) => {
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [displayedMovies, setDisplayedMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentLimit, setCurrentLimit] = useState(5);
  const [hasMore, setHasMore] = useState(true);
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 0);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
 
  const getInitialLimit = () => {
    return windowWidth <= 767 ? 5 : windowWidth <= 1023 ? 9 : 15;
  };

  const getLoadMoreCount = () => {
    return windowWidth <= 767 ? 5 : windowWidth <= 1023 ? 6: 10; 
  };

  useEffect(() => {
    const fetchAllMovies = async () => {
      if (!genre) return;

      setLoading(true);
      setError(null);
      const initialLimit = getInitialLimit();
      setCurrentLimit(initialLimit);

      try {
        const response = await apiService.getMoviesByGenre(genre);
        const allMoviesData = Array.isArray(response) ? response : response.docs || [];
        setAllMovies(allMoviesData);
        setDisplayedMovies(allMoviesData.slice(0, initialLimit));
        setHasMore(allMoviesData.length > initialLimit);

      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };

    fetchAllMovies();
  }, [genre]);

  useEffect(() => {
    if (allMovies.length > 0) {
      const newLimit = getInitialLimit();
      setCurrentLimit(newLimit);
      setDisplayedMovies(allMovies.slice(0, newLimit));
      setHasMore(newLimit < allMovies.length);
    }
  }, [windowWidth, allMovies]);

  const loadMore = () => {
    if (!hasMore || loading) return;

    const loadMoreCount = getLoadMoreCount();
    const newLimit = currentLimit + loadMoreCount;
    setDisplayedMovies(allMovies.slice(0, newLimit));
    setCurrentLimit(newLimit);
    setHasMore(newLimit < allMovies.length);
  };

  return {
    movies: displayedMovies,
    loading,
    error,
    hasMore,
    loadMore
  };
};