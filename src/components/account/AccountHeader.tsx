import React from "react";
import FaworiteIcon from "../../assets/images/icon/FavoriteIcon";
import UserIcon from "../../assets/images/icon/UserIcon";

interface AccountHeaderProps {
  activeTab: "favorites" | "settings";
  onTabChange: (tab: "favorites" | "settings") => void;
}

export const AccountHeader: React.FC<AccountHeaderProps> = ({
  activeTab,
  onTabChange
}) => {
  return (
    <div className="account__header">
      <h1 className="account__title">Мой аккаунт</h1>
      <div className="account__buttons">
        <button
          className={`account__btn ${activeTab === "favorites" ? "account__btn--active" : ""}`}
          onClick={() => onTabChange("favorites")}
        >
          <FaworiteIcon className="account__faworite-icon"/>
          <span className="account__btn-name">Избранные фильмы</span>
          <span className="account__btn-name--mobile">Избранное</span>
        </button>
        <button
          className={`account__btn ${activeTab === "settings" ? "account__btn--active" : ""}`}
          onClick={() => onTabChange("settings")}
        >
          <UserIcon className="account__user-icon"/>
          <span className="account__btn-name">Настройка аккаунта</span>
          <span className="account__btn-name--mobile">Настройки</span>
        </button>
      </div>
    </div>
  );
};