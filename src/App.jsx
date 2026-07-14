import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './components/Cart';
import { getMenu, getCurrentUser, logoutUser, createOrder, initDatabase } from './db/database';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import './App.css';

export default function App() {
  const [currentView, setView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Initialize DB and load session data on mount
  useEffect(() => {
    initDatabase();
    setMenuItems(getMenu());
    setCurrentUser(getCurrentUser());
    
    // Load persisted cart from localStorage
    const savedCart = localStorage.getItem('restaurant_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localstorage whenever it changes
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem('restaurant_cart', JSON.stringify(cartItems));
    } else {
      localStorage.removeItem('restaurant_cart');
    }
  }, [cartItems]);

  // Toast notification helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Cart operations
  const handleAddToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(i => i.id === item.id);
      if (existingItem) {
        showToast(`เพิ่มจำนวน ${item.nameTh} เป็น ${existingItem.quantity + 1} รายการ`, 'success');
        return prevItems.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      showToast(`เพิ่ม ${item.nameTh} ลงตะกร้าแล้ว`, 'success');
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      handleRemoveCartItem(itemId);
      return;
    }
    setCartItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity } : i));
  };

  const handleRemoveCartItem = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    setCartItems(prev => prev.filter(i => i.id !== itemId));
    if (item) {
      showToast(`ลบ ${item.nameTh} ออกจากตะกร้าแล้ว`, 'error');
    }
  };

  // Auth operations
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    showToast(`ยินดีต้อนรับคุณ ${user.name} เข้าสู่ระบบ`, 'success');
    setView('home');
  };

  const handleRegisterSuccess = (user) => {
    setCurrentUser(user);
    showToast(`ลงทะเบียนและเข้าสู่ระบบสำเร็จ ยินดีต้อนรับคุณ ${user.name}`, 'success');
    setView('home');
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    showToast('ออกจากระบบเรียบร้อยแล้ว', 'success');
  };

  // Checkout sequence
  const handleCheckout = (address, total) => {
    try {
      createOrder(currentUser.id, cartItems, total, address);
      setCartItems([]);
      setCartOpen(false);
      setView('profile');
      showToast('สั่งซื้ออาหารสำเร็จ! เรากำลังเตรียมอาหารให้คุณ', 'success');
    } catch (err) {
      showToast(err.message || 'เกิดข้อผิดพลาดในการสั่งซื้อ', 'error');
    }
  };

  // Count items total for Navbar badge
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Render Page views helper
  const renderView = () => {
    switch (currentView) {
      case 'menu':
        return <Menu menuItems={menuItems} onAddToCart={handleAddToCart} />;
      case 'login':
        return (
          <Login 
            onLoginSuccess={handleLoginSuccess} 
            onNavigateToRegister={() => setView('register')} 
          />
        );
      case 'register':
        return (
          <Register 
            onRegisterSuccess={handleRegisterSuccess} 
            onNavigateToLogin={() => setView('login')} 
          />
        );
      case 'profile':
        return <Profile currentUser={currentUser} />;
      case 'home':
      default:
        return (
          <Home 
            onBrowseMenu={() => setView('menu')} 
            onLogin={() => setView('login')} 
            isLoggedIn={!!currentUser} 
            menuItems={menuItems}
            onAddToCart={handleAddToCart}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar 
        currentUser={currentUser} 
        cartCount={totalCartCount} 
        currentView={currentView}
        setView={setView} 
        toggleCart={() => setCartOpen(!cartOpen)} 
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="main-content">
        {renderView()}
      </main>

      {/* Slide-out Cart Sidebar */}
      <Cart 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cartItems={cartItems} 
        onUpdateQuantity={handleUpdateCartQuantity} 
        onRemoveItem={handleRemoveCartItem} 
        currentUser={currentUser}
        onCheckout={handleCheckout}
        onNavigateToLogin={() => setView('login')}
      />

      {/* Global Toast Alerts */}
      {toast && (
        <div className={`toast ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}>
          {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-logo brand-font text-gold">✦ L'Étoile Dorée ✦</div>
          <div className="footer-links">
            <button className="btn-text" onClick={() => setView('home')}>หน้าแรก</button>
            <button className="btn-text" onClick={() => setView('menu')}>เมนูอาหาร</button>
            <button className="btn-text" onClick={() => setView('profile')}>ข้อมูลสมาชิก</button>
          </div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} L'Étoile Dorée Restaurant. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
