import React, { useState, useEffect } from 'react';
import { Search, Loader2, BookOpen, Tag, Heart } from 'lucide-react';
import { generateEncyclopediaTopic } from '../services/geminiService';
import { EncyclopediaEntry } from '../types';
import { storageService } from '../services/storageService';

const Encyclopedia: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [entry, setEntry] = useState<EncyclopediaEntry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  // Check if current entry is favorite when entry changes
  useEffect(() => {
    if (entry) {
      setIsFavorite(storageService.isFavorite(entry.title));
    }
  }, [entry]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setEntry(null);

    try {
      const data = await generateEncyclopediaTopic(query);
      setEntry(data);
    } catch (err) {
      setError("Failed to generate article. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = () => {
    if (!entry) return;
    const added = storageService.toggleFavorite(entry);
    setIsFavorite(added);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-cyan-100 rounded-full">
              <BookOpen className="h-8 w-8 text-cyan-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Paddle Encyclopedia</h1>
          <p className="mt-4 text-lg text-slate-600">
            Powered by Gemini AI. Ask about any term, technique, or boat type.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <div className="flex shadow-sm rounded-md">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 'Whitewater Rapids Classifications' or 'C-Stroke'"
                className="block w-full rounded-l-md border-0 py-4 pl-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-cyan-600 sm:text-sm sm:leading-6 outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !query.trim()}
                className="relative inline-flex items-center gap-x-1.5 rounded-r-md bg-cyan-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-cyan-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Content Area */}
        {error && (
          <div className="rounded-md bg-red-50 p-4 text-center">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {entry && !isLoading && (
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-slate-100 animate-fade-in">
            <div className="px-6 py-8 sm:p-10">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-slate-900">{entry.title}</h2>
                <button 
                  onClick={toggleFavorite}
                  className={`p-2 rounded-full transition-all ${
                    isFavorite 
                      ? 'bg-red-50 text-red-500 hover:bg-red-100' 
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                  }`}
                  title={isFavorite ? "Remove from favorites" : "Save to favorites"}
                >
                  <Heart fill={isFavorite ? "currentColor" : "none"} size={24} />
                </button>
              </div>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {entry.tags?.map((tag, index) => (
                  <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-cyan-50 text-cyan-700 border border-cyan-100">
                    <Tag size={12} className="mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Content rendering - Simple split by newline for paragraphs since we expect markdown-ish text */}
              <div className="prose prose-slate max-w-none">
                {entry.content?.split('\n').map((paragraph, idx) => (
                  paragraph.trim() && (
                    <p key={idx} className="mb-4 text-slate-700 leading-relaxed">
                      {paragraph}
                    </p>
                  )
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-sm text-slate-400">
                <span>Generated by AI • Verify critical safety info</span>
              </div>
            </div>
          </div>
        )}

        {!entry && !isLoading && !error && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
             {['Eskimo Roll', 'J-Stroke', 'Class V Rapid', 'Playboating', 'Portage', 'Dry Suit'].map((term) => (
               <button
                  key={term}
                  onClick={() => { setQuery(term); handleSearch({ preventDefault: () => {} } as any); }}
                  className="relative flex items-center space-x-3 rounded-lg border border-slate-300 bg-white px-6 py-5 shadow-sm focus-within:ring-2 focus-within:ring-cyan-500 focus-within:ring-offset-2 hover:border-cyan-400 hover:bg-slate-50 text-left"
               >
                 <div className="flex-1 min-w-0">
                   <span className="absolute inset-0" aria-hidden="true" />
                   <p className="text-sm font-medium text-slate-900">{term}</p>
                 </div>
               </button>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Encyclopedia;