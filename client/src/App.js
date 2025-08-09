import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ProviderDashboard } from './components/ProviderDashboard';
import { SearchPage } from './components/SearchPage';
import { ProviderProfile } from './components/ProviderProfile';
import { ChatPage } from './components/ChatPage';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');
  const { user, userType, logout, isAuthenticated } = useAuth();

  const navigateTo = (page, data = {}) => {
    setCurrentPage(page);
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('landing');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'auth':
        return <AuthPage onNavigate={navigateTo} />;
      case 'customer-dashboard':
        return <CustomerDashboard user={user} onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'provider-dashboard':
        return <ProviderDashboard user={user} onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'search':
        return <SearchPage user={user} userType={userType} onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'provider-profile':
        return <ProviderProfile user={user} userType={userType} onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'chat':
        return <ChatPage user={user} userType={userType} onNavigate={navigateTo} onLogout={handleLogout} />;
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

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
