import React from "react";

interface ErrorStateProps {
  message: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message }) => (
  <div className="container">
    <div className="movie-details__error">{message}</div>
  </div>
);