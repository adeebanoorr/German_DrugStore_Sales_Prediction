import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, Filler, Title, Tooltip, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { getForecast, getStores } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Title, Tooltip, Legend);

const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 800, easing: 'easeInOutQuart' },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(15,22,41,0.95)',
      borderColor: 'rgba(99,102,241,0.4)',
      borderWidth: 1,
      titleColor: '#f1f5f9',
      bodyColor: '#94a3b8',
      padding: 12,
      callbacks: {
        label: ctx => `  Sales: €${ctx.parsed.y.toLocaleString()}`,
      },
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: '#64748b', font: { size: 11 } },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: {
        color: '#64748b', font: { size: 11 },
        callback: v => `€${(v/1000).toFixed(0)}k`,
      },
    },
  },
};

const Forecast = () => {
  const [stores,        setStores]        = useState([]);
  const [selectedStore, setSelectedStore] = useState('1');
  const [days,          setDays]          = useState(7);
  const [forecastData,  setForecastData]  = useState(null);
  const [loading,       setLoading]       = useState(false);
  const [summary,       setSummary]       = useState(null);

  useEffect(() => {
    getStores().then(res => setStores(res.data.stores || []));
  }, []);

  const handleForecast = async e => {
    e.preventDefault();
    setLoading(true);
    setForecastData(null);
    setSummary(null);
    try {
      const res = await getForecast(selectedStore, days);
      if (res.data.error) {
        alert(res.data.error);
      } else {
        const fd = res.data.forecast;
        setForecastData(fd);
        const vals = fd.map(d => d.predicted_sales);
        setSummary({
          total: vals.reduce((a, b) => a + b, 0),
          avg: vals.reduce((a, b) => a + b, 0) / vals.length,
          peak: Math.max(...vals),
          low:  Math.min(...vals),
        });
      }
    } catch {
      alert('Failed to fetch forecast. Is the backend running?');
    }
    setLoading(false);
  };

  const chartData = {
    labels: forecastData ? forecastData.map(d => d.date) : [],
    datasets: [{
      label: 'Predicted Sales',
      data: forecastData ? forecastData.map(d => d.predicted_sales) : [],
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99,102,241,0.08)',
      borderWidth: 2.5,
      pointBackgroundColor: '#6366f1',
      pointBorderColor: '#0a0f1e',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
      tension: 0.4,
      fill: true,
    }],
  };

  return (
    <div>
      <div className="page-header animate-in">
        <h1 className="page-title">Sales Forecast</h1>
        <p className="page-subtitle">Generate multi-day sales predictions for any Rossmann store</p>
      </div>

      {/* Controls */}
      <div className="card animate-in" style={{ marginBottom: '1.5rem' }}>
        <form onSubmit={handleForecast} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="form-group flex-1" style={{ minWidth: 160 }}>
            <label className="form-label">Store ID</label>
            <select className="form-control" value={selectedStore} onChange={e => setSelectedStore(e.target.value)}>
              {stores.map(s => <option key={s} value={s}>Store {s}</option>)}
            </select>
          </div>
          <div className="form-group flex-1" style={{ minWidth: 160 }}>
            <label className="form-label">Forecast Horizon</label>
            <select className="form-control" value={days} onChange={e => setDays(Number(e.target.value))}>
              <option value={7}>7 Days</option>
              <option value={14}>14 Days</option>
              <option value={30}>30 Days</option>
            </select>
          </div>
          <button type="submit" className="btn" disabled={loading} id="forecast-btn">
            {loading
              ? <><span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} /> Generating…</>
              : '◎ Generate Forecast'}
          </button>
        </form>
      </div>

      {/* Summary KPIs */}
      {summary && !loading && (
        <div className="kpi-grid" style={{ marginBottom: '1.25rem' }}>
          {[
            { title: 'Total Revenue',   value: `€${summary.total.toLocaleString(undefined,{maximumFractionDigits:0})}`,  icon: '💰', index: 0 },
            { title: 'Daily Average',   value: `€${summary.avg.toLocaleString(undefined,{maximumFractionDigits:0})}`,    icon: '📈', index: 1 },
            { title: 'Peak Day Sales',  value: `€${summary.peak.toLocaleString(undefined,{maximumFractionDigits:0})}`,   icon: '🏆', index: 2 },
            { title: 'Lowest Day',      value: `€${summary.low.toLocaleString(undefined,{maximumFractionDigits:0})}`,    icon: '📉', index: 3 },
          ].map(k => (
            <div key={k.title} className="kpi-card animate-in" style={{ '--kpi-color': ['var(--primary)','var(--accent)','var(--success)','var(--accent2)'][k.index] }}>
              <div className="kpi-icon">{k.icon}</div>
              <div className="kpi-label">{k.title}</div>
              <div className="kpi-value" style={{ fontSize: '1.4rem' }}>{k.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Chart */}
      {forecastData && !loading && (
        <div className="card animate-in">
          <div className="card-header">
            <div>
              <div className="card-title">Prediction Results — Store {selectedStore}</div>
              <div className="card-subtitle">LSTM model · {days}-day horizon</div>
            </div>
            <span className="tag tag-success">✓ {forecastData.length} data points</span>
          </div>
          <div style={{ height: 380, marginTop: '1rem' }}>
            <Line options={CHART_OPTIONS} data={chartData} />
          </div>
        </div>
      )}

      {loading && (
        <div className="loader-wrap">
          <div className="loader" />
          <span className="loader-text">Generating forecast for Store {selectedStore}…</span>
        </div>
      )}
    </div>
  );
};

export default Forecast;
