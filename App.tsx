import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { Planner } from './components/Planner';
import { PhotoEditor } from './components/PhotoEditor';
import { PixelLandmarks } from './components/PixelLandmarks';
import { KnowledgeGraph } from './components/KnowledgeGraph';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <Home setView={setCurrentView} />;
      case AppView.PLANNER:
        return <Planner />;
      case AppView.EDITOR:
        return <PhotoEditor />;
      case AppView.PIXEL_ART:
        return <PixelLandmarks />;
      case AppView.KNOWLEDGE_GRAPH:
        return <KnowledgeGraph />;
      default:
        return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main>
        {renderView()}
      </main>
    </div>
  );
};

export default App;