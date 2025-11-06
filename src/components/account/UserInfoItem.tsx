import React from "react";

interface UserInfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export const UserInfoItem: React.FC<UserInfoItemProps> = ({
  icon,
  label,
  value
}) => {
  return (
    <div className="settings-section__inner">
      {icon}
      <div className="settings-section__name">
        <span className="settings-section__text">{label}</span>
        <span className="settings-section__text-name">{value}</span>
      </div>
    </div>
  );
};