import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import ChatInterface from './components/ChatInterface';

function App() {
  const [view, setView] = useState('landing');

  return (
    <div className="min-h-screen bg-white font-sans text-dark">
      <Navbar onGetStarted={() => setView('chat')} currentView={view} />
      <main>
        {view === 'landing' ? (
          <LandingPage onStart={() => setView('chat')} />
        ) : (
          <ChatInterface onBack={() => setView('landing')} />
        )}
      </main>
    </div>
  );
}

export default App;
