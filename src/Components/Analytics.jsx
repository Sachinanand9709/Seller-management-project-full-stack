import React, { useState } from 'react';
import './Analytics.css';

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const salesData = [42, 58, 51, 78, 95, 83, 104, 121, 99, 132, 148, 160];
const reviewsData = [12, 20, 18, 27, 31, 29, 38, 42, 36, 48, 55, 60];

function BarChart({ data, label, color }) {
  const max = Math.max(...data);
  return (
    <div className="chart-wrap">
      <div className="chart-label">{label}</div>
      <div className="bar-chart">
        {data.map((val, i) => (
          <div key={i} className="bar-col">
            <div className="bar-val">{val}</div>
            <div className="bar" style={{ height: `${(val / max) * 100}%`, background: color }} title={`${months[i]}: ${val}`} />
            <div className="bar-month">{months[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const categoryShare = [
  { name: 'Electronics', pct: 35, color: '#00c896' },
  { name: 'Clothing', pct: 22, color: '#7c3aed' },
  { name: 'Home', pct: 18, color: '#0ea5e9' },
  { name: 'Food', pct: 15, color: '#fbbf24' },
  { name: 'Books', pct: 10, color: '#f472b6' },
];

function Analytics() {
  const [period, setPeriod] = useState('year');

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <h1 className="analytics-title">📈 Analytics</h1>
          <p className="analytics-sub">Platform performance overview</p>
        </div>
        <div className="period-toggle">
          {['week','month','year'].map(p => (
            <button key={p} className={`period-btn ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="kpi-row">
        {[
          { label: 'Total Revenue', value: '₹42.8L', icon: '💰', trend: '+18%' },
          { label: 'New Sellers', value: '284', icon: '🏪', trend: '+9%' },
          { label: 'Avg Order Value', value: '₹1,240', icon: '🛒', trend: '+5%' },
          { label: 'Customer Satisfaction', value: '94%', icon: '😊', trend: '+2%' },
        ].map((k, i) => (
          <div className="kpi-card" key={i}>
            <span className="kpi-icon">{k.icon}</span>
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-trend">↑ {k.trend}</div>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="chart-card big">
          <BarChart data={salesData} label="Monthly Sales (Units)" color="linear-gradient(180deg,#00c896,#00a878)" />
        </div>
        <div className="chart-card big">
          <BarChart data={reviewsData} label="Reviews Submitted" color="linear-gradient(180deg,#7c3aed,#6d28d9)" />
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-label">Category Distribution</div>
          <div className="cat-dist">
            {categoryShare.map((c, i) => (
              <div key={i} className="cat-dist-row">
                <div className="cat-dist-info">
                  <div className="cat-dot" style={{ background: c.color }} />
                  <span>{c.name}</span>
                </div>
                <div className="cat-dist-bar-wrap">
                  <div className="cat-dist-bar" style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
                <span className="cat-dist-pct">{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-label">Rating Distribution</div>
          <div className="cat-dist">
            {[5,4,3,2,1].map(n => {
              const pct = [45, 30, 14, 7, 4][5 - n];
              return (
                <div key={n} className="cat-dist-row">
                  <div className="cat-dist-info" style={{ minWidth: 30 }}>
                    <span style={{ color: '#fbbf24', fontSize: 13 }}>{n}★</span>
                  </div>
                  <div className="cat-dist-bar-wrap">
                    <div className="cat-dist-bar" style={{ width: `${pct}%`, background: `linear-gradient(90deg,#fbbf24,#f59e0b)` }} />
                  </div>
                  <span className="cat-dist-pct">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
