import React, { useState } from 'react';
import { DollarSign, Inbox, AlertTriangle, Users } from 'lucide-react';
import './Commissioner.css';

const scenarios = [
  {
    id: 1,
    title: 'Missing Ink Mark',
    description: 'A voter arrives to cast their vote, but they already have an indelible ink mark on their left forefinger.',
    options: [
      { text: 'Allow them to vote, it might be an error.', correct: false, reason: 'Ink marks indicate a vote has already been cast. Allowing them violates the "one person, one vote" rule.' },
      { text: 'Deny them the right to vote.', correct: true, reason: 'Correct. The ink is the primary defense against double voting.' },
      { text: 'Give them a provisional ballot.', correct: false, reason: 'In this specific scenario, clear evidence of prior voting usually warrants outright denial.' }
    ]
  },
  {
    id: 2,
    title: 'EVM Malfunction',
    description: 'The Electronic Voting Machine (EVM) in booth 3 is not registering votes properly.',
    options: [
      { text: 'Switch to paper ballots immediately.', correct: false, reason: 'There is a specific protocol. You must replace the EVM with a reserve machine.' },
      { text: 'Pause voting and replace the EVM from reserve.', correct: true, reason: 'Correct. A reserve EVM should always be available. Voting is paused until the new machine is set up and verified.' },
      { text: 'Try to fix it yourself.', correct: false, reason: 'EVMs are sealed. Tampering with them is illegal and invalidates the machine.' }
    ]
  }
];

export default function Commissioner({ onBack }) {
  const [budget, setBudget] = useState(50000);
  const [votersProcessed, setVotersProcessed] = useState(0);
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const currentScenario = scenarios[activeScenarioIndex];

  const handleDecision = (option) => {
    setFeedback({
      correct: option.correct,
      reason: option.reason
    });

    if (option.correct) {
      setVotersProcessed(v => v + 50); // Reward for correct action
    } else {
      setBudget(b => Math.max(0, b - 5000)); // Penalty for wrong action
    }
  };

  const handleNext = () => {
    setFeedback(null);
    if (activeScenarioIndex < scenarios.length - 1) {
      setActiveScenarioIndex(i => i + 1);
    } else {
      // Game over or restart logic
      setActiveScenarioIndex(0);
    }
  };

  return (
    <div className="commissioner-container animate-fade-in">
      <header className="module-header">
        <button onClick={onBack} className="btn-secondary">Back to Dashboard</button>
        <h2>The Election Commissioner</h2>
      </header>

      <div className="dashboard-metrics grid-metrics">
        <div className="metric-card glass-panel">
          <DollarSign className="metric-icon text-success" />
          <div className="metric-info">
            <span className="metric-label">Budget Remaining</span>
            <span className="metric-value">${budget.toLocaleString()}</span>
          </div>
        </div>
        <div className="metric-card glass-panel">
          <Users className="metric-icon text-accent" />
          <div className="metric-info">
            <span className="metric-label">Voters Processed</span>
            <span className="metric-value">{votersProcessed}</span>
          </div>
        </div>
        <div className="metric-card glass-panel">
          <Inbox className="metric-icon text-warning" />
          <div className="metric-info">
            <span className="metric-label">Active EVMs</span>
            <span className="metric-value">4 / 5</span>
          </div>
        </div>
      </div>

      <div className="scenario-board">
        {currentScenario && !feedback && (
          <div className="scenario-card glass-panel animate-fade-in">
            <div className="scenario-header">
              <AlertTriangle className="text-warning" />
              <h3>Incoming Issue: {currentScenario.title}</h3>
            </div>
            <p className="scenario-desc">{currentScenario.description}</p>
            
            <div className="options-grid">
              {currentScenario.options.map((opt, i) => (
                <button 
                  key={i} 
                  className="decision-btn"
                  onClick={() => handleDecision(opt)}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {feedback && (
          <div className={`feedback-card glass-panel animate-fade-in ${feedback.correct ? 'feedback-success' : 'feedback-error'}`}>
            <h3>{feedback.correct ? 'Good Decision!' : 'Poor Judgement!'}</h3>
            <p>{feedback.reason}</p>
            <button onClick={handleNext} className="btn-primary mt-4">
              Next Scenario
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
