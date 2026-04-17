import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { getStores } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MONTHLY_DATA = [5400, 6200, 5800, 7100, 6900, 7500];
const MONTHS       = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

const STORE_META = [
  { label: 'Store Type',    icon: '🏪', value: store => ['A', 'B', 'C', 'D'][(store - 1) % 4] + ' (Drugstore)' },
  { label: 'Assortment',   icon: '📦', value: () => 'Basic' },
  { label: 'Competition',  icon: '⚔️', value: store => `~${(store % 5 + 1) * 0.8}km away` },
  { label: 'Promo Status', icon: '🎯', value: () => 'Active · Promo2' },
];

const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(15,22,41,0.95)',
      borderColor: 'rgba(99,102,241,0.3)',
      borderWidth: 1,
      titleColor: '#f1f5f9',
      bodyColor: '#94a3b8',
      padding: 10,
      callbacks: { label: ctx => `  Sales: €${ctx.parsed.y.toLocaleString()}` },
    },
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: '#94a3b8', font: { size: 11 }, callback: v => `€${(v/1000).toFixed(0)}k` },
    },
  },
};

const RECOMMENDATIONS = (store) => [
  { icon: '📦', title: 'Inventory Planning',    text: `Increase weekend stock by 15% — high demand expected for Store ${store} based on seasonal pattern.` },
  { icon: '🎯', title: 'Promotion Strategy',    text: `Store ${store} shows strong Promo2 sensitivity. Extending next campaign window is recommended.` },
  { icon: '👥', title: 'Staffing',              text: 'Peak traffic on Mondays. Schedule additional checkout staff to reduce wait times.' },
  { icon: '💡', title: 'Competitive Insight',   text: 'Nearest competitor is within 1km. Differentiated promotions on overlapping product lines are advised.' },
];

const StoreInsights = () => {
  const [stores,        setStores]        = useState([]);
  const [selectedStore, setSelectedStore] = useState(1);

  useEffect(() => {
    getStores().then(res => setStores(res.data.stores || []));
  }, []);

  // Vary chart data by store for realism
  const chartData = {
    labels: MONTHS,
    datasets: [{
      data: MONTHLY_DATA.map(v => Math.round(v * (0.85 + (selectedStore % 7) * 0.045))),
      backgroundColor: 'rgba(99,102,241,0.6)',
      borderColor: '#6366f1',
      borderWidth: 2,
      borderRadius: 8,
      hoverBackgroundColor: 'rgba(99,102,241,0.85)',
    }],
  };

  return (
    <div>
      <div className="page-header animate-in">
        <h1 className="page-title">Store Insights</h1>
        <p className="page-subtitle">Detailed store-level analytics &amp; AI-driven decision support</p>
      </div>

      {/* Store Selector */}
      <div className="card animate-in" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '2rem' }}>🏪</div>
          <div className="form-group flex-1" style={{ maxWidth: 280, marginBottom: 0 }}>
            <label className="form-label">Select Store</label>
            <select
              className="form-control"
              value={selectedStore}
              onChange={e => setSelectedStore(Number(e.target.value))}
            >
              {stores.map(s => <option key={s} value={s}>Store {s}</option>)}
            </select>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Viewing</div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>
              Store #{selectedStore}
            </div>
          </div>
        </div>
      </div>

      {/* Meta KPI Cards */}
      <div className="kpi-grid" style={{ marginBottom: '1.5rem' }}>
        {STORE_META.map((m, i) => (
          <div key={i} className="kpi-card animate-in" style={{ '--kpi-color': ['var(--primary)','var(--accent)','var(--success)','var(--accent2)'][i] }}>
            <div className="kpi-icon" style={{ fontSize: '1.1rem' }}>{m.icon}</div>
            <div className="kpi-label">{m.label}</div>
            <div className="kpi-value" style={{ fontSize: '1rem', fontWeight: 600 }}>{m.value(selectedStore)}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Bar Chart */}
        <div className="card animate-in">
          <div className="card-header">
            <div>
              <div className="card-title">Historical Performance</div>
              <div className="card-subtitle">Average daily sales — first half 2015</div>
            </div>
            <span className="tag">H1 2015</span>
          </div>
          <div style={{ height: 260, marginTop: '1rem' }}>
            <Bar options={CHART_OPTIONS} data={chartData} />
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="card animate-in">
          <div className="card-header">
            <div className="card-title">🤖 AI Decision Support</div>
            <span className="tag tag-success">Live</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.75rem' }}>
            {RECOMMENDATIONS(selectedStore).map((r, i) => (
              <div key={i} style={{
                display: 'flex', gap: '0.75rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 10, padding: '0.85rem',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
              >
                <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{r.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.25rem' }}>{r.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{r.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreInsights;
