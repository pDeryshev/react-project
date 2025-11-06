import { Link } from "react-router-dom";
import UserIcon from "../../assets/images/icon/UserIcon";
import type { User } from "../../types";

interface UserProfileProps {
  isAuthenticated: boolean;
  user: User | null;
  onLoginClick: () => void;
  isActiveLink: (path: string) => boolean;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  isAuthenticated,
  user,
  onLoginClick,
  isActiveLink
}) => {
  if (isAuthenticated) {
    return (
      <div className="header__account-link-wrapper">
        <Link 
          className={`header__account-link ${isActiveLink("/account") ? "header__account-link--active" : ""}`} 
          to="/account"
        >
          {user?.surname}
        </Link>
        <Link className="header__account-link--mobile" to="/account">
          <UserIcon />
        </Link>
      </div>
    );
  }

  return (
    <>
      <button className="btn header__btn" onClick={onLoginClick}>Войти</button>
      <button className="btn header__btn--mobile" onClick={onLoginClick}>
        <UserIcon />
      </button>
    </>
  );
};