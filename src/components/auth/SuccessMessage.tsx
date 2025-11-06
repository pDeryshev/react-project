import React from "react";
import CloseIcon from "../../assets/images/icon/CloseIcon";

interface SuccessMessageProps {
  onClose: () => void;
  onContinue: () => void;
  logo: string;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  onClose,
  onContinue,
  logo
}) => {
  return (
    <div className="modal-auth">
      <div className="modal-auth__wrapper">
        <button className="modal-auth__btn-close" onClick={onClose}>
          <CloseIcon className="modal-auth__close-icon" />
        </button>
        <img
          className="modal-auth__logo"
          src={logo}
          alt="Логотип маруси"
          width="132"
          height="30"
        />
        <div className="modal-auth__succses">
          <h2 className="modal-auth__succses-title">Регистрация завершена</h2>
          <p className="modal-auth__succses-text">
            Используйте вашу электронную почту для входа
          </p>
        </div>
        <button
          className="btn btn--large modal-auth__btn-submit"
          onClick={onContinue}>
          Войти
        </button>
      </div>
    </div>
  );
};