import React from 'react';
import KPIWidget from './components/KPIWidget';
import TrendChart from './components/TrendChart';
import PatientTable from './components/PatientTable';
import mockData from './mockData';

export default function App() {
  const { kpis, trends, patients } = mockData;

  return (
    <div className="app">
      <header className="header">
        <h1>LifeSense Dashboard</h1>
      </header>

      <section className="kpi-row">
        <KPIWidget title="Current Inpatients" value={kpis.inpatients} />
        <KPIWidget title="ICU Occupancy (%)" value={`${kpis.icu_occupancy}%`} />
        <KPIWidget title="Avg. LOS (days)" value={kpis.alos} />
        <KPIWidget title="30d Readmission Rate" value={`${kpis.readmission_rate}%`} />
      </section>

      <section className="content-grid">
        <TrendChart title="Admissions Last 30 Days" series={trends.admissions} />
        <PatientTable patients={patients} />
      </section>

      <footer className="footer">
        &copy; 2025 LifeSense Dashboard — Frontend Only
      </footer>
    </div>
  );
}
