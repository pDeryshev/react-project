import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useDropdownSearch } from "../hooks/useDropdownSearch";
import AuthModal from "./AuthModal";
import DesktopSearch from "./header/DesktopSearch";
import { MobileSearch } from "./header/MobileSearch";
import { UserProfile } from "./header/UserProfile";
import Navigation from "./header/Navigation";
import LogoLink from "./header/LogoLink";

const Header: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 0);
  const location = useLocation();

  const search = useDropdownSearch();
  const searchRef = useRef<HTMLDivElement>(null);
  const resizeTimeoutRef = useRef<number | null>(null);

  // Эффекты
  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWindowWidth(newWidth);

      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      resizeTimeoutRef.current = window.setTimeout(() => {
        if (newWidth >= 1024 && isMobileSearchOpen) {
          setIsMobileSearchOpen(false);
          search.closeDropdown();
        }
      }, 100);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [isMobileSearchOpen, search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        search.closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [search.closeDropdown]);

  // Обработчики
  const isActiveLink = (path: string) => {
    return location.pathname === path;
  }

  const handleLoginClick = () => {
    setIsAuthModalOpen(true);
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleAuthSuccess = () => {
    setIsAuthModalOpen(false);
  };

  const handleMovieClick = () => {
    search.resetSearch();
    setIsMobileSearchOpen(false);
  };

  const handleSearchInputChange = (value: string) => {
    search.handleInputChange(value);
  };

  const handleSearchInputFocus = () => {
    search.handleInputFocus();
  };

  const handleMobileSearchButtonClick = () => {
    if (windowWidth <= 1023) {
      setIsMobileSearchOpen(true);
    }
  };

  const handleCloseMobileSearch = () => {
    setIsMobileSearchOpen(false);
    search.handleInputChange("");
    search.closeDropdown();
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <LogoLink />
            <MobileSearch
              isOpen={isMobileSearchOpen && windowWidth <= 1023}
              searchQuery={search.searchQuery}
              onClose={handleCloseMobileSearch}
              onInputChange={handleSearchInputChange}
              onInputFocus={handleSearchInputFocus}
              searchResults={search.searchResults}
              isLoading={search.isLoading}
              error={search.error}
              onMovieClick={handleMovieClick}
              showDropdown={search.showDropdown}
            />
            <div className="header__inner">
              <Navigation location={location} isActiveLink={isActiveLink} />
              <DesktopSearch
                searchQuery={search.searchQuery}
                onInputChange={handleSearchInputChange}
                onInputFocus={handleSearchInputFocus}
                searchResults={search.searchResults}
                isLoading={search.isLoading}
                error={search.error}
                onMovieClick={handleMovieClick}
                onMobileSearchClick={handleMobileSearchButtonClick}
                windowWidth={windowWidth}
                searchRef={searchRef}
                showDropdown={search.showDropdown}
              />
            </div>
            <UserProfile
              isAuthenticated={isAuthenticated}
              user={user}
              onLoginClick={handleLoginClick}
              isActiveLink={isActiveLink}
            />
          </div>
        </div>
      </header>
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleCloseAuthModal}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
};
export default Header