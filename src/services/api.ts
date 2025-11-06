import type { Movie, User } from "../types";

class ApiService {
  private baseUrl = "https://cinemaguide.skillbox.cc";

  private async fetchWithAuth(url: string, options: RequestInit = {}): Promise<any> {
    const config = {
      ...options,
      credentials: "include" as RequestCredentials,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    };

    const response = await fetch(`${this.baseUrl}${url}`, config);

    if (!response.ok && response.status !== 401) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    if (response.status === 401) {
      return null
    }

    return response.json();
  }

  // Movies
  async getMovies(page: number = 1, count: number = 10): Promise<{ docs: Movie[]; total: number }> {
    return this.fetchWithAuth(`/movie?page=${page}&count=${count}`);
  }

  async getMovie(id: number): Promise<Movie> {
    return this.fetchWithAuth(`/movie/${id}`);
  }

  async getTopMovies(): Promise<Movie[]> {
    return this.fetchWithAuth("/movie/top10")
  }

  async getRandomMovie(): Promise<Movie> {
    return this.fetchWithAuth("/movie/random");
  }

  async searchMovies(title: string): Promise<{ docs: Movie[]; total: number }> {
    return this.fetchWithAuth(`/movie?title=${encodeURIComponent(title)}`, {
      credentials: "include"
    });
  }

  async getMoviesByGenre(genre: string, page: number = 1, limit: number = 15): Promise<any> {
    return this.fetchWithAuth(`/movie?genre=${encodeURIComponent(genre)}&page=${page}&limit=${limit}`);
  }

  // Genres
  async getGenres(): Promise<string[]> {
    return this.fetchWithAuth("/movie/genres");
  }

  // Auth
  async login(email: string, password: string): Promise<User> {
    return this.fetchWithAuth("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async register(name: string, surname: string, email: string, password: string): Promise<User> {
    return await this.fetchWithAuth("/user", {
      method: "POST",
      body: JSON.stringify({ name, surname, email, password }),
    });
  }

  async logout(): Promise<void> {
    await await this.fetchWithAuth("/auth/logout", {
      method: "GET"
    });
  }

  async getCurrentUser() {
    return this.fetchWithAuth("/profile");
  }

  // Favorites
  async getFavorites(): Promise<Movie[]> {
    return this.fetchWithAuth("/favorites", {
      credentials: "include",
    });
  }

  async addToFavorites(movieId: number): Promise<void> {
    await this.fetchWithAuth("/favorites", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ id: movieId.toString() }),
    });
  }

  async removeFromFavorites(movieId: number): Promise<void> {
    await this.fetchWithAuth(`/favorites/${movieId}`, {
      method: "DELETE",
      credentials: "include",
    });
  }
}

export const apiService = new ApiService();