import { useState } from 'react'
import Login from './Login'
import Dashboard from './Dashboard'
import Reports from './Reports'
import EnergyDashboard from './EnergyDashboard'
import SalaSport from './SalaSport'
import './App.css'

function App() {
  const [user, setUser] = useState({ name: 'student', email: 'student@student.com' }); // Mock user
  const [currentView, setCurrentView] = useState('energy-dashboard'); // Start direct la dashboard
  const [currentSala, setCurrentSala] = useState(null);
  const [salaData, setSalaData] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentView('energy-dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  const handleNavigateToSala = (salaId, data) => {
    setCurrentSala(salaId);
    setSalaData(data);
    setCurrentView('sala-detail');
  };

  const handleBackToDashboard = () => {
    setCurrentView('energy-dashboard');
    setCurrentSala(null);
    setSalaData(null);
  };

  return (
    <>
      {currentView === 'login' && (
        <Login onLogin={handleLogin} />
      )}
      {currentView === 'energy-dashboard' && user && (
        <EnergyDashboard 
          user={user} 
          onLogout={handleLogout}
          onNavigateToSala={handleNavigateToSala} 
        />
      )}
      {currentView === 'dashboard' && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
      {currentView === 'reports' && user && (
        <Reports user={user} onLogout={handleLogout} />
      )}
      {currentView === 'sala-detail' && currentSala && user && (
        <SalaSport 
          onBack={handleBackToDashboard} 
          salaId={currentSala} 
          salaData={salaData} 
        />
      )}
    </>
  )
}

export default App
