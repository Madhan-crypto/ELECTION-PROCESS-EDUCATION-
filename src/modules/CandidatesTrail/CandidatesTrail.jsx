import React, { useState, useEffect } from 'react';
import { Map, Users, Megaphone, Clock, Award } from 'lucide-react';
import './CandidatesTrail.css';

const regions = [
  { id: 'north', name: 'North District', population: 150000, seats: 3, cost: 10000, support: 20 },
  { id: 'south', name: 'South Ward', population: 80000, seats: 2, cost: 5000, support: 15 },
  { id: 'east', name: 'East Constituency', population: 200000, seats: 4, cost: 15000, support: 30 },
  { id: 'west', name: 'West Zone', population: 120000, seats: 2, cost: 8000, support: 10 },
];

export default function CandidatesTrail({ onBack }) {
  const [budget, setBudget] = useState(50000);
  const [timeRemaining, setTimeRemaining] = useState(72); // hours
  const [isSilencePeriod, setIsSilencePeriod] = useState(false);
  const [gameData, setGameData] = useState(regions);
  const [logs, setLogs] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (timeRemaining <= 48 && timeRemaining > 0) {
      if (!isSilencePeriod) {
        setIsSilencePeriod(true);
        addLog("Silence Period Began: No public campaigning allowed!", 'warning');
      }
    } else if (timeRemaining <= 0 && !gameOver) {
      calculateResults();
    }
  }, [timeRemaining]);

  const addLog = (message, type = 'info') => {
    setLogs(prev => [{ id: Date.now(), message, type }, ...prev].slice(0, 5));
  };

  const handleCampaign = (regionId) => {
    if (isSilencePeriod) {
      addLog("Violation! You campaigned during the Silence Period. Penalty applied.", 'danger');
      setBudget(b => Math.max(0, b - 10000));
      // In reality, this could lead to disqualification, but for game balance we use a heavy fine
      return;
    }

    const regionIndex = gameData.findIndex(r => r.id === regionId);
    const region = gameData[regionIndex];

    if (budget >= region.cost) {
      setBudget(b => b - region.cost);
      
      const newGameData = [...gameData];
      // Increase support by 10-20%
      const supportGain = Math.floor(Math.random() * 11) + 10;
      newGameData[regionIndex] = {
        ...region,
        support: Math.min(100, region.support + supportGain)
      };
      setGameData(newGameData);
      
      addLog(`Campaigned in ${region.name}. Support increased!`, 'success');
      advanceTime(12); // Campaigning takes time
    } else {
      addLog("Not enough budget to campaign here.", 'danger');
    }
  };

  const advanceTime = (hours) => {
    setTimeRemaining(t => Math.max(0, t - hours));
  };

  const calculateResults = () => {
    setGameOver(true);
    let totalSeatsWon = 0;
    let totalSeatsAvailable = gameData.reduce((acc, curr) => acc + curr.seats, 0);

    const detailedResults = gameData.map(region => {
      // Simple Proportional Representation simulation
      const seatsWon = Math.round((region.support / 100) * region.seats);
      totalSeatsWon += seatsWon;
      return { ...region, seatsWon };
    });

    setResults({
      totalSeatsWon,
      totalSeatsAvailable,
      detailedResults,
      wonElection: totalSeatsWon > (totalSeatsAvailable / 2)
    });
  };

  return (
    <div className="trail-container animate-fade-in">
      <header className="module-header">
        <button onClick={onBack} className="btn-secondary">Back to Dashboard</button>
        <h2>The Candidate's Trail</h2>
      </header>

      {!gameOver ? (
        <div className="campaign-dashboard">
          <div className="hud glass-panel">
            <div className="hud-item">
              <Clock className={`hud-icon ${isSilencePeriod ? 'text-danger' : 'text-accent'}`} />
              <div>
                <span className="hud-label">Time to Polls</span>
                <span className={`hud-value ${isSilencePeriod ? 'text-danger pulse' : ''}`}>{timeRemaining}h</span>
              </div>
            </div>
            <div className="hud-item">
              <Award className="hud-icon text-success" />
              <div>
                <span className="hud-label">Campaign Budget</span>
                <span className="hud-value">${budget.toLocaleString()}</span>
              </div>
            </div>
            {isSilencePeriod && (
              <div className="silence-warning">
                <Megaphone className="text-danger" />
                <span>SILENCE PERIOD ACTIVE</span>
              </div>
            )}
          </div>

          <div className="map-grid">
            {gameData.map(region => (
              <div key={region.id} className="region-card glass-panel">
                <h3>{region.name}</h3>
                <div className="region-stats">
                  <div className="stat">
                    <Users size={16} /> {region.population.toLocaleString()}
                  </div>
                  <div className="stat">
                    <Award size={16} /> {region.seats} Seats
                  </div>
                </div>
                
                <div className="support-meter">
                  <div className="support-label">
                    <span>Voter Support</span>
                    <span>{region.support}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: `${region.support}%`, backgroundColor: 'var(--accent-primary)' }} 
                    />
                  </div>
                </div>

                <button 
                  className={`btn-primary w-full ${isSilencePeriod ? 'btn-danger' : ''}`}
                  onClick={() => handleCampaign(region.id)}
                  disabled={budget < region.cost}
                >
                  Campaign (-${region.cost.toLocaleString()})
                </button>
              </div>
            ))}
          </div>

          <div className="event-log glass-panel">
            <h3>Campaign Trail Logs</h3>
            <div className="logs-container">
              {logs.map(log => (
                <div key={log.id} className={`log-entry text-${log.type}`}>
                  {log.message}
                </div>
              ))}
              {logs.length === 0 && <div className="text-secondary">No events yet. Start campaigning!</div>}
            </div>
          </div>
        </div>
      ) : (
        <div className="results-screen glass-panel animate-fade-in">
          <h2>Election Results</h2>
          <div className={`result-banner ${results.wonElection ? 'bg-success-dim text-success' : 'bg-danger-dim text-danger'}`}>
            {results.wonElection ? 'Victory! You secured a majority.' : 'Defeat! Not enough seats to form a government.'}
          </div>
          
          <div className="seats-tally">
            <span className="tally-number">{results.totalSeatsWon}</span>
            <span className="tally-divider">/</span>
            <span className="tally-total">{results.totalSeatsAvailable}</span>
            <span className="tally-label">Seats Won</span>
          </div>

          <div className="detailed-results">
            {results.detailedResults.map(res => (
              <div key={res.id} className="result-row">
                <span>{res.name}</span>
                <span>{res.seatsWon} / {res.seats} Seats</span>
              </div>
            ))}
          </div>
          
          <button onClick={onBack} className="btn-primary mt-4">
            Return to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
