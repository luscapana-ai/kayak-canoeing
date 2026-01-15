import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Encyclopedia from './pages/Encyclopedia';
import Marketplace from './pages/Marketplace';
import News from './pages/News';
import TripPlanner from './pages/TripPlanner';
import Profile from './pages/Profile';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-slate-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/encyclopedia" element={<Encyclopedia />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/news" element={<News />} />
            <Route path="/planner" element={<TripPlanner />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        <footer className="bg-slate-900 text-slate-400 py-8 text-center">
          <p>&copy; {new Date().getFullYear()} PaddleLife. All rights reserved.</p>
          <p className="text-sm mt-2">Powered by Gemini AI</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;