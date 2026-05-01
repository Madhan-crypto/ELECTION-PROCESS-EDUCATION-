import React, { useState } from 'react';
import { 
  MapPin, 
  ShieldCheck, 
  Smartphone, 
  BarChart3,
  ChevronRight,
  Award
} from 'lucide-react';
import './Dashboard.css';

const modules = [
  {
    id: 'voter-hero',
    title: 'First-Time Voter Hero',
    description: 'Embark on a map-based journey to cast your first vote. Collect requirement tokens to advance!',
    icon: <MapPin className="module-icon text-accent" />,
    color: 'var(--accent-primary)',
    progress: 0
  },
  {
    id: 'commissioner',
    title: 'The Election Commissioner',
    description: 'Manage a polling station, handle budgets, and make tough calls on disputed votes.',
    icon: <ShieldCheck className="module-icon text-success" />,
    color: 'var(--success)',
    progress: 0
  },
  {
    id: 'debunk',
    title: 'Debunk the Myth',
    description: 'Swipe through a social feed to spot fake news and maintain your Credibility Meter.',
    icon: <Smartphone className="module-icon text-warning" />,
    color: 'var(--warning)',
    progress: 0
  },
  {
    id: 'trail',
    title: "The Candidate's Trail",
    description: 'Strategize as a campaign manager. Learn constituencies and proportional representation.',
    icon: <BarChart3 className="module-icon text-danger" />,
    color: 'var(--danger)',
    progress: 0
  }
];

export default function Dashboard({ onSelectModule }) {
  return (
    <div className="dashboard-container animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1 className="text-gradient">Electorate</h1>
          <p className="subtitle">Master the democratic process through play.</p>
        </div>
        <div className="global-stats glass-panel">
          <div className="stat-item">
            <Award className="stat-icon" />
            <div>
              <span className="stat-value">0/4</span>
              <span className="stat-label">Modules Completed</span>
            </div>
          </div>
        </div>
      </header>

      <div className="modules-grid">
        {modules.map((mod, index) => (
          <button 
            key={mod.id} 
            className="module-card glass-panel"
            onClick={() => onSelectModule(mod.id)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="module-card-header">
              <div className="icon-wrapper" style={{ backgroundColor: `${mod.color}20`, color: mod.color }}>
                {mod.icon}
              </div>
              <ChevronRight className="chevron-icon" />
            </div>
            <h3>{mod.title}</h3>
            <p>{mod.description}</p>
            
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ 
                  width: `${mod.progress}%`,
                  backgroundColor: mod.color
                }} 
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
