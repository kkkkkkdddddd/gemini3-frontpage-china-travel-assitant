import React from 'react';
import { Map, Camera, Home, Box, Network } from 'lucide-react';
import { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: AppView.HOME, label: 'Home', icon: Home },
    { id: AppView.PLANNER, label: 'Trip Planner', icon: Map },
    { id: AppView.EDITOR, label: 'Photo Magic', icon: Camera },
    { id: AppView.PIXEL_ART, label: 'Pixel Landmarks', icon: Box },
    { id: AppView.KNOWLEDGE_GRAPH, label: 'Culture Graph', icon: Network },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setView(AppView.HOME)}>
            <span className="text-xl font-bold text-white bg-gradient-to-r from-red-600 to-amber-600 px-3 py-1 rounded-lg shadow-sm">
              ChinaTravel AI
            </span>
          </div>
          <div className="hidden md:flex space-x-2 items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-red-50 text-red-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 mr-2 ${isActive ? 'text-red-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>
          {/* Mobile Menu Button Placeholder - Keeping simple for this iteration */}
          <div className="md:hidden flex items-center">
             <button onClick={() => setView(AppView.HOME)} className="p-2">
               <Home className="w-6 h-6 text-slate-600" />
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};