import React, { useEffect, useRef, useState } from "react";
import CloseIcon from "../assets/images/icon/CloseIcon";
import { GetClipLoader } from "./Loader";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  trailerYouTubeId: string;
  movieTitle: string;
}

const TrailerModal: React.FC<TrailerModalProps> = ({
  isOpen,
  onClose,
  trailerYouTubeId,
}) => {
  const playerRef = useRef<any>(null);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const playerId = `youtube-player-${Date.now()}`;

  useEffect(() => {
    if (!isOpen || !trailerYouTubeId) return;

    const loadYouTubeAPI = () => {
      if (window.YT && window.YT.Player) {
        initializePlayer();
      } else {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = initializePlayer;
      }
    };

    const initializePlayer = () => {
      try {
        playerRef.current = new window.YT.Player(playerId, {
          videoId: trailerYouTubeId,
          playerVars: {
            autoplay: 1,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
            fs: 1,
          },
          events: {
            onReady: () => {
              setIsPlayerReady(true);
            },
            onError: (event: any) => {
              console.error("YouTube Player error:", event.data);
            }
          }
        });
      } catch (error) {
        console.error("Failed to initialize YouTube player:", error);
      }
    };

    loadYouTubeAPI();

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (error) {
          console.log("Error destroying player");
        }
      }
    };
  }, [isOpen, trailerYouTubeId, playerId]);

  if (!isOpen) return null;

  return (
    <div
      className="trailer-modal">
      <div className="trailer-modal__content">
        <button
          className="trailer-modal__close"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        {trailerYouTubeId ? (
          <div className="trailer-modal__wrapper">
            <div className="trailer-modal__player"
              id={playerId}
            />
            {!isPlayerReady && (
              <div className="trailer-modal__loading">
                <GetClipLoader />
              </div>
            )}
          </div>
        ) : (
          <div className="trailer-modal__trailer-not-available">
            <p className="trailer-modal__trailer-not-available-text">
              Трейлер для этого фильма недоступен
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrailerModal; 