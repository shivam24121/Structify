/**
 * Navigation Component
 */

import { NavLink } from 'react-router-dom';
import { 
  Home, BarChart3, GitBranch, Network, Calculator, 
  TrendingUp, BookOpen, CheckCircle, Zap, Code, Settings
} from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { path: '/', label: 'Dashboard', icon: Home },
  { path: '/algorithms', label: 'Algorithm Lab', icon: BarChart3 },
  { path: '/graph', label: 'Graph Playground', icon: GitBranch },
  { path: '/structures', label: 'Data Structures', icon: Network },
  { path: '/dp', label: 'DP Visualizer', icon: Calculator },
  { path: '/benchmark', label: 'Benchmark Lab', icon: TrendingUp },
  { path: '/patterns', label: 'Pattern Library', icon: BookOpen },
  { path: '/tracker', label: 'Problem Tracker', icon: CheckCircle },
  { path: '/detector', label: 'Pattern Detector', icon: Zap },
  { path: '/complexity', label: 'Complexity Analyzer', icon: Code },
];

const Navigation = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={clsx(
        'fixed left-0 top-0 h-full w-64 bg-dark-card border-r border-dark-border z-50 transform transition-transform duration-300',
        'lg:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Logo */}
        <div className="p-6 border-b border-dark-border">
          <h1 className="text-2xl font-bold gradient-text">Structify</h1>
          <p className="text-xs text-dark-muted mt-1">DSA Learning Platform</p>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                isActive 
                  ? 'bg-primary-600 text-white' 
                  : 'text-dark-muted hover:bg-dark-border hover:text-white'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-dark-border">
          <div className="flex items-center gap-3 px-4 py-3 text-dark-muted">
            <Settings className="w-5 h-5" />
            <span className="text-sm">Settings</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navigation;