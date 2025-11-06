import { Link } from "react-router-dom";
import type { Movie } from "../../types";
import { getRatingColor } from "../../helpers/ratingColor";
import StarIcon from "../../assets/images/icon/StarIcon";
import { formatRuntime } from "../../helpers/formatters";

interface SearchResultItemProps {
  movie: Movie;
  variant: "desktop" | "mobile";
  onClick: () => void;
}

export const SearchResultItem: React.FC<SearchResultItemProps> = ({ movie, variant, onClick }) => {
  const baseClass = variant === "mobile" ? "mobile-search" : "search-result";

  return (
    <li className={`${baseClass}__item`}>
      <Link
        className={`${baseClass}__link`}
        to={`/movie/${movie.id}`}
        onClick={onClick}
      >
        <img
          className={`${baseClass}__poster`}
          src={movie.posterUrl}
          alt={movie.title}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder.jpg";
          }}
        />
        <div className={`${baseClass}__inner`}>
          <div className={`${baseClass}__description`}>
            <span className={getRatingColor(movie.tmdbRating, `${baseClass}__rating`)}>
              <StarIcon />
              {movie.tmdbRating.toFixed(1)}
            </span>
            <span className={`${baseClass}__year`}>{movie.releaseYear}</span>
            <span className={`${baseClass}__genre`}>
              {movie.genres?.[0] || "Жанр не указан"}
            </span>
            <span className={`${baseClass}__runtime`}>
              {formatRuntime(movie.runtime)}
            </span>
          </div>
          <h3 className={`${baseClass}__title`}>{movie.title}</h3>
        </div>
      </Link>
    </li>
  );
};