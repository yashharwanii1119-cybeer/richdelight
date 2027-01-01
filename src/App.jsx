import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from './data/products';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import HeritageSection from './components/HeritageSection';
import GiftingSection from './components/GiftingSection';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import CheckoutModal from './components/CheckoutModal';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import StickyCartBar from './components/StickyCartBar';
import PolicyPage, { POLICY_LINKS } from './pages/PolicyPage';
import Footer from './components/Footer';

const VALID_POLICY_IDS = new Set(POLICY_LINKS.map((p) => p.id));

function getPolicyFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return VALID_POLICY_IDS.has(hash) ? hash : null;
}

function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [activePolicy, setActivePolicy] = useState(getPolicyFromHash);
  const [toastMessage, setToastMessage] = useState(null);
  const [quickViewState, setQuickViewState] = useState({
    product: null,
    variant: null,
  });

  useEffect(() => {
    const handleHashChange = () => {
      setActivePolicy(getPolicyFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenPolicy = (policyId) => {
    window.location.hash = `#/${policyId}`;
    setActivePolicy(policyId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToStore = () => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActivePolicy(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const {
    cart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    totalCount,
    subtotal,
  } = useCart();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.origin.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleAddToCart = (product, variant) => {
    addToCart(product, variant);
    showToast(`Added ${variant.weight} ${product.name} to cart`);
    setIsCartOpen(true);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePaymentSuccess = (orderDetails) => {
    clearCart();
    setIsCheckoutOpen(false);
    setConfirmedOrder(orderDetails);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5F0] text-[#2A1912]">
      <Navbar
        cartCount={totalCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {activePolicy ? (
          <PolicyPage
            policyId={activePolicy}
            onSelectPolicy={handleOpenPolicy}
            onBackToStore={handleBackToStore}
          />
        ) : (
          <>
            <Hero
              onOpenCart={() => setIsCartOpen(true)}
              onAddToast={showToast}
            />

            <ProductGrid
              products={filteredProducts}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onQuickView={(product, variant) =>
                setQuickViewState({ product, variant })
              }
            />

            <HeritageSection />

            <GiftingSection />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={(cat) => {
          handleBackToStore();
          setSelectedCategory(cat);
        }}
        onOpenPolicy={handleOpenPolicy}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <QuickViewModal
        product={quickViewState.product}
        initialVariant={quickViewState.variant}
        onClose={() => setQuickViewState({ product: null, variant: null })}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        subtotal={subtotal}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <OrderConfirmationModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
      />

      {!activePolicy && (
        <StickyCartBar onCheckout={handleProceedToCheckout} />
      )}

      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 bg-[#2A1912] text-[#FAF5F0] border border-[#D97706]/40 px-4 py-2.5 rounded-full shadow-lg text-xs font-medium tracking-wide animate-fade-in">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}
