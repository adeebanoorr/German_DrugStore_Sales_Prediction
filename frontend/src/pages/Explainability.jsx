import React, { useEffect, useState } from 'react';
import { getFeatureImportance } from '../services/api';

const COLOR_STOPS = ['#6366f1', '#818cf8', '#06b6d4', '#10b981', '#f59e0b'];

const Explainability = () => {
  const [features, setFeatures] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    getFeatureImportance()
      .then(res => {
        setFeatures(res.data.features || []);
        setLoading(false);
        // Trigger bar animation after mount
        setTimeout(() => setAnimated(true), 100);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loader-wrap">
      <div className="loader" />
      <span className="loader-text">Computing SHAP values…</span>
    </div>
  );

  const maxImportance = Math.max(...features.map(f => f.importance));

  return (
    <div>
      <div className="page-header animate-in">
        <h1 className="page-title">Model Explainability</h1>
        <p className="page-subtitle">SHAP feature importance — understanding what drives store-level sales variance</p>
      </div>

      {/* Info banner */}
      <div className="alert alert-info animate-in" style={{ marginBottom: '1.5rem' }}>
        🔍 SHAP (SHapley Additive exPlanations) values are computed on the Random Forest model using a 5,000-sample background dataset.
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Feature Bars */}
        <div className="card animate-in">
          <div className="card-header">
            <div className="card-title">Feature Importance Rankings</div>
            <span className="tag">Random Forest · SHAP</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginTop: '1rem' }}>
            {features.map((f, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: `linear-gradient(135deg, ${COLOR_STOPS[i] ?? '#6366f1'}, transparent)`,
                      border: '1px solid rgba(255,255,255,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.65rem', fontWeight: 700, color: '#fff', flexShrink: 0,
                    }}>{i + 1}</span>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{f.feature}</span>
                  </div>
                  <span style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: 700, fontSize: '0.875rem',
                    color: COLOR_STOPS[i] ?? 'var(--primary)',
                  }}>
                    {(f.importance * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="feature-bar-track">
                  <div
                    className="feature-bar-fill"
                    style={{
                      width: animated ? `${(f.importance / maxImportance) * 100}%` : '0%',
                      background: `linear-gradient(90deg, ${COLOR_STOPS[i] ?? '#6366f1'}, ${COLOR_STOPS[(i+1) % COLOR_STOPS.length] ?? '#06b6d4'})`,
                      transition: `width 0.9s cubic-bezier(0.4,0,0.2,1) ${i * 0.1}s`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insight panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card animate-in">
            <div className="card-title" style={{ marginBottom: '1rem' }}>💡 Interpretation Guide</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {features.map((f, i) => (
                <div key={i} style={{
                  display: 'flex', gap: '0.75rem',
                  padding: '0.75rem', borderRadius: 10,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>
                    {['🏪','📅','🎯','🏗️','🛒'][i] ?? '📌'}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.82rem', color: COLOR_STOPS[i] ?? 'var(--primary-light)' }}>{f.feature}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '0.2rem' }}>
                      {[
                        'Store identity captures unique baseline traffic, assortment depth, and regional demand patterns.',
                        'Day-of-week seasonality is strong — weekends & Mondays drive peak sales consistently.',
                        'Active promotions lift daily sales by 10–25%; Promo2 shows long-term engagement uplift.',
                        'Proximity to competitors inversely correlates with revenue for non-specialty stores.',
                        'Store format (a/b/c/d) encodes assortment strategy and footprint size effects.',
                      ][i] ?? 'This feature contributes meaningfully to the model\'s output variance.'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card animate-in">
            <div className="card-title" style={{ marginBottom: '0.75rem' }}>📌 Key Takeaways</div>
            <ul style={{ paddingLeft: '1.25rem', lineHeight: 1.9, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <li><strong style={{ color: 'var(--text)' }}>Store ID</strong> is the single strongest predictor — baseline store demand dominates.</li>
              <li><strong style={{ color: 'var(--text)' }}>Day of week</strong> captures strong cyclic patterns; Monday spikes are consistent.</li>
              <li><strong style={{ color: 'var(--text)' }}>Promotion</strong> is the most actionable lever for revenue management.</li>
              <li>Competition distance has a moderate effect — location strategy matters.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explainability;
