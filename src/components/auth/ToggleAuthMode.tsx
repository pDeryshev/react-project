import React from "react";

interface ToggleAuthModeProps {
  isLogin: boolean;
  onToggle: () => void;
}

export const ToggleAuthMode: React.FC<ToggleAuthModeProps> = ({ isLogin, onToggle }) => {
  return (
    <button className="modal-auth__btn-replace" onClick={onToggle}>
      {isLogin ? "Регистрация" : "У меня есть пароль"}
    </button>
  );
};