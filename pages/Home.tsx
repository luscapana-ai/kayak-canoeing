import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Book, ShoppingCart, Globe, Map } from 'lucide-react';
import TriviaCard from '../components/TriviaCard';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-40"
            src="https://picsum.photos/1920/1080?random=20"
            alt="Kayaking in nature"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Explore the Water <br />
            <span className="text-cyan-400">Master the Paddle</span>
          </h1>
          <p className="mt-6 text-xl text-slate-300 max-w-3xl">
            Whether you're looking to buy your first canoe, learn about eskimo rolls, or catch up on the latest whitewater news, PaddleLife is your ultimate resource.
          </p>
          <div className="mt-10 max-w-sm sm:flex sm:max-w-none gap-4">
            <Link
              to="/encyclopedia"
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-cyan-400 hover:bg-cyan-500 md:py-4 md:text-lg transition-colors"
            >
              Start Learning
            </Link>
            <Link
              to="/planner"
              className="mt-3 flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-cyan-100 bg-slate-800 hover:bg-slate-700 md:py-4 md:mt-0 md:text-lg transition-colors"
            >
              Plan a Trip
            </Link>
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left Column: Feature Grid (2 cols on md) */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Feature 1 */}
              <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-lg bg-cyan-100 text-cyan-600 mb-4">
                  <Book size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">AI Encyclopedia</h3>
                <p className="mt-2 text-slate-600 flex-grow">
                  Ask our AI anything about kayaking techniques, history, or safety. Get instant, detailed guides.
                </p>
                <Link to="/encyclopedia" className="mt-4 flex items-center text-cyan-600 font-medium hover:text-cyan-700">
                  Explore Topics <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>

              {/* Feature 2 */}
              <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-lg bg-emerald-100 text-emerald-600 mb-4">
                  <ShoppingCart size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Community Market</h3>
                <p className="mt-2 text-slate-600 flex-grow">
                  Buy and sell used boats and gear. Secure escrow payments included.
                </p>
                <Link to="/marketplace" className="mt-4 flex items-center text-emerald-600 font-medium hover:text-emerald-700">
                  Browse Gear <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>

              {/* Feature 3 */}
              <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-lg bg-blue-100 text-blue-600 mb-4">
                  <Globe size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Live News</h3>
                <p className="mt-2 text-slate-600 flex-grow">
                  Stay updated with the latest in water sports. Our AI aggregates real-time trends for you.
                </p>
                <Link to="/news" className="mt-4 flex items-center text-blue-600 font-medium hover:text-blue-700">
                  Read News <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>

               {/* Feature 4 */}
               <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 rounded-lg bg-purple-100 text-purple-600 mb-4">
                  <Map size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Trip Planner</h3>
                <p className="mt-2 text-slate-600 flex-grow">
                  Generate custom itineraries and packing lists for your next adventure in seconds.
                </p>
                <Link to="/planner" className="mt-4 flex items-center text-purple-600 font-medium hover:text-purple-700">
                  Plan Trip <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>

            {/* Right Column: Trivia (Sticky if needed, or just normal) */}
            <div className="lg:col-span-1 space-y-8">
               <TriviaCard />
               
               {/* Small Ad/Promo Block */}
               <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-white shadow-md">
                 <h4 className="font-bold text-lg mb-2">Sell your gear?</h4>
                 <p className="text-slate-300 text-sm mb-4">Turn your old boat into cash. Listing takes less than 2 minutes.</p>
                 <Link to="/marketplace" className="inline-block bg-white text-slate-900 px-4 py-2 rounded-md font-medium text-sm hover:bg-slate-100">
                   List Item Now
                 </Link>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;