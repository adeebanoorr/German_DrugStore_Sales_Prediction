import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import DataOverview from './pages/DataOverview';
import TrainModel from './pages/TrainModel';
import Forecast from './pages/Forecast';
import CompareModels from './pages/CompareModels';
import Explainability from './pages/Explainability';
import StoreInsights from './pages/StoreInsights';

const NAV = [
  { to: '/',        icon: '⬡', label: 'Dashboard'    },
  { to: '/data',    icon: '◈', label: 'Data Overview' },
  { to: '/train',   icon: '⚙', label: 'Train Models'  },
  { to: '/forecast',icon: '◎', label: 'Sales Forecast' },
  { to: '/compare', icon: '▤', label: 'Compare Models' },
  { to: '/explain', icon: '◐', label: 'Explainability' },
  { to: '/insights',icon: '◉', label: 'Store Insights' },
];

function Sidebar() {
  const { pathname } = useLocation();
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">💊</div>
          <div className="sidebar-logo-text">
            <strong>Rossmann AI</strong>
            <span>Sales Intelligence</span>
          </div>
        </div>
      </div>

      <div className="sidebar-section-label">Navigation</div>
      <nav className="sidebar-menu">
        {NAV.map(({ to, icon, label }) => (
          <Link
            key={to}
            to={to}
            className={`sidebar-link ${pathname === to ? 'active' : ''}`}
          >
            <span className="sidebar-link-icon">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-badge">
          <span className="badge-dot" />
          <span>API Connected · v1.0</span>
        </div>
      </div>
    </aside>
  );
}

function App() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/"         element={<Home />}         />
          <Route path="/data"     element={<DataOverview />} />
          <Route path="/train"    element={<TrainModel />}   />
          <Route path="/forecast" element={<Forecast />}     />
          <Route path="/compare"  element={<CompareModels />}/>
          <Route path="/explain"  element={<Explainability />}/>
          <Route path="/insights" element={<StoreInsights />}/>
        </Routes>
      </main>
    </div>
  );
}

export default App;
