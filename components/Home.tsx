import React from 'react';
import { AppView } from '../types';
import { Map, Camera, ArrowRight, Cloud, Box, Network } from 'lucide-react';

interface HomeProps {
  setView: (view: AppView) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] relative overflow-hidden">
       {/* Background Scenery - Floating Images */}
       <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          {/* Great Wall - Top Left */}
          <img 
            src="https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=600&q=80" 
            alt="Great Wall"
            className="absolute top-[-10%] left-[-5%] w-[300px] md:w-[500px] rounded-3xl shadow-2xl opacity-[0.15] transform -rotate-12"
          />
          
          {/* Guilin Mountains - Top Right */}
          <img 
            src="https://images.unsplash.com/photo-1528597244595-642b9b26250d?auto=format&fit=crop&w=600&q=80" 
            alt="Guilin"
            className="absolute top-[5%] right-[-10%] w-[350px] md:w-[600px] rounded-3xl shadow-2xl opacity-[0.15] transform rotate-12"
          />
          
          {/* Ancient Architecture - Bottom Left */}
          <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80" 
            alt="Architecture"
            className="absolute bottom-[-10%] left-[5%] w-[250px] md:w-[450px] rounded-3xl shadow-2xl opacity-[0.15] transform rotate-6"
          />
          
          {/* Shanghai Skyline - Bottom Right */}
          <img 
            src="https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?auto=format&fit=crop&w=600&q=80" 
            alt="Shanghai"
            className="absolute bottom-[10%] right-[-5%] w-[300px] md:w-[500px] rounded-3xl shadow-2xl opacity-[0.15] transform -rotate-6"
          />
       </div>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-6xl mx-auto relative z-10">
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-16 leading-tight drop-shadow-sm">
          Discover the Wonders of <span className="relative inline-block px-4 py-1 ml-2 bg-gradient-to-r from-red-600 to-amber-600 text-white rounded-xl shadow-lg transform -rotate-2">China</span>
        </h1>
        
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          {/* Decorative element */}
          <div className="absolute -left-20 top-0 hidden xl:block opacity-60 transform -rotate-12 animate-bounce duration-[3000ms]">
             <Cloud className="w-20 h-20 text-blue-400 fill-blue-50" strokeWidth={1.5} />
          </div>

          {/* Card 1: Trip Planner */}
          <button
            onClick={() => setView(AppView.PLANNER)}
            className="group relative p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 hover:border-red-200 shadow-sm hover:shadow-lg transition-all text-left h-full"
          >
            <div className="absolute top-6 right-6 bg-red-50 p-2 rounded-lg group-hover:bg-red-100 transition-colors">
              <ArrowRight className="w-5 h-5 text-red-600" />
            </div>
            <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Map className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Trip Planner</h3>
            <p className="text-slate-500">Generate detailed, cost-aware itineraries for any destination in China.</p>
          </button>

          {/* Card 2: Magic Editor */}
          <button
            onClick={() => setView(AppView.EDITOR)}
            className="group relative p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 hover:border-amber-200 shadow-sm hover:shadow-lg transition-all text-left h-full"
          >
            <div className="absolute top-6 right-6 bg-amber-50 p-2 rounded-lg group-hover:bg-amber-100 transition-colors">
              <ArrowRight className="w-5 h-5 text-amber-600" />
            </div>
            <div className="bg-amber-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Camera className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Magic Editor</h3>
            <p className="text-slate-500">Enhance your travel photos using natural language commands.</p>
          </button>

          {/* Card 3: Pixel Landmarks (Three.js) */}
          <button
            onClick={() => setView(AppView.PIXEL_ART)}
            className="group relative p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-lg transition-all text-left h-full"
          >
            <div className="absolute top-6 right-6 bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
              <ArrowRight className="w-5 h-5 text-blue-600" />
            </div>
            <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Box className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Pixel Landmarks</h3>
            <p className="text-slate-500">Explore 3D voxel-art recreations of famous Chinese architecture.</p>
          </button>

          {/* Card 4: Knowledge Graph (ECharts) */}
          <button
            onClick={() => setView(AppView.KNOWLEDGE_GRAPH)}
            className="group relative p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 hover:border-purple-200 shadow-sm hover:shadow-lg transition-all text-left h-full"
          >
            <div className="absolute top-6 right-6 bg-purple-50 p-2 rounded-lg group-hover:bg-purple-100 transition-colors">
              <ArrowRight className="w-5 h-5 text-purple-600" />
            </div>
            <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Network className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Culture Graph</h3>
            <p className="text-slate-500">Interactive visualization of relationships between cities, history, and culture.</p>
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm relative z-10">
        <p>© 2025 ChinaTravel AI. Built with React, D3, Three.js, ECharts & Gemini.</p>
      </footer>
    </div>
  );
};