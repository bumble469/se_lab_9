function SummaryCard({ title, value, icon, iconSrc, variant }) {
  return (
    <div className={`summary-card ${variant || ""}`}>
      {iconSrc ? (
        <img className="card-icon-img" src={iconSrc} alt="" />
      ) : (
        <span className="card-icon">{icon}</span>
      )}
      <div>
        <p className="card-title">{title}</p>
        <h2 className="card-value">{value}</h2>
      </div>
    </div>
  );
}

export default SummaryCard;
