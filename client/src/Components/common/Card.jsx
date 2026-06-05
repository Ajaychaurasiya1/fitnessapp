import "./Card.css";

const Card = ({ title, value, subtitle, accent }) => {
  return (
    <div className="stat-card" style={accent ? { borderTopColor: accent } : {}}>
      <p className="stat-card__label">{title}</p>
      <p className="stat-card__value">{value}</p>
      {subtitle && <p className="stat-card__subtitle">{subtitle}</p>}
    </div>
  );
};

export default Card;
