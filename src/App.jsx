import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCatalog from './components/ProductCatalog';
import ProductDetailPage from './components/ProductDetailPage';
import Model3DShowcase from './components/Model3DShowcase';
import ExportShowcase from './components/ExportShowcase';
import QuoteModal from './components/QuoteModal';
import Configurator from './components/Configurator';
import Footer from './components/Footer';
import { PRODUCTS } from './data/products';

// Keeps old shared links working
const RENAMED_PRODUCT_IDS = {
  'cricket-cage-hdpe': 'cricket-cage',
  'safety-industrial-fall-arrest': 'safety-industrial'
};

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'product'
  const [activeProductId, setActiveProductId] = useState('football-pro-5mm');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quotePrefilledData, setQuotePrefilledData] = useState(null);

  // Sync state with URL Hash for natural browser navigation (Back/Forward/Bookmarks)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        const hashId = hash.replace('#product/', '');
        const prodId = RENAMED_PRODUCT_IDS[hashId] || hashId;
        const exists = PRODUCTS.some(p => p.id === prodId);
        if (exists) {
          setActiveProductId(prodId);
          setCurrentView('product');
          return;
        }
      }
      // Otherwise default to home
      setCurrentView('home');
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToProduct = (productId) => {
    const exists = PRODUCTS.some(p => p.id === productId);
    if (exists) {
      window.location.hash = `#product/${productId}`;
      setActiveProductId(productId);
      setCurrentView('product');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToHome = () => {
    window.location.hash = '';
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCatalog = () => {
    if (currentView !== 'home') {
      window.location.hash = '';
      setCurrentView('home');
      setTimeout(() => {
        const catalogEl = document.getElementById('catalog');
        if (catalogEl) {
          catalogEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navigateToConfigurator = () => {
    if (currentView !== 'home') {
      window.location.hash = '';
      setCurrentView('home');
      setTimeout(() => {
        const configEl = document.getElementById('configurator');
        if (configEl) {
          configEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const configEl = document.getElementById('configurator');
      if (configEl) {
        configEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenQuote = (customData = null) => {
    setQuotePrefilledData(customData);
    setIsQuoteOpen(true);
  };

  const activeProduct = PRODUCTS.find(p => p.id === activeProductId) || PRODUCTS[0];

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-red-600 selection:text-white font-sans">
      
      {/* Global Navigation Bar */}
      <Navbar 
        onOpenQuote={() => handleOpenQuote()}
        onNavigateHome={navigateToHome}
        onNavigateCatalog={navigateToCatalog}
        onNavigateProduct={navigateToProduct}
        onNavigateConfigurator={navigateToConfigurator}
        currentView={currentView}
      />

      {/* Main Content Area */}
      <main>
        {currentView === 'home' ? (
          <>
            {/* 1. Hero Section with Net Physics Canvas (Dark) */}
            <HeroSection 
              onOpenQuote={() => handleOpenQuote()}
              onExploreCatalog={navigateToCatalog}
              onNavigateProduct={navigateToProduct}
            />

            {/* 2. Interactive Product Catalog (Bright White Alternate Section) */}
            <ProductCatalog 
              onNavigateToProduct={navigateToProduct}
              onOpenQuoteWithProduct={(prodData) => handleOpenQuote(prodData)}
            />

            {/* 3. Live Net Specification Configurator (Custom CAD & Twine Visualizer) */}
            <Configurator 
              onOpenQuoteWithSpec={(specData) => handleOpenQuote(specData)}
            />

            {/* 4. Global Manufacturing & Export Showcase (Original Dark Section) */}
            <ExportShowcase />
          </>
        ) : (
          /* Dedicated Product Page with Sport-Tailored Configurator */
          <ProductDetailPage 
            product={activeProduct}
            allProducts={PRODUCTS}
            onBackToCatalog={navigateToCatalog}
            onNavigateProduct={navigateToProduct}
            onOpenQuoteWithSpec={(specData) => handleOpenQuote(specData)}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer 
        onOpenQuote={() => handleOpenQuote()}
        onNavigateProduct={navigateToProduct}
        onNavigateHome={navigateToHome}
        onNavigateConfigurator={navigateToConfigurator}
      />

      {/* Quote Request Modal */}
      <QuoteModal 
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        prefilledData={quotePrefilledData}
      />

    </div>
  );
}

export default App;
