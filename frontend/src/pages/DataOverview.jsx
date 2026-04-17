import React, { useState, useEffect } from 'react';
import { getDatasetInfo } from '../services/api';

const STATS = [
  { label: 'Training Records', key: 'train_rows', icon: '📊', format: v => v?.toLocaleString() },
  { label: 'Number of Stores', key: 'store_rows', icon: '🏪', format: v => v?.toLocaleString() },
  { label: 'Missing Values',   key: 'missing_values', icon: '🔧', format: v => v },
];

const DataOverview = () => {
  const [info, setInfo]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDatasetInfo()
      .then(res => { setInfo(res.data.stats); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loader-wrap">
      <div className="loader" />
      <span className="loader-text">Loading dataset info…</span>
    </div>
  );

  return (
    <div>
      <div className="page-header animate-in">
        <h1 className="page-title">Data Overview</h1>
        <p className="page-subtitle">Rossmann Store Sales dataset summary &amp; feature catalogue</p>
      </div>

      {/* Stat cards */}
      <div className="kpi-grid" style={{ marginBottom: '1.5rem' }}>
        {STATS.map(({ label, key, icon, format }, i) => (
          <div key={i} className="kpi-card animate-in" style={{ '--kpi-color': i === 0 ? 'var(--primary)' : i === 1 ? 'var(--accent)' : 'var(--success)' }}>
            <div className="kpi-icon">{icon}</div>
            <div className="kpi-label">{label}</div>
            <div className="kpi-value" style={{ fontSize: '1.4rem' }}>
              {format(info?.[key]) ?? '—'}
            </div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="card animate-in">
        <div className="card-header">
          <div>
            <div className="card-title">Available Features</div>
            <div className="card-subtitle">Raw columns present in the training dataset</div>
          </div>
          <span className="tag">{info?.features?.length ?? 0} columns</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
          {info?.features?.map((f, i) => (
            <span key={i} style={{
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.2)',
              color: 'var(--primary-light)',
              padding: '0.3rem 0.75rem',
              borderRadius: 99,
              fontSize: '0.78rem',
              fontWeight: 500,
              fontFamily: "'Space Grotesk', sans-serif",
            }}>{f}</span>
          ))}
        </div>
      </div>

      {/* Data split info */}
      <div className="grid-2" style={{ marginTop: '1.25rem' }}>
        <div className="card animate-in">
          <div className="card-title" style={{ marginBottom: '1rem' }}>📁 Dataset Split</div>
          <div className="table-wrap">
            <table className="data-table">
              <tbody>
                {[
                  ['Train period',   'Jan 2013 – Jul 2015'],
                  ['Test period',    'Aug – Sep 2015'],
                  ['Stores covered', '1,115'],
                  ['Target variable','Daily Sales (€)'],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td style={{ color: 'var(--text-muted)', fontWeight: 500, width: '50%' }}>{k}</td>
                    <td style={{ fontWeight: 600 }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card animate-in">
          <div className="card-title" style={{ marginBottom: '1rem' }}>🔧 Preprocessing Pipeline</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {[
              'Fill missing CompetitionDistance with median',
              'Encode StateHoliday as numeric flags',
              'Extract year, month, week, dayofweek',
              'Build lag-1/lag-7 rolling sales features',
              'Merge store metadata on Store ID',
              'Min-Max normalise for LSTM sequences',
            ].map((step, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.82rem' }}>
                <span style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 700, flexShrink: 0,
                }}>{i + 1}</span>
                <span style={{ color: 'var(--text-muted)' }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataOverview;
