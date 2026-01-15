import React, { useState } from 'react';
import { generateTripPlan } from '../services/geminiService';
import { TripPlan } from '../types';
import { Map, Calendar, Sun, CheckSquare, Loader2, Save, Check } from 'lucide-react';
import { storageService } from '../services/storageService';

const TripPlanner: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [type, setType] = useState('Recreational Kayaking');
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;
    setIsLoading(true);
    setPlan(null);
    setIsSaved(false);
    try {
      const result = await generateTripPlan(destination, days, type);
      setPlan(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveTrip = () => {
    if (plan && !isSaved) {
      storageService.saveTrip(plan);
      setIsSaved(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
             <div className="p-3 bg-cyan-100 rounded-full">
               <Map className="h-8 w-8 text-cyan-600" />
             </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">AI Trip Planner</h1>
          <p className="mt-2 text-slate-600">Enter your destination, and let our AI craft the perfect itinerary and packing list.</p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-10 max-w-3xl mx-auto">
          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Boundary Waters, MN"
                className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Duration (Days)</label>
              <input
                type="number"
                min="1"
                max="14"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Trip Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="block w-full rounded-md border-slate-300 shadow-sm border p-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
              >
                <option>Recreational Kayaking</option>
                <option>Whitewater Kayaking</option>
                <option>Canoe Camping</option>
                <option>Sea Kayaking</option>
                <option>Fishing</option>
              </select>
            </div>
            <div className="md:col-span-4 mt-2">
               <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sun className="mr-2" size={18} />}
                {isLoading ? 'Generating Plan...' : 'Generate Adventure'}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {plan && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
            {/* Itinerary Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-2xl font-bold text-slate-900">{plan.tripTitle}</h2>
                  <button
                    onClick={handleSaveTrip}
                    disabled={isSaved}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isSaved 
                        ? 'bg-green-100 text-green-700 cursor-default' 
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {isSaved ? <Check size={16} /> : <Save size={16} />}
                    {isSaved ? 'Saved to Profile' : 'Save Plan'}
                  </button>
                </div>
                <p className="text-slate-600 mb-6 italic">{plan.summary}</p>

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                  {plan.itinerary?.map((day) => (
                    <div key={day.day} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-slate-500 font-bold">
                        {day.day}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center">
                            <Calendar size={16} className="mr-2 text-cyan-600" /> {day.title}
                        </h3>
                        <ul className="space-y-2">
                            {day.activities?.map((act, i) => (
                                <li key={i} className="text-slate-600 text-sm flex items-start">
                                    <span className="mr-2 text-cyan-400">•</span> {act}
                                </li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Packing List Column */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <CheckSquare className="mr-2 text-emerald-600" /> Packing List
                </h3>
                <div className="space-y-6">
                    {plan.packingList?.map((cat, i) => (
                        <div key={i}>
                            <h4 className="font-semibold text-slate-800 mb-2 text-sm uppercase tracking-wide border-b border-slate-100 pb-1">
                                {cat.category}
                            </h4>
                            <ul className="space-y-2">
                                {cat.items?.map((item, j) => (
                                    <li key={j} className="flex items-start">
                                        <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                                        <span className="ml-2 text-sm text-slate-600">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripPlanner;