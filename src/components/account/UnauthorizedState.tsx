import React from "react";

export const UnauthorizedState: React.FC = () => {
  return (
    <div className="account">
      <div className="container">
        <div className="account__unauthorized">
          <p>Пожалуйста, войдите в систему для доступа к аккаунту</p>
        </div>
      </div>
    </div>
  );
};