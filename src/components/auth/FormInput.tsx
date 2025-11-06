import React from "react";
import type { UseFormRegister, FieldError } from "react-hook-form";

interface FormInputProps {
  type: string;
  name: string;
  placeholder: string;
  register: UseFormRegister<any>;
  required?: boolean;
  icon: React.ReactNode;
  inputId: string;
  error?: FieldError;
}

export const FormInput: React.FC<FormInputProps> = ({
  type,
  name,
  placeholder,
  register,
  required = false,
  icon,
  inputId,
  error
}) => {

  const isInvalid = !!error;

  return (
    <div className={`custom-input modal-auth__input ${isInvalid ? "custom-input--error" : ""}`}>
      <input
        className="custom-input__field modal-auth__input-field"
        id={inputId}
        type={type}
        placeholder={placeholder}
        {...register(name, { required })}
      />
      <label htmlFor={inputId} className="custom-input__label modal-auth__label">
        {icon}
      </label>
    </div>
  );
};