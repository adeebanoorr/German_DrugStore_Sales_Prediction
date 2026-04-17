import React, { useState } from 'react';
import { trainModels, getMetrics } from '../services/api';

const MODELS = [
  { key: 'LSTM',         icon: '🧠', color: 'var(--primary)', desc: 'Stacked LSTM with 50 units, dropout 0.2, Adam optimiser' },
  { key: 'XGBoost',      icon: '⚡', color: 'var(--accent2)', desc: 'Gradient boosting, 300 estimators, learning rate 0.05' },
  { key: 'RandomForest', icon: '🌳', color: 'var(--success)',  desc: '200 trees, max depth 12, feature sampling = sqrt' },
];

const TrainModel = () => {
  const [loading,  setLoading]  = useState(false);
  const [message,  setMessage]  = useState('');
  const [isError,  setIsError]  = useState(false);
  const [metrics,  setMetrics]  = useState(null);
  const [progress, setProgress] = useState(0);

  const handleTrain = async () => {
    setLoading(true);
    setMessage('');
    setMetrics(null);
    setProgress(0);

    // Fake step-by-step progress (UI feel)
    const tick = setInterval(() => {
      setProgress(p => Math.min(p + Math.random() * 12, 92));
    }, 400);

    try {
      const res = await trainModels();
      clearInterval(tick);
      setProgress(100);
      setMessage(res.data.message || 'Training completed successfully.');
      setIsError(false);
      const metricsRes = await getMetrics();
      setMetrics(metricsRes.data);
    } catch {
      clearInterval(tick);
      setProgress(0);
      setMessage('Training request failed. Ensure the backend is running.');
      setIsError(true);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="page-header animate-in">
        <h1 className="page-title">Model Training</h1>
        <p className="page-subtitle">Train LSTM, XGBoost & Random Forest on the Rossmann dataset</p>
      </div>

      {/* Model Cards */}
      <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
        {MODELS.map((m, i) => (
          <div key={m.key} className="card animate-in" style={{ padding: '1.25rem', borderTop: `2px solid ${m.color}` }}>
            <div style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>{m.icon}</div>
            <div style={{ fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif", marginBottom: '0.35rem' }}>{m.key}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{m.desc}</div>
          </div>
        ))}
      </div>

      {/* Train Action */}
      <div className="card animate-in" style={{ marginBottom: '1.5rem' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Launch Training Pipeline</div>
            <div className="card-subtitle">Fits all three models sequentially and evaluates on held-out test set</div>
          </div>
          <button className="btn" onClick={handleTrain} disabled={loading} id="train-btn">
            {loading ? (
              <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} /> Training…</>
            ) : '▶ Start Training'}
          </button>
        </div>

        {loading && (
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              <span>Fitting models…</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-track" style={{ height: 8 }}>
              <div style={{ width: `${progress}%`, height: '100%', borderRadius: 99, background: 'linear-gradient(90deg, var(--primary), var(--accent))', transition: 'width 0.4s ease' }} />
            </div>
          </div>
        )}

        {message && (
          <div className={`alert ${isError ? 'alert-error' : 'alert-success'}`} style={{ marginTop: '1rem' }}>
            {isError ? '✗' : '✓'} {message}
          </div>
        )}
      </div>

      {/* Metrics Table */}
      {metrics && (
        <div className="card animate-in">
          <div className="card-header">
            <div className="card-title">📊 Validation Metrics</div>
            <span className="tag tag-success">Training complete</span>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>RMSE ↓</th>
                  <th>MAE ↓</th>
                  <th>MAPE % ↓</th>
                  <th>RMSPE % ↓</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(metrics).filter(([k]) => k !== 'status').map(([model, m]) => {
                  const mod = MODELS.find(x => x.key === model) || {};
                  return (
                    <tr key={model}>
                      <td>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span>{mod.icon}</span>
                          <strong>{model}</strong>
                        </span>
                      </td>
                      <td style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>{m.RMSE?.toLocaleString?.() ?? m.RMSE}</td>
                      <td style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}>{m.MAE?.toLocaleString?.()  ?? m.MAE}</td>
                      <td>{m.MAPE}</td>
                      <td>{m.RMSPE}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainModel;
