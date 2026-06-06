import { Link } from 'react-router-dom';
import './StatCard.css';

const StatCard = ({ label, value, icon, color = 'primary', to }) => {
  const card = (
    <div className={`stat-card stat-card--${color} ${to ? 'stat-card--clickable' : ''}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-body">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
      {to && <div className="stat-arrow">→</div>}
    </div>
  );

  return to ? <Link to={to} style={{ textDecoration: 'none' }}>{card}</Link> : card;
};

export default StatCard;
