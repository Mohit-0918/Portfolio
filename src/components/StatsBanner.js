import React from "react";

const stats = [
  { value: "2+ years", label: "Professional experience" },
  { value: "SAP QM", label: "Functional and technical" },
  { value: "AI agents", label: "Custom domain workflows" },
  { value: "Angular + Node.js", label: "Application development" },
];

export default function StatsBanner() {
  return (
    <div className="stats-banner">
      {stats.map((stat, index) => (
        <div className="stat-item" key={index}>
          <h2 className="stat-value">{stat.value}</h2>
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
