import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import VoterHero from './modules/VoterHero/VoterHero';
import Commissioner from './modules/Commissioner/Commissioner';
import DebunkMyth from './modules/DebunkMyth/DebunkMyth';
import CandidatesTrail from './modules/CandidatesTrail/CandidatesTrail';

function App() {
  const [activeModule, setActiveModule] = useState(null);

  const renderModule = () => {
    switch(activeModule) {
      case 'voter-hero':
        return <VoterHero onBack={() => setActiveModule(null)} />;
      case 'commissioner':
        return <Commissioner onBack={() => setActiveModule(null)} />;
      case 'debunk':
        return <DebunkMyth onBack={() => setActiveModule(null)} />;
      case 'trail':
        return <CandidatesTrail onBack={() => setActiveModule(null)} />;
      default:
        return <Dashboard onSelectModule={setActiveModule} />;
    }
  }

  return (
    <div className="app-root">
      {renderModule()}
    </div>
  );
}

export default App;
