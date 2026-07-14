import React from 'react';
import heroImg from '../assets/hero.png';

export default function Hero({ onBrowseMenu, onLogin, isLoggedIn }) {
  return (
    <header className="hero-wrapper">
      <img src={heroImg} alt="Fine dining background" className="hero-background-image" />
      <div className="hero-overlay"></div>
      <div className="hero-content animate-fade-in">
        <h3 className="hero-subtitle">Premium French-Italian Fusion</h3>
        <h1 className="hero-title">L'Étoile Dorée</h1>
        <p className="hero-desc">
          สัมผัสประสบการณ์การรับประทานอาหารสุดพิเศษที่ผสมผสานระหว่างศิลปะการปรุงอาหารฝรั่งเศสและรสชาติอันเป็นเอกลักษณ์ของอิตาลี รังสรรค์โดยเชฟระดับมิชลินสตาร์ในบรรยากาศหรูหราคลาสสิก
        </p>
        <div className="hero-btn-group">
          <button className="btn btn-primary btn-lg" onClick={onBrowseMenu}>
            ดูเมนูอาหารทั้งหมด
          </button>
          {!isLoggedIn && (
            <button className="btn btn-secondary btn-lg" onClick={onLogin}>
              เข้าสู่ระบบสมาชิก
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
