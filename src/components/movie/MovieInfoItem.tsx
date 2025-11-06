interface MovieInfoItemProps {
  label: string;
  value: string | null;
  format?: (value: any) => string;
}

const MovieInfoItem: React.FC<MovieInfoItemProps> = ({ label, value, format }) => {
  const displayValue = value
    ? (format ? format(value) : String(value))
    : "Нет информации";

  return (
    <li className="about-movie__item">
      <span className="about-movie__text about-movie__text--label">{label}</span>
      <span className="about-movie__dotted"></span>
      <span className="about-movie__text about-movie__text--value">{displayValue}</span>
    </li>
  );
};

export default MovieInfoItem