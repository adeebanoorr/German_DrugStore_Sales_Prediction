import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend, RadialLinearScale,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { getMetrics } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, RadialLinearScale);

const MODEL_META = {
  LSTM:         { icon: '🧠', color: '#6366f1', tag: 'Deep Learning' },
  XGBoost:      { icon: '⚡', color: '#f59e0b', tag: 'Best Overall'  },
  RandomForest: { icon: '🌳', color: '#10b981', tag: 'Ensemble'      },
};

const METRIC_KEYS = [
  { key: 'RMSE',  label: 'RMSE',    tip: 'Root Mean Squared Error (€). Lower is better.' },
  { key: 'MAE',   label: 'MAE',     tip: 'Mean Absolute Error (€). Lower is better.' },
  { key: 'MAPE',  label: 'MAPE %',  tip: 'Mean Absolute Percentage Error. Lower is better.' },
  { key: 'RMSPE', label: 'RMSPE %', tip: 'Root Mean Squared Percentage Error. Competition metric.' },
];

const CHART_BASE = {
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
    },
  },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#94a3b8', font: { size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#94a3b8', font: { size: 11 } } },
  },
};

const CompareModels = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeMetric, setActiveMetric] = useState('RMSE');

  useEffect(() => {
    getMetrics().then(res => { setMetrics(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loader-wrap">
      <div className="loader" />
      <span className="loader-text">Loading model metrics…</span>
    </div>
  );

  const modelEntries = metrics ? Object.entries(metrics).filter(([k]) => k !== 'status') : [];

  // Bar chart for active metric
  const chartData = {
    labels: modelEntries.map(([m]) => m),
    datasets: [{
      data: modelEntries.map(([, v]) => v[activeMetric]),
      backgroundColor: modelEntries.map(([m]) => MODEL_META[m]?.color + '99' || '#6366f1'),
      borderColor:     modelEntries.map(([m]) => MODEL_META[m]?.color || '#6366f1'),
      borderWidth: 2,
      borderRadius: 8,
    }],
  };

  // Find best (lowest) per metric
  const bestModel = {};
  METRIC_KEYS.forEach(({ key }) => {
    const best = modelEntries.reduce((a, [, v]) => v[key] < (a ?? Infinity) ? v[key] : a, Infinity);
    bestModel[key] = best;
  });

  return (
    <div>
      <div className="page-header animate-in">
        <h1 className="page-title">Model Comparison</h1>
        <p className="page-subtitle">LSTM vs XGBoost vs Random Forest — performance evaluation on Rossmann test set</p>
      </div>

      {/* Model Summary Cards */}
      <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
        {modelEntries.map(([model, m], i) => {
          const meta = MODEL_META[model] || {};
          return (
            <div key={model} className="card animate-in" style={{ borderTop: `2px solid ${meta.color}`, padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{meta.icon}</span>
                <span className={`tag ${model === 'XGBoost' ? 'tag-warn' : model === 'RandomForest' ? 'tag-success' : ''}`}>{meta.tag}</span>
              </div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '1rem', marginBottom: '0.75rem' }}>{model}</div>
              <div className="metric-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {METRIC_KEYS.map(({ key, label }) => (
                  <div key={key} className={`metric-box ${m[key] === bestModel[key] ? 'best' : ''}`} style={{ padding: '0.75rem' }}>
                    <div className="metric-box-label">{label}</div>
                    <div className="metric-box-value" style={{ fontSize: '1.1rem' }}>{m[key]}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bar Chart */}
      <div className="card animate-in">
        <div className="card-header" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div className="card-title">Visual Comparison</div>
            <div className="card-subtitle">Select a metric to compare side-by-side</div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {METRIC_KEYS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveMetric(key)}
                className={activeMetric === key ? 'btn btn-sm' : 'btn btn-outline btn-sm'}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: 280, marginTop: '1rem' }}>
          <Bar options={CHART_BASE} data={chartData} />
        </div>
      </div>

      {/* Full Table */}
      <div className="card animate-in" style={{ marginTop: '1.25rem' }}>
        <div className="card-header">
          <div className="card-title">📋 Full Metrics Table</div>
          <span className="tag tag-info">Lower is better for all metrics</span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Model</th>
                {METRIC_KEYS.map(({ key, label }) => <th key={key}>{label}</th>)}
              </tr>
            </thead>
            <tbody>
              {modelEntries.map(([model, m]) => (
                <tr key={model}>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span>{MODEL_META[model]?.icon}</span>
                      <strong>{model}</strong>
                      {model === 'XGBoost' && <span className="tag tag-warn" style={{ fontSize: '0.65rem' }}>Best</span>}
                    </span>
                  </td>
                  {METRIC_KEYS.map(({ key }) => (
                    <td key={key} style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: m[key] === bestModel[key] ? 700 : 400,
                      color: m[key] === bestModel[key] ? 'var(--success)' : 'var(--text)',
                    }}>
                      {m[key]}
                      {m[key] === bestModel[key] && ' ✓'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompareModels;
