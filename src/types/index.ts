export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  language: string;
  releaseYear: number;
  releaseDate: string;
  genres: string[];
  plot: string;
  runtime: number;
  budget: string | null;
  revenue: string | null;
  homepage: string;
  status: string;
  posterUrl: string;
  backdropUrl: string | null;
  trailerUrl: string;
  trailerYouTubeId: string;
  tmdbRating: number;
  searchL: string;
  keywords: string[];
  countriesOfOrigin: string[];
  languages: string[];
  cast: string[];
  director: string;
  production: string | null;
  awardsSummary: string | null;
}

export interface MovieInfo {
  rating: string;
  mainGenre: string;
  runtime: string;
  budget: string;
  revenue: string;
}

export interface User {
  password: number;
  name: string;
  surname: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  surname: string;
  email: string;
  password: string;
}

export interface FavoriteMovie {
  movieId: number;
  addedAt: string;
}

export interface Icon {
  className?: string;
  style?: string;
}

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export interface AuthFormData {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface AuthFormProps {
  isLogin: boolean;
  loading: boolean;
  error: string;
  onSubmit: (data: AuthFormData) => void;
  onClose: () => void;
  logo: string;
}