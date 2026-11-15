import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { ExploreModal } from './components/ExploreModal';
import { ThreeLinesListingMenu } from './components/ThreeLinesListingMenu';
import { SignInModal } from './components/SignInModal';
import { LandingPage } from './pages/LandingPage';
import { StallsPage } from './pages/StallsPage';
import { StallDetailPage } from './pages/StallDetailPage';
import { VendorPortal } from './pages/VendorPortal';
import { StudentProfilePage } from './pages/StudentProfilePage';
import { OrdersPage } from './pages/OrdersPage';

function AppContent() {
  const { 
    currentRoute, 
    navigate,
    isExploreOpen, 
    setIsExploreOpen,
    isMenuOpen,
    setIsMenuOpen,
    isSignInOpen,
    setIsSignInOpen
  } = useApp();

  const renderCurrentPage = () => {
    // Normalise route by removing trailing slashes
    const route = currentRoute === '/' ? '/' : currentRoute.replace(/\/$/, '');

    if (route === '' || route === '/') {
      return <LandingPage />;
    }
    if (route === '/student' || route === '/stalls') {
      return <StallsPage />;
    }
    if (route === '/student/profile') {
      return <StudentProfilePage />;
    }
    if (route === '/orders' || route === '/student/orders') {
      return <OrdersPage />;
    }
    if (route.startsWith('/student/')) {
      const stallId = route.replace('/student/', '');
      return <StallDetailPage stallId={stallId} />;
    }
    if (route.startsWith('/stalls/')) {
      const stallId = route.replace('/stalls/', '');
      return <StallDetailPage stallId={stallId} />;
    }
    if (route === '/vendor' || route.startsWith('/vendor/')) {
      return <VendorPortal />;
    }
    if (route === '/signin' || route === '/login') {
      return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
          <SignInModal isOpen={true} isStandalonePage={true} onClose={() => navigate('/')} />
        </div>
      );
    }
    return <LandingPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 transition-colors relative">
      <Navbar />
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      
      {/* Footer only rendered on subpages to keep landing page completely free of excessive scrolling */}
      {currentRoute !== '/' && currentRoute !== '' && <Footer />}

      {/* 3-Lines Listing Menu Drawer */}
      <ThreeLinesListingMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Explore Restaurants Modal Dialog */}
      <ExploreModal isOpen={isExploreOpen} onClose={() => setIsExploreOpen(false)} />

      {/* Sign In Dialog */}
      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />

      {/* Active Order Tracker */}
      <OrderTrackerModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
