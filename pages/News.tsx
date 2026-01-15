import React, { useState, useEffect } from 'react';
import { INITIAL_NEWS } from '../constants';
import { NewsArticle, GroundingSource } from '../types';
import { fetchLatestNews } from '../services/geminiService';
import { RefreshCw, ExternalLink } from 'lucide-react';

const News: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>(INITIAL_NEWS);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchLatest = async () => {
    setIsLoading(true);
    const result = await fetchLatestNews();
    setAiSummary(result.text);
    setSources(result.sources);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
          <h1 className="text-3xl font-bold text-slate-900">River & Paddle News</h1>
          <button
            onClick={handleFetchLatest}
            disabled={isLoading}
            className="inline-flex items-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Get Live Updates (AI)
          </button>
        </div>

        {/* AI Live Update Section */}
        {(aiSummary || isLoading) && (
          <div className="mb-12 bg-white rounded-xl shadow-md border border-cyan-100 overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-600 to-teal-600 px-6 py-4">
              <h2 className="text-lg font-bold text-white flex items-center">
                <span className="mr-2">✨</span> AI Live Report
              </h2>
            </div>
            <div className="p-6">
              {isLoading ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                </div>
              ) : (
                <>
                  <div className="prose prose-slate max-w-none text-slate-700">
                    <p className="whitespace-pre-line leading-relaxed">{aiSummary}</p>
                  </div>
                  
                  {sources.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <h4 className="text-sm font-semibold text-slate-500 mb-2">Sources:</h4>
                      <ul className="space-y-1">
                        {sources.map((source, idx) => (
                          <li key={idx}>
                            <a 
                              href={source.uri} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="text-xs text-cyan-600 hover:text-cyan-800 flex items-center"
                            >
                              <ExternalLink size={10} className="mr-1" />
                              {source.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* Static/Mock News Feed */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Featured Stories</h2>
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center text-sm text-slate-500 mb-2">
                    <span className="font-medium text-cyan-600">{article.source}</span>
                    <span className="mx-2">•</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{article.title}</h3>
                  <p className="text-slate-600 mb-4">{article.summary}</p>
                </div>
                <div className="mt-auto">
                  <button className="text-cyan-600 hover:text-cyan-700 font-medium text-sm flex items-center">
                    Read full story <ExternalLink size={14} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;