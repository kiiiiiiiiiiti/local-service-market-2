import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ProviderDashboard } from './components/ProviderDashboard';
import { SearchPage } from './components/SearchPage';
import { ProviderProfile } from './components/ProviderProfile';
import { ChatPage } from './components/ChatPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'customer' or 'provider'

  const navigateTo = (page, data = {}) => {
    setCurrentPage(page);
    if (data.user) {
      setUser(data.user);
      setUserType(data.userType);
    }
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    setCurrentPage('landing');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'auth':
        return <AuthPage onNavigate={navigateTo} />;
      case 'customer-dashboard':
        return <CustomerDashboard user={user} onNavigate={navigateTo} onLogout={logout} />;
      case 'provider-dashboard':
        return <ProviderDashboard user={user} onNavigate={navigateTo} onLogout={logout} />;
      case 'search':
        return <SearchPage user={user} userType={userType} onNavigate={navigateTo} onLogout={logout} />;
      case 'provider-profile':
        return <ProviderProfile user={user} userType={userType} onNavigate={navigateTo} onLogout={logout} />;
      case 'chat':
        return <ChatPage user={user} userType={userType} onNavigate={navigateTo} onLogout={logout} />;
      default:
        return <LandingPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentPage()}
    </div>
  );
}