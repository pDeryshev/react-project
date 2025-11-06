import React from "react";
import HeartIcon from "../../assets/images/icon/HeartIcon";
import HeartActiveIcon from "../../assets/images/icon/HeartActiveIcon";

interface MovieActionsProps {
  hasTrailer: boolean;
  isFavorite: boolean;
  onShowTrailer: () => void;
  onToggleFavorite: () => void;
}

export const MovieActions: React.FC<MovieActionsProps> = ({
  hasTrailer,
  isFavorite,
  onShowTrailer,
  onToggleFavorite
}) => {
  return (
    <div className="movie-details__buttons">
      <button
        className="btn btn--large movie-details__btn movie-details__btn--trailer"
        disabled={!hasTrailer}
        onClick={onShowTrailer}
      >
        {hasTrailer ? "Трейлер" : "Трейлер недоступен"}
      </button>
      <button
        className={`btn movie-details__btn-icon ${isFavorite ? "movie-details__btn-icon--active" : ""}`}
        aria-label="Добавить в избранное"
        onClick={onToggleFavorite}
      >
        {isFavorite ? (
          <HeartActiveIcon className="btn__heart btn__heart--active" />
        ) : (
          <HeartIcon className="btn__heart" />
        )}
      </button>
    </div>
  );
};