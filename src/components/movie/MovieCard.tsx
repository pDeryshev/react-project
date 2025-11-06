import React from "react";
import type { Movie } from "../../types";
import { Link } from "react-router-dom";

interface MovieCardProps {
  movie: Movie;
  rank?: number;
  onMouseEnter?: any;
  onMouseLeave?: any;
  className?: string;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, rank, className = "" }) => {
  return (
    <div className={`top-movies__item ${className}`}>
      <Link to={`/movie/${movie.id}`}>
        <div className="top-movie-card">

          <img className="top-movie-card__poster"
            src={movie.posterUrl}
            alt={movie.title}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/placeholder.jpg";
            }}
          />
        </div>
        {/* Бейдж с рангом */}
        {rank && (
          <span className="top-movies__position">
            {rank}
          </span>
        )}
      </Link>
    </div>
  );
};

export default MovieCard;