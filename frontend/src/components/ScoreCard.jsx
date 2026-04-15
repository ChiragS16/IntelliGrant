import React from 'react';

export function ScoreCard({ title, score, maxScore = 100, icon: Icon }) {
  const percentage = (score / maxScore) * 100;
  
  return (
    <div className="score-card">
      <div className="score-card-header">
        {Icon && <Icon className="score-icon" size={20} />}
        <span>{title}</span>
      </div>
      <div className="score-value">
        {score}
        <span className="score-label">/ {maxScore}</span>
      </div>
      <div className="score-bar-bg">
        <div 
          className="score-bar-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
