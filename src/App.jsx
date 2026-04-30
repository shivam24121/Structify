/**
 * Main App Component
 */

import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Navigation from './components/Navigation';

// Pages
import Dashboard from './pages/Dashboard';
import SortingLab from './pages/SortingLab';
import GraphPlayground from './pages/GraphPlayground';
import DataStructureBuilder from './pages/DataStructureBuilder';
import DPVisualizer from './pages/DPVisualizer';
import BenchmarkLab from './pages/BenchmarkLab';
import PatternLibrary from './pages/PatternLibrary';
import ProblemTracker from './pages/ProblemTracker';
import PatternDetector from './pages/PatternDetector';
import ComplexityAnalyzer from './pages/ComplexityAnalyzer';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-bg">
        {/* Mobile menu button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-4 left-4 z-50 p-2 bg-dark-card rounded-lg lg:hidden"
        >
          {sidebarOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>

        {/* Navigation */}
        <Navigation 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />

        {/* Main content */}
        <main className="lg:ml-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/algorithms" element={<SortingLab />} />
            <Route path="/graph" element={<GraphPlayground />} />
            <Route path="/structures" element={<DataStructureBuilder />} />
            <Route path="/dp" element={<DPVisualizer />} />
            <Route path="/benchmark" element={<BenchmarkLab />} />
            <Route path="/patterns" element={<PatternLibrary />} />
            <Route path="/tracker" element={<ProblemTracker />} />
            <Route path="/detector" element={<PatternDetector />} />
            <Route path="/complexity" element={<ComplexityAnalyzer />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;