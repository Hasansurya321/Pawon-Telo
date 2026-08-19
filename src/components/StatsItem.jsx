export default function StatsItem({ icon: Icon, value, label }) {
  return (
    <div className="stats-item">
      {Icon && <Icon size={24} className="stats-item__icon" strokeWidth={1.5} />}
      <div className="stats-item__info">
        <span className="stats-item__value">{value}</span>
        <span className="stats-item__label">{label}</span>
      </div>
    </div>
  );
}
