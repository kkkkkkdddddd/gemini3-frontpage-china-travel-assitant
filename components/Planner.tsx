import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, MapPin, Banknote } from 'lucide-react';
import { generateTravelPlan } from '../services/geminiService';
import { TravelPlan } from '../types';
import { ItineraryChart } from './ItineraryChart';

export const Planner: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const handlePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const result = await generateTravelPlan(input);
      setPlan(result);
    } catch (err) {
      setError("Failed to generate itinerary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (plan && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [plan]);

  const quickPrompts = [
    "5 days in Yunnan for nature lovers",
    "Weekend food trip to Chengdu",
    "Historical tour of Beijing and Xi'an",
    "Budget trip to Guilin and Yangshuo"
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="text-center space-y-4 py-8">
        <h2 className="text-3xl font-bold text-slate-900">Where do you want to go?</h2>
        <p className="text-slate-500">Enter a destination, duration, or interest to get a custom AI itinerary.</p>
      </div>

      {/* Input Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handlePlan} className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Plan a 7-day trip to Shanghai and Suzhou..."
            className="flex-1 p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-red-600 hover:bg-red-700 text-white px-8 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Send className="w-5 h-5" />}
            Plan
          </button>
        </form>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => setInput(prompt)}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 text-center">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
          <p className="text-slate-500 animate-pulse">Designing your perfect trip...</p>
        </div>
      )}

      {/* Result Section */}
      {plan && (
        <div className="space-y-8 animate-fade-in">
          {/* Summary Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-amber-600 p-6 text-white">
              <h3 className="text-2xl font-bold">{plan.title}</h3>
              <p className="opacity-90 mt-2">{plan.summary}</p>
              <div className="mt-4 inline-flex items-center bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                <Banknote className="w-5 h-5 mr-2" />
                <span className="font-medium">Est. Total Budget: ¥{plan.totalBudget}</span>
              </div>
            </div>

            <div className="p-6">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">Cost & Activity Timeline</h4>
              <ItineraryChart items={plan.items} />
            </div>
          </div>

          {/* Day by Day List */}
          <div className="grid gap-6 md:grid-cols-2">
            {plan.items.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-1 rounded-md">Day {item.day}</span>
                  <span className="text-green-600 text-sm font-medium">¥{item.costEstimate}</span>
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">{item.location}</h4>
                <h5 className="text-sm font-medium text-slate-600 mb-3 flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {item.activity}
                </h5>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
};
