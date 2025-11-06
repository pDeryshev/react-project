import { useRef, useEffect } from "react";
import CloseIcon from "../../assets/images/icon/CloseIcon";
import SearchIcon from "../../assets/images/icon/SearchIcon";
import type { Movie } from "../../types";
import { SearchResults } from "./SearchResult";

interface MobileSearchProps {
  isOpen: boolean;
  searchQuery: string;
  onClose: () => void;
  onInputChange: (value: string) => void;
  onInputFocus: () => void;
  searchResults: Movie[];
  isLoading: boolean;
  error: string | null;
  onMovieClick: () => void;
  showDropdown: boolean;
}

export const MobileSearch: React.FC<MobileSearchProps> = ({
  isOpen,
  searchQuery,
  onClose,
  onInputChange,
  onInputFocus,
  searchResults,
  isLoading,
  error,
  onMovieClick,
  showDropdown
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="mobile-search">
      <div className="mobile-search__wrapper">
        <div className="mobile-search__header">
          <button className="mobile-search__back" onClick={onClose}>
            <CloseIcon />
          </button>
          <form className="mobile-search__form" onSubmit={(e) => e.preventDefault()}>
            <div className="custom-input mobile-search__input">
              <input
                ref={inputRef}
                className="custom-input__field mobile-search__field"
                type="text"
                placeholder="Поиск"
                value={searchQuery}
                onChange={(e) => onInputChange(e.target.value)}
                onFocus={onInputFocus}
              />
              <SearchIcon className="mobile-search__icon" />
            </div>
          </form>
        </div>
        {/* Результаты поиска для мобильной версии */}
        {showDropdown && (
          <div className="mobile-search__results">
            <SearchResults
              results={searchResults}
              isLoading={isLoading}
              error={error}
              searchQuery={searchQuery}
              onMovieClick={onMovieClick}
              variant="mobile"
            />
          </div>
        )}
      </div>
    </div>
  );
};