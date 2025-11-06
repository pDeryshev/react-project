import React from "react";
import { Link } from "react-router-dom";
import GenresIconMobile from "../../assets/images/icon/GenresIconMobile";

interface NavigationProps {
  location: any;
  isActiveLink: (path: string) => boolean;
}

const Navigation: React.FC<NavigationProps> = ({ isActiveLink }) => {
  return (
    <nav className="main-nav">
      <Link
        className={`main-nav__link ${isActiveLink("/") ? "main-nav__link--active" : ""}`}
        to="/"
      >
        Главная
      </Link>
      <Link
        className={`main-nav__link ${isActiveLink("/genres") ? "main-nav__link--active" : ""}`}
        to="/genres"
      >
        Жанры
      </Link>
      <Link className="main-nav__link--mobile" to="/genres">
        <GenresIconMobile className="main-nav__link--mobile-icon" />
      </Link>
    </nav>
  );
};

export default Navigation;