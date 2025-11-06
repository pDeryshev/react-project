import React from "react";
import type { User } from "../../types";
import MailIcon from "../../assets/images/icon/MailIcon";
import { UserInfoItem } from "./UserInfoItem";

interface SettingsSectionProps {
  user: User;
  onLogout: () => void;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  user,
  onLogout
}) => {
  const getInitials = () => {
    if (user.name && user.surname) {
      return `${user.name[0]}${user.surname[0]}`.toUpperCase();
    }
    return user.email[0].toUpperCase();
  };

  return (
    <div className="settings-section">
      <div className="settings-section__wrapper">
        <UserInfoItem
          icon={<div className="settings-section__icon-wrapper">{getInitials()}</div>}
          label="Имя Фамилия"
          value={`${user.name} ${user.surname}`}
        />
        <UserInfoItem
          icon={
            <div className="settings-section__icon-wrapper">
              <MailIcon className="settings-section__icon" />
            </div>
          }
          label="Электронная почта"
          value={user.email}
        />
      </div>
      <button className="btn btn--large settings-section__btn" onClick={onLogout}>
        Выйти из аккаунта
      </button>
    </div>
  );
};