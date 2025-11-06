import actionImage from "../assets/images/genres/genres-action.jpg";
import adventureImage from "../assets/images/genres/genres-adventure.jpg";
import animationImage from "../assets/images/genres/genres-animation.jpg";
import comedyImage from "../assets/images/genres/genres-comedy.jpg";
import crimeImage from "../assets/images/genres/genres-crime.jpg";
import documentaryImage from "../assets/images/genres/genres-documentary.jpg";
import dramaImage from "../assets/images/genres/genres-drama.jpg";
import familyImage from "../assets/images/genres/genres-family.jpg";
import fantasyImage from "../assets/images/genres/genres-fantasy.jpg";
import historyImage from "../assets/images/genres/genres-history.jpg";
import horrorImage from "../assets/images/genres/genres-horror.jpg";
import musicImage from "../assets/images/genres/genres-music.jpg";
import mysteryImage from "../assets/images/genres/genres-mystery.jpg";
import romanceImage from "../assets/images/genres/genres-romance.jpg";
import scifiImage from "../assets/images/genres/genres-scifi.jpg";
import standUpImage from "../assets/images/genres/genres-stand-up.jpg";
import thrillerImage from "../assets/images/genres/genres-thriller.jpg";
import tvMovieImage from "../assets/images/genres/genres-tv-movie.jpg";
import warImage from "../assets/images/genres/genres-war.jpg";
import westernImage from "../assets/images/genres/genres-western.jpg";

export const genreImages: Record<string, string> = {
  "action": actionImage,
  "adventure": adventureImage,
  "animation": animationImage,
  "comedy": comedyImage,
  "crime": crimeImage,
  "documentary": documentaryImage,
  "drama": dramaImage,
  "family": familyImage,
  "fantasy": fantasyImage,
  "history": historyImage,
  "horror": horrorImage,
  "music": musicImage,
  "mystery": mysteryImage,
  "romance": romanceImage,
  "scifi": scifiImage,
  "stand-up": standUpImage,
  "thriller": thrillerImage,
  "tv-movie": tvMovieImage,
  "war": warImage,
  "western": westernImage
};

export const getGenreImage = (genre: string): string => {
  return genreImages[genre];
};