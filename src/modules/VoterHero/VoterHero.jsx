import React, { useState } from 'react';
import { MapPin, Lock, Unlock, CheckCircle, RefreshCcw } from 'lucide-react';
import './VoterHero.css';

const journeyNodes = [
  {
    id: 1,
    title: 'Registration',
    description: 'Provide your ID and proof of address to get registered.',
    requirements: ['ID Card', 'Proof of Address'],
    status: 'unlocked', // unlocked, completed, locked
  },
  {
    id: 2,
    title: 'Research Candidates',
    description: 'Read the manifestos and understand who stands for what.',
    requirements: ['Voter ID'],
    status: 'locked',
  },
  {
    id: 3,
    title: 'Find Polling Station',
    description: 'Locate where you need to go on election day.',
    requirements: ['Location Access'],
    status: 'locked',
  },
  {
    id: 4,
    title: 'Cast the Vote',
    description: 'Head to the booth and make your mark!',
    requirements: ['Voter Slip'],
    status: 'locked',
  }
];

export default function VoterHero({ onBack }) {
  const [nodes, setNodes] = useState(journeyNodes);
  const [inventory, setInventory] = useState([]);
  const [activeNode, setActiveNode] = useState(1);
  const [showTimeTurner, setShowTimeTurner] = useState(false);

  const handleNodeClick = (node) => {
    if (node.status === 'locked') return;
    setActiveNode(node.id);
  };

  const attemptComplete = (node) => {
    // Check if user has requirements (Simulated game logic)
    const hasAllReqs = node.requirements.every(req => inventory.includes(req));
    
    if (hasAllReqs || node.id === 1) { // Node 1 is free for demo
      const updatedNodes = nodes.map(n => {
        if (n.id === node.id) return { ...n, status: 'completed' };
        if (n.id === node.id + 1) return { ...n, status: 'unlocked' };
        return n;
      });
      setNodes(updatedNodes);
      
      // Grant next token
      if (node.id === 1 && !inventory.includes('Voter ID')) setInventory([...inventory, 'Voter ID']);
      if (node.id === 2 && !inventory.includes('Location Access')) setInventory([...inventory, 'Location Access']);
      if (node.id === 3 && !inventory.includes('Voter Slip')) setInventory([...inventory, 'Voter Slip']);

      if (node.id < 4) setActiveNode(node.id + 1);
    } else {
      setShowTimeTurner(true);
    }
  };

  return (
    <div className="voter-hero-container animate-fade-in">
      <header className="module-header">
        <button onClick={onBack} className="btn-secondary">Back to Dashboard</button>
        <h2>First-Time Voter Hero</h2>
        <div className="inventory-panel glass-panel">
          <span className="inventory-label">Tokens:</span>
          {inventory.length === 0 ? <span className="text-secondary">None yet</span> : null}
          {inventory.map(item => (
            <span key={item} className="token-badge">{item}</span>
          ))}
        </div>
      </header>

      <div className="journey-map">
        {/* Path lines */}
        <div className="path-line"></div>
        
        {nodes.map((node) => (
          <div 
            key={node.id} 
            className={`node-container ${node.status} ${activeNode === node.id ? 'active' : ''}`}
            onClick={() => handleNodeClick(node)}
          >
            <div className="node-icon">
              {node.status === 'completed' && <CheckCircle />}
              {node.status === 'unlocked' && <Unlock />}
              {node.status === 'locked' && <Lock />}
            </div>
            <div className="node-info glass-panel">
              <h3>{node.title}</h3>
              <p>{node.description}</p>
              
              {activeNode === node.id && node.status !== 'completed' && (
                <div className="node-action">
                  <div className="requirements">
                    Needs: {node.requirements.join(', ')}
                  </div>
                  <button onClick={() => attemptComplete(node)} className="btn-primary">
                    Complete Step
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showTimeTurner && (
        <div className="time-turner-modal glass-panel animate-fade-in">
          <RefreshCcw className="time-icon" />
          <h3>Missed Deadline!</h3>
          <p>You don't have the required tokens to proceed. Review the lesson to try again.</p>
          <button onClick={() => setShowTimeTurner(false)} className="btn-primary mt-4">
            Use Time Turner
          </button>
        </div>
      )}
    </div>
  );
}
