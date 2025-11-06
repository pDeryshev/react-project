import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Logo from "../assets/images/logo-black.png";
import { SuccessMessage } from "./auth/SuccessMessage";
import { AuthForm } from "./auth/AuthForm";
import { ToggleAuthMode } from "./auth/ToggleAuthMode";
import { ModalHeader } from "./auth/ModalHeader";
import type { AuthFormData, AuthModalProps } from "../types";

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isRegistrationSuccess, setIsRegistrationSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, register } = useAuth();

  const handleSubmit = async (data: AuthFormData) => {
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await login(data.email, data.password);
        onSuccess();
        onClose();
      } else {
        // Проверка совпадения паролей
        if (data.password !== data.confirmPassword) {
          setError("Пароли не совпадают");
          setLoading(false);
          return;
        }
        
        await register(data.name, data.surname, data.email, data.password);
        setIsRegistrationSuccess(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    setIsRegistrationSuccess(false);
    setIsLogin(true);
    setError("");
  };

  const handleContinueToLogin = () => {
    setIsRegistrationSuccess(false);
    setIsLogin(true);
    setError("");
  };

  const handleToggleMode = () => {
    setIsLogin(!isLogin);
    setError("");
  };

  if (!isOpen) return null;

  if (isRegistrationSuccess) {
    return (
      <SuccessMessage 
        onClose={handleClose}
        onContinue={handleContinueToLogin}
        logo={Logo}
      />
    );
  }

  return (
    <div className="modal-auth">
      <div className="modal-auth__wrapper">
        <ModalHeader
          onClose={onClose}
        />
        <AuthForm
          isLogin={isLogin}
          loading={loading}
          error={error}
          onSubmit={handleSubmit}
          logo={Logo}
          onClose={handleClose}
        />
        <ToggleAuthMode
          isLogin={isLogin}
          onToggle={handleToggleMode}
        />
      </div>
    </div>
  );
};

export default AuthModal;