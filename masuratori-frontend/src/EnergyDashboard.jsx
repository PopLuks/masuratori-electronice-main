import { useState, useEffect } from 'react';
import Axios from 'axios';
import { generateGeneralReport } from './utils/pdfGenerator';
import './EnergyDashboard.css';

function EnergyDashboard({ user, onLogout, onNavigateToSala }) {
  const [deviceData, setDeviceData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeviceData = async () => {
      try {
        const response = await Axios.get('http://localhost:5000/api/device-data');
        setDeviceData(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching device data:', error);
        setLoading(false);
      }
    };

    fetchDeviceData();
    const interval = setInterval(fetchDeviceData, 5000);

    return () => clearInterval(interval);
  }, []);

  // Mapare date la sali - în funcție de datele reale de la device
  const getSalaData = (multiplier = 1, tempOffset = 0, humOffset = 0) => ({
    consum: deviceData?.data?.energy_import ? (deviceData.data.energy_import * multiplier).toFixed(2) : '0.00',
    temperatura: deviceData?.data?.active_power ? ((deviceData.data.active_power / 100) + tempOffset).toFixed(1) : '33.5',
    umiditate: deviceData?.data?.frequency ? ((deviceData.data.frequency - 10) + humOffset).toFixed(2) : '42.08',
  });

  const salaData = {
    salaSport: getSalaData(1, 0, 0),
    corpA: getSalaData(1.18, 1.2, 8.97),
    corpB: getSalaData(2.2, -1.7, 7.92),
    aula1: getSalaData(0.34, 0.7, 8.97),
    aula2: getSalaData(0.37, 0.2, 14.64),
  };

  const handleGenerateReport = () => {
    const sali = [
      { id: 'sala-sport', name: 'SALA SPORT', ...salaData.salaSport },
      { id: 'corp-a', name: 'CORP A', ...salaData.corpA },
      { id: 'corp-b', name: 'CORP B', ...salaData.corpB },
      { id: 'aula-1', name: 'AULA 1', ...salaData.aula1 },
      { id: 'aula-2', name: 'AULA 2', ...salaData.aula2 },
    ];
    generateGeneralReport(sali);
  };

  return (
    <div className="energy-dashboard">
      {/* Sidebar */}
      <aside className="sidebar-left">
        <div className="sidebar-section">
          <h2 className="sidebar-title">Sala Sport</h2>
          <button className="sidebar-btn" onClick={handleGenerateReport}>Rapoarte</button>
        </div>

        <div className="sidebar-profile">
          <div className="profile-icon">{user?.name?.charAt(0).toUpperCase() || 'S'}</div>
          <div className="profile-info">
            <span className="profile-name">{user?.name || 'student'}</span>
            <span className="profile-email">{user?.email || 'student@student.com'}</span>
          </div>
          <div className="profile-actions">
            <button className="profile-action-btn" title="View Profile">👁️ View Profile</button>
            <button className="profile-action-btn" title="Edit Profile">✏️ Edit Profile</button>
            <button className="profile-action-btn" title="Change Profile">👤 Change Profile</button>
          </div>
          <button className="logout-btn" onClick={onLogout}>🚪 Log Out</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <div className="dashboard-top-section">
          <h1 className="dashboard-main-title">Energy Management</h1>
          <button className="report-btn-header" onClick={handleGenerateReport}>
            Raport
          </button>
        </div>

        {/* Content Grid */}
        <div className="content-wrapper">
          {/* Left Section - Energy Cards and Consumption */}
          <section className="energy-section">
            {/* Energy Cards Grid */}
            <div className="energy-cards-container">
              <div className="energy-card">
                <h3 className="card-title">SALA SPORT</h3>
                <button className="status-btn">Open</button>
              </div>

              <div className="energy-card">
                <h3 className="card-title">CORP A</h3>
                <button className="status-btn">Open</button>
              </div>

              <div className="energy-card">
                <h3 className="card-title">CORP B</h3>
                <button className="status-btn">Open</button>
              </div>

              <div className="energy-card">
                <h3 className="card-title">AULA 1</h3>
                <button className="status-btn">Open</button>
              </div>

              <div className="energy-card">
                <h3 className="card-title">AULA 2</h3>
                <button className="status-btn">Open</button>
              </div>
            </div>

            {/* Consumption Values */}
            <div className="consumption-section">
              <h2 className="consumption-title">Consum Energie</h2>
              
              <div className="consumption-grid">
                <div className="consumption-item">
                  <h4 className="consumption-label">Sala Sport</h4>
                  <div className="consumption-value">
                    <span className="value-number">{salaData.salaSport.consum}</span>
                    <span className="value-unit">kWh</span>
                  </div>
                </div>

                <div className="consumption-item">
                  <h4 className="consumption-label">Corp A</h4>
                  <div className="consumption-value">
                    <span className="value-number">{salaData.corpA.consum}</span>
                    <span className="value-unit">kWh</span>
                  </div>
                </div>

                <div className="consumption-item">
                  <h4 className="consumption-label">Corp B</h4>
                  <div className="consumption-value">
                    <span className="value-number">{salaData.corpB.consum}</span>
                    <span className="value-unit">kWh</span>
                  </div>
                </div>

                <div className="consumption-item">
                  <h4 className="consumption-label">AULA 1</h4>
                  <div className="consumption-value">
                    <span className="value-number">{salaData.aula1.consum}</span>
                    <span className="value-unit">kWh</span>
                  </div>
                </div>

                <div className="consumption-item">
                  <h4 className="consumption-label">AULA 2</h4>
                  <div className="consumption-value">
                    <span className="value-number">{salaData.aula2.consum}</span>
                    <span className="value-unit">kWh</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right Section - Environmental Data */}
          <aside className="environmental-panel">
            <div className="env-item">
              <h3>TEMPERATURA EXTERIOARĂ</h3>
              <div className="env-value-box">
                <span className="env-big-value">{salaData.salaSport.temperatura}</span>
                <span className="env-unit">°C</span>
              </div>
            </div>

            <div className="env-item">
              <h3>UMIDITATE EXTERIOARĂ</h3>
              <div className="env-value-box">
                <span className="env-big-value">{salaData.salaSport.umiditate}</span>
                <span className="env-unit">%</span>
              </div>
            </div>

            <div className="env-item">
              <h3>UMIDITATE AULA 1</h3>
              <div className="env-value-box">
                <span className="env-big-value">{salaData.aula1.umiditate}</span>
                <span className="env-unit">%</span>
              </div>
            </div>

            <div className="env-item">
              <h3>UMIDITATE AULA 1</h3>
              <div className="env-value-box">
                <span className="env-big-value">{salaData.aula2.umiditate}</span>
                <span className="env-unit">%</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default EnergyDashboard;
