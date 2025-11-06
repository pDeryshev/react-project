import React from "react";
import { GetBeatLoader } from "../Loader";

interface LoadingStateProps {
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ className = "" }) => (
  <div className={className}>
    <div className={`${className}__loading`}>
      <span>Загрузка</span>
      <GetBeatLoader />
    </div>
  </div>
);