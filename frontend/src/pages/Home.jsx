import React, { useEffect, useState } from 'react';
import KPIcard from '../components/KPIcard';
import { getHealthInfo } from '../services/api';

const Home = () => {
  const [status, setStatus] = useState('Checking…');
  const [online, setOnline] = useState(null);

  useEffect(() => {
    getHealthInfo()
      .then(() => { setStatus('Online'); setOnline(true); })
      .catch(() => { setStatus('Offline'); setOnline(false); });
  }, []);

  return (
    <div>
      {/* Page Header */}
      <div className="page-header animate-in">
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="page-subtitle">
          Rossmann Drug Store — AI-powered sales intelligence platform
        </p>
      </div>

      {/* KPI Row */}
      <div className="kpi-grid">
        <KPIcard index={0} icon="🔗" title="API Status"     value={status}  change={online ? 'Connected' : 'Unreachable'} changeType={online ? 'up' : 'down'} />
        <KPIcard index={1} icon="🏪" title="Total Stores"   value="1,115"   change="Rossmann network" changeType="neutral" />
        <KPIcard index={2} icon="🤖" title="Active Models"  value="3"       change="LSTM · XGB · RF" changeType="neutral" />
        <KPIcard index={3} icon="📅" title="Forecast Range" value="42 Days" change="6-week horizon" changeType="neutral" />
      </div>

      {/* Hero Card */}
      <div className="card animate-in" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          <div style={{
            fontSize: '2.5rem',
            width: 64, height: 64,
            background: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.15))',
            border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>📈</div>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.6rem' }}>
              Deep Learning Retail Sales Forecasting
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.9rem' }}>
              This platform delivers end-to-end forecasting using the Rossmann Kaggle dataset (1M+ records).
              An <strong style={{ color: 'var(--primary-light)' }}>LSTM neural network</strong> is benchmarked against
              ensemble methods (<strong style={{ color: 'var(--accent)' }}>XGBoost</strong>,{' '}
              <strong style={{ color: 'var(--success)' }}>Random Forest</strong>) to predict up to 6 weeks of
              future daily sales across 1,115 stores.
            </p>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid-3">
        {[
          { icon: '🧬', label: 'Architecture', text: 'Stacked LSTM with dropout regularisation and dense projection head' },
          { icon: '⚡', label: 'Feature Store', text: 'Promo flags, competition distance, holiday encoding, lag + rolling features' },
          { icon: '🔍', label: 'Explainability', text: 'SHAP analysis on Random Forest to surface top drivers of store-level variance' },
        ].map((item, i) => (
          <div key={i} className="card animate-in" style={{ padding: '1.25rem' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>{item.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: '0.4rem', fontSize: '0.875rem' }}>{item.label}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.7 }}>{item.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
