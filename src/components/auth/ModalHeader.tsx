import React from "react";
import CloseIcon from "../../assets/images/icon/CloseIcon";

interface ModalHeaderProps {
  onClose: () => void;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({ onClose }) => {
  return (
    <>
      <button className="modal-auth__btn-close" onClick={onClose}>
        <CloseIcon className="modal-auth__close-icon" />
      </button>
    </>
  );
};