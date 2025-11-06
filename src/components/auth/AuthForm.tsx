import React from "react";
import { useForm } from "react-hook-form";
import { FormInput } from "./FormInput";
import MailIcon from "../../assets/images/icon/MailIcon";
import PasswordIcon from "../../assets/images/icon/PasswordIcon";
import UserIcon from "../../assets/images/icon/UserIcon";
import type { AuthFormData, AuthFormProps } from "../../types";



export const AuthForm: React.FC<AuthFormProps> = ({
  isLogin,
  loading,
  onSubmit,
  logo
}) => {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormData>({
    mode: "onSubmit"
  });

  const handleFormSubmit = (data: AuthFormData) => {
    onSubmit(data);
  };

  return (
    <form className="modal-auth__form" onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <img
        className="modal-auth__logo"
        src={logo}
        alt="Логотип маруси"
        width="132"
        height="30"
      />
      <div className="modal-auth__input-wrapper">
        <FormInput
          type="email"
          name="email"
          placeholder="Электронная почта"
          register={register}
          required={true}
          icon={<MailIcon />}
          inputId="input-email"
          error={errors.email}
        />
        {!isLogin && (
          <>
            <FormInput
              type="text"
              name="name"
              placeholder="Имя"
              register={register}
              required={true}
              icon={<UserIcon />}
              inputId="input-name"
              error={errors.name}
            />
            <FormInput
              type="text"
              name="surname"
              placeholder="Фамилия"
              register={register}
              required={true}
              icon={<UserIcon />}
              inputId="input-surname"
              error={errors.surname}
            />
          </>
        )}
        <FormInput
          type="password"
          name="password"
          placeholder="Пароль"
          register={register}
          required={true}
          icon={<PasswordIcon />}
          inputId="input-password"
          error={errors.password}
        />
        {!isLogin && (
          <FormInput
            type="password"
            name="confirmPassword"
            placeholder="Подтвердите пароль"
            register={register}
            required={true}
            icon={<PasswordIcon />}
            inputId="input-password-repeat"
            error={errors.confirmPassword}
          />
        )}
      </div>
      <button
        className="btn btn--large modal-auth__btn-submit"
        type="submit"
        disabled={loading}>
        {loading ? "Загрузка..." : (isLogin ? "Войти" : "Создать аккаунт")}
      </button>
    </form>
  );
};