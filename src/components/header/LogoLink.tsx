import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/images/logo.png";

const LogoLink: React.FC = () => {
  return (
    <Link className="header__logo-link" to="/">
      <img
        className="header__logo"
        src={Logo}
        alt="Логотип маруси"
        width="143"
        height="32"
      />
    </Link>
  );
};

export default LogoLink;