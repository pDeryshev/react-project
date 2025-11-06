import React from "react";
import SearchIcon from "../../assets/images/icon/SearchIcon";
import type { Movie } from "../../types";
import { SearchResults } from "./SearchResult";

interface DesktopSearchProps {
  searchQuery: string;
  onInputChange: (value: string) => void;
  onInputFocus: () => void;
  searchResults: Movie[];
  isLoading: boolean;
  error: string | null;
  onMovieClick: () => void;
  onMobileSearchClick: () => void;
  windowWidth: number;
  searchRef: React.RefObject<HTMLDivElement | null>;
  showDropdown: boolean;
}

const DesktopSearch: React.FC<DesktopSearchProps> = ({
  searchQuery,
  onInputChange,
  onInputFocus,
  searchResults,
  isLoading,
  error,
  onMovieClick,
  onMobileSearchClick,
  windowWidth,
  searchRef,
  showDropdown
}) => {
  return (
    <div className="header__search" ref={searchRef}>
      <div className="custom-input header__input">
        <input
          className="custom-input__field header__input-field"
          type="text"
          placeholder="Поиск"
          value={searchQuery}
          onChange={(e) => onInputChange(e.target.value)}
          onFocus={onInputFocus}
        />
        <SearchIcon className="custom-input__icon header__input-icon" />
        {/* Кнопка мобильного поиска (видна только на мобильных) */}
        {windowWidth <= 1023 && (
          <button
            className="header__input-field--mobile"
            onClick={onMobileSearchClick}
            type="button"
          >
            <SearchIcon />
          </button>
        )}
        {/* Dropdown с результатами поиска для десктопа */}
        {showDropdown && (
          <div className="search-result">
            <SearchResults
              results={searchResults}
              isLoading={isLoading}
              error={error}
              searchQuery={searchQuery}
              onMovieClick={onMovieClick}
              variant="desktop"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DesktopSearch;