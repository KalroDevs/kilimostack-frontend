import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import TopBar from './components/Layout/TopBar';
import Navbar from './components/Layout/Navbar';
import FarmerNavbar from './components/Layout/FarmerNavbar';
import FarmerDashboard from './components/FarmerDashboard/FarmerDashboard';
import FarmerIdentity from './components/FarmerIdentity/FarmerIdentity';
import ConsentManager from './components/ConsentManager/ConsentManager';
import Analytics from './components/Analytics/Analytics';
import Support from './components/Support/Support';
import Hero from './components/Hero/Hero';
import PillarsGrid from './components/Pillars/PillarsGrid';
import SmartTools from './components/Tools/SmartTools';
import KPICards from './components/Dashboard/KPICards';
import AdoptionChart from './components/Dashboard/AdoptionChart';
import PartnersSection from './components/Partners/PartnersSection';
import FeatureCards from './components/Features/FeatureCards';
import CTASection from './components/CTA/CTASection';
import Footer from './components/Layout/Footer';
import AuthModal from './components/Modal/AuthModal';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import useModal from './hooks/useModal';
import NotFound from './components/NotFound/NotFound';

function App() {
  // State management
  const [farmerCount, setFarmerCount] = useState(2870); // in thousands
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Use custom modal hook
  const modal = useModal(false);
  
  // Check for existing session on mount
  useEffect(() => {
    const savedSession = localStorage.getItem('kilimoStackSession');
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession);
        if (session.isLoggedIn && session.expiry > Date.now()) {
          setIsLoggedIn(true);
          setUserData(session.userData);
        } else {
          localStorage.removeItem('kilimoStackSession');
        }
      } catch (error) {
        console.error('Error parsing session:', error);
        localStorage.removeItem('kilimoStackSession');
      }
    }
  }, []);
  
  // Save session to localStorage when login state changes
  useEffect(() => {
    if (isLoggedIn && userData) {
      const session = {
        isLoggedIn: true,
        userData: userData,
        expiry: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
      };
      localStorage.setItem('kilimoStackSession', JSON.stringify(session));
      
      // Navigate to dashboard after login
      if (location.pathname === '/' || location.pathname === '/login') {
        navigate('/farmer/dashboard');
      }
    } else if (!isLoggedIn) {
      localStorage.removeItem('kilimoStackSession');
    }
  }, [isLoggedIn, userData, navigate, location]);
  
  // Handle login
  const handleLogin = (userInfo) => {
    setIsLoggedIn(true);
    setUserData(userInfo || {
      name: 'John Mwangi',
      email: 'john.mwangi@example.com',
      farmerId: 'KE-001-2345-6789',
      phone: '+254 712 345 678'
    });
    modal.closeModal();
  };
  
  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    navigate('/');
    alert('Logged out successfully. Come back soon!');
  };
  
  // Handle growth simulation
  const handleGrowthSimulation = () => {
    const inc = Math.floor(Math.random() * 150) + 30;
    setFarmerCount(prev => prev + inc);
    return inc;
  };
  
  return (
    <div className="container">
      {/* Top Bar - Always visible */}
      <TopBar />
      
      {/* Main Navigation */}
      <Navbar 
        onLoginClick={() => modal.openModal('login')} 
        onRegisterClick={() => modal.openModal('register')}
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
        userData={userData}
      />
      
      {/* Main Content with Routes */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <>
            <Hero />
            <PillarsGrid />
            <SmartTools />
            <KPICards 
              farmerCount={farmerCount} 
              onGrowthSimulate={handleGrowthSimulation} 
            />
            <AdoptionChart farmerCount={farmerCount} />
            <PartnersSection />
            <FeatureCards />
            <CTASection />
          </>
        } />
        
        {/* Protected Farmer Routes */}
        <Route path="/farmer" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <>
              <FarmerNavbar 
                activeTab="dashboard" 
                onTabChange={(tab) => navigate(`/farmer/${tab}`)}
                userData={userData}
              />
              <FarmerDashboard userData={userData} />
            </>
          </ProtectedRoute>
        } />
        
        <Route path="/farmer/dashboard" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <>
              <FarmerNavbar 
                activeTab="dashboard" 
                onTabChange={(tab) => navigate(`/farmer/${tab}`)}
                userData={userData}
              />
              <FarmerDashboard userData={userData} />
            </>
          </ProtectedRoute>
        } />
        
        <Route path="/farmer/identity" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <>
              <FarmerNavbar 
                activeTab="identity" 
                onTabChange={(tab) => navigate(`/farmer/${tab}`)}
                userData={userData}
              />
              <FarmerIdentity userData={userData} />
            </>
          </ProtectedRoute>
        } />
        
        <Route path="/farmer/consent" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <>
              <FarmerNavbar 
                activeTab="consent" 
                onTabChange={(tab) => navigate(`/farmer/${tab}`)}
                userData={userData}
              />
              <ConsentManager userData={userData} />
            </>
          </ProtectedRoute>
        } />
        
        <Route path="/farmer/analytics" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <>
              <FarmerNavbar 
                activeTab="analytics" 
                onTabChange={(tab) => navigate(`/farmer/${tab}`)}
                userData={userData}
              />
              <Analytics userData={userData} />
            </>
          </ProtectedRoute>
        } />
        
        <Route path="/farmer/support" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <>
              <FarmerNavbar 
                activeTab="support" 
                onTabChange={(tab) => navigate(`/farmer/${tab}`)}
                userData={userData}
              />
              <Support userData={userData} />
            </>
          </ProtectedRoute>
        } />
        
        {/* Catch-all route - redirect to home */}
        {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      {/* Footer */}
      <Footer />
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={modal.isOpen}
        onClose={modal.closeModal}
        initialMode={modal.modalData || 'login'}
        onLoginSuccess={handleLogin}
        animation={modal.animation}
      />
    </div>
  );
}

export default App;