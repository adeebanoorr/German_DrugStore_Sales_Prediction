import React from 'react';

const COLORS = [
  'var(--primary)',
  'var(--accent)',
  'var(--success)',
  'var(--accent2)',
];

const KPIcard = ({ title, value, icon, change, changeType = 'neutral', index = 0 }) => {
  const color = COLORS[index % COLORS.length];
  return (
    <div className="kpi-card animate-in" style={{ '--kpi-color': color }}>
      {icon && <div className="kpi-icon">{icon}</div>}
      <div className="kpi-label">{title}</div>
      <div className="kpi-value">{value}</div>
      {change && (
        <span className={`kpi-change ${changeType}`}>
          {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '—'} {change}
        </span>
      )}
    </div>
  );
};

export default KPIcard;
