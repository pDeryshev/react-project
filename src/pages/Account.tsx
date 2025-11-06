import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { AccountHeader } from "../components/account/AccountHeader";
import { FavoritesSection } from "../components/account/FavoritesSection";
import { SettingsSection } from "../components/account/SettingsSection";
import { UnauthorizedState } from "../components/account/UnauthorizedState";

const Account: React.FC = () => {
  const { user, logout } = useAuth();
  const { favorites, isLoading, removeFromFavorites } = useFavorites();
  const [activeTab, setActiveTab] = useState<"favorites" | "settings">("favorites");

  if (!user) {
    return <UnauthorizedState />;
  }

  const handleLogout = () => {
    logout();
  };

  const handleRemoveFromFavorites = (movieId: number) => {
    removeFromFavorites(movieId);
  };

  const handleTabChange = (tab: "favorites" | "settings") => {
    setActiveTab(tab);
  };

  return (
    <div className="account">
      <div className="container">
        <AccountHeader
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
        <div className="account__content">
          {activeTab === "favorites" ? (
            <FavoritesSection
              favorites={favorites}
              isLoading={isLoading}
              onRemoveFromFavorites={handleRemoveFromFavorites}
            />
          ) : (
            <SettingsSection
              user={user}
              onLogout={handleLogout}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;