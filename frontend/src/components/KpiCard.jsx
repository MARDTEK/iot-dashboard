import React from 'react';

export default function KpiCard({ title, value, icon }) {
  return (
    <div className="kpi-card">
      <div className="icon">{icon}</div>
      <div className="details">
        <span className="title">{title}</span>
        <span className="value">{value}</span>
      </div>
    </div>
  );
}