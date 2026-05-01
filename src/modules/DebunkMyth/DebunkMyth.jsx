import React, { useState, useEffect } from 'react';
import { Smartphone, Check, X, ShieldAlert } from 'lucide-react';
import './DebunkMyth.css';

const feedItems = [
  {
    id: 1,
    source: '@ElectionUpdates247',
    content: 'BREAKING: You can now cast your vote online using the new government portal! Just enter your Aadhar number. #DigitalIndia #Elections',
    isFact: false,
    explanation: 'Online voting is not currently implemented for general public elections in India due to security and verification concerns.'
  },
  {
    id: 2,
    source: 'Civic Duty NGO',
    content: 'Reminder: The Election Commission has mandated a "Silence Period" 48 hours before the polling begins. No public campaigning is allowed during this time.',
    isFact: true,
    explanation: 'Section 126 of the Representation of the People Act, 1951, prohibits campaigning 48 hours prior to the conclusion of the polls.'
  },
  {
    id: 3,
    source: 'Local News Daily',
    content: 'If you are not in your home state, you can just walk into any polling booth and ask for a "Proxy Ballot" to vote for your home constituency.',
    isFact: false,
    explanation: 'Proxy voting is only available to specific categories of voters like Service Personnel. Regular citizens must vote in their registered constituency.'
  }
];

export default function DebunkMyth({ onBack }) {
  const [items, setItems] = useState(feedItems);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [credibility, setCredibility] = useState(100);
  const [feedback, setFeedback] = useState(null);

  const currentItem = items[currentIndex];

  const handleSwipe = (userSaysFact) => {
    const isCorrect = userSaysFact === currentItem.isFact;

    setFeedback({
      correct: isCorrect,
      explanation: currentItem.explanation
    });

    if (isCorrect) {
      setCredibility(c => Math.min(100, c + 10));
    } else {
      setCredibility(c => Math.max(0, c - 30));
    }
  };

  const nextCard = () => {
    setFeedback(null);
    if (currentIndex < items.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setCurrentIndex(0); // Loop for demo
    }
  };

  return (
    <div className="debunk-container animate-fade-in">
      <header className="module-header">
        <button onClick={onBack} className="btn-secondary">Back to Dashboard</button>
        <h2>Debunk the Myth</h2>
        
        <div className="credibility-meter glass-panel">
          <ShieldAlert className="meter-icon" />
          <div className="meter-bar-container">
            <div className="meter-label">Credibility Meter</div>
            <div className="meter-bar-bg">
              <div 
                className="meter-bar-fill" 
                style={{ 
                  width: `${credibility}%`,
                  backgroundColor: credibility > 50 ? 'var(--success)' : credibility > 20 ? 'var(--warning)' : 'var(--danger)'
                }} 
              />
            </div>
          </div>
          <span className="meter-value">{credibility}%</span>
        </div>
      </header>

      <div className="phone-simulator glass-panel">
        <div className="phone-header">
          <Smartphone className="text-secondary" />
          <span>Social Feed</span>
        </div>

        <div className="feed-area">
          {!feedback && currentItem && (
            <div className="social-card animate-fade-in">
              <div className="post-header">
                <div className="avatar"></div>
                <span className="source-name">{currentItem.source}</span>
              </div>
              <p className="post-content">{currentItem.content}</p>
              
              <div className="swipe-actions">
                <button 
                  className="swipe-btn swipe-left"
                  onClick={() => handleSwipe(false)}
                >
                  <X className="action-icon" />
                  <span>Myth</span>
                </button>
                <button 
                  className="swipe-btn swipe-right"
                  onClick={() => handleSwipe(true)}
                >
                  <Check className="action-icon" />
                  <span>Fact</span>
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <div className={`feedback-overlay animate-fade-in ${feedback.correct ? 'bg-success-dim' : 'bg-danger-dim'}`}>
              <h3>{feedback.correct ? 'Spot On!' : 'Fell for it!'}</h3>
              <p>{feedback.explanation}</p>
              <button onClick={nextCard} className="btn-primary mt-4 w-full">
                Continue Scrolling
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
