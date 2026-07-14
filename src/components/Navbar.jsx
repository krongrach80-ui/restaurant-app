import React, { useState } from 'react';
import { Menu, X, ShoppingBag, User as UserIcon, LogOut, ChevronDown } from 'lucide-react';

export default function Navbar({ currentUser, cartCount, currentView, setView, toggleCart, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleNavClick = (view) => {
    setView(view);
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleLogoutClick = () => {
    onLogout();
    setView('home');
    setDropdownOpen(false);
  };

  return (
    <nav className="navbar-wrapper">
      <div className="navbar-container">
        {/* Brand Logo */}
        <div className="navbar-brand" onClick={() => handleNavClick('home')}>
          <span className="brand-star">✦</span>
          <span className="brand-font">L'Étoile Dorée</span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="navbar-links">
          <button 
            className={`nav-link-btn ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            หน้าแรก
          </button>
          <button 
            className={`nav-link-btn ${currentView === 'menu' ? 'active' : ''}`}
            onClick={() => handleNavClick('menu')}
          >
            เมนูอาหาร
          </button>
        </div>

        {/* Navigation Action Area */}
        <div className="navbar-actions">
          {/* Cart Trigger */}
          <button className="cart-trigger-btn" onClick={toggleCart} title="ดูตะกร้าสินค้า">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
          </button>

          {/* User Account / Login Actions */}
          {currentUser ? (
            <div className="user-profile-menu">
              <button 
                className="user-profile-trigger" 
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <UserIcon size={18} />
                <span className="username-txt">{currentUser.name}</span>
                <ChevronDown size={14} className={`arrow-icon ${dropdownOpen ? 'rotate' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="user-dropdown-panel glass-panel animate-scale-in">
                  <button onClick={() => handleNavClick('profile')} className="dropdown-item">
                    <UserIcon size={16} />
                    <span>ข้อมูลส่วนตัว</span>
                  </button>
                  <button onClick={handleLogoutClick} className="dropdown-item logout">
                    <LogOut size={16} />
                    <span>ออกจากระบบ</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-btn-group">
              <button className="btn btn-secondary nav-auth-btn" onClick={() => handleNavClick('login')}>
                เข้าสู่ระบบ
              </button>
              <button className="btn btn-primary nav-auth-btn" onClick={() => handleNavClick('register')}>
                สมัครสมาชิก
              </button>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button 
            className="mobile-menu-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-panel animate-fade-in">
          <button 
            className={`mobile-nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            หน้าแรก
          </button>
          <button 
            className={`mobile-nav-link ${currentView === 'menu' ? 'active' : ''}`}
            onClick={() => handleNavClick('menu')}
          >
            เมนูอาหาร
          </button>
          
          <hr className="mobile-drawer-divider" />

          {currentUser ? (
            <>
              <div className="mobile-user-info">
                <UserIcon size={18} />
                <span>{currentUser.name}</span>
              </div>
              <button 
                className={`mobile-nav-link ${currentView === 'profile' ? 'active' : ''}`}
                onClick={() => handleNavClick('profile')}
              >
                ข้อมูลส่วนตัว & ประวัติการสั่งซื้อ
              </button>
              <button className="mobile-nav-link logout-btn" onClick={handleLogoutClick}>
                <LogOut size={18} />
                <span>ออกจากระบบ</span>
              </button>
            </>
          ) : (
            <div className="mobile-auth-group">
              <button className="btn btn-secondary w-full" onClick={() => handleNavClick('login')}>
                เข้าสู่ระบบ
              </button>
              <button className="btn btn-primary w-full" onClick={() => handleNavClick('register')}>
                สมัครสมาชิก
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
