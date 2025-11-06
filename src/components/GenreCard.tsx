import React from "react";
import { Link } from "react-router-dom";
import { translateGenre } from "../helpers/genreTranslator";
import { getGenreImage } from "../helpers/genreImages";

interface GenreCardProps {
  genre: string;
}

const GenreCard: React.FC<GenreCardProps> = ({ genre }) => {
  const genreName = translateGenre(genre);

  return (
    <li className="genres__item">
      <div className="genre-card">
        <Link
          className="genre-card__link"
          to={`/genre/${genre}`}
          aria-label={`Перейти к фильмам в жанре ${genreName}`}
        >

          <img
            className="genre-card__image"
            src={getGenreImage(genre)}
            alt={`Постер жанра ${genreName}`}
            width={290}
            height={220}
            loading="lazy"
          />
          <span className="genre-card__name">
            {genreName}
          </span>
        </Link>
      </div>
    </li>
  );
};

export default GenreCard;