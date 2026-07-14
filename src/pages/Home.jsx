import React from 'react';
import Hero from '../components/Hero';
import MenuCard from '../components/MenuCard';
import { Clock, MapPin, Award, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Home({ onBrowseMenu, onLogin, isLoggedIn, menuItems, onAddToCart }) {
  // Take 3 popular/chef recommended items for highlights
  const specialRecommendations = menuItems
    .filter(item => item.tags.includes('Chef Recommended') || item.tags.includes('Best Seller'))
    .slice(0, 3);

  return (
    <div className="home-page-container">
      {/* Hero Header */}
      <Hero 
        onBrowseMenu={onBrowseMenu} 
        onLogin={onLogin} 
        isLoggedIn={isLoggedIn} 
      />

      {/* Featured Specials Section */}
      <section className="home-section container">
        <div className="section-header">
          <h4 className="section-subtitle">เมนูแนะนำ</h4>
          <h2 className="section-title">เมนูพิเศษรังสรรค์โดยเชฟ</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            ลิ้มลองอาหารจานพิเศษที่ได้รับความนิยมสูงสุด รังสรรค์ด้วยวัตถุดิบนำเข้าชั้นดีและขั้นตอนการปรุงที่ใส่ใจในทุกรายละเอียด
          </p>
        </div>

        <div className="menu-grid">
          {specialRecommendations.map(item => (
            <MenuCard 
              key={item.id} 
              item={item} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      </section>

      {/* Brand Value Propositions */}
      <section className="home-section" style={{ background: 'var(--bg-darker)' }}>
        <div className="container">
          <div className="section-header">
            <h4 className="section-subtitle">ทำไมต้องเลือกเรา</h4>
            <h2 className="section-title">มาตรฐานแห่งความหรูหรา</h2>
          </div>
          
          <div className="info-cards-grid">
            <div className="info-card glass-panel animate-scale-in">
              <Award size={36} className="info-card-icon" />
              <h3>คุณภาพระดับ 5 ดาว</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                วัตถุดิบทุกชนิดถูกคัดสรรมาเป็นอย่างดีจากแหล่งกำเนิดที่ดีที่สุดทั่วโลก เพื่อรสชาติอาหารที่ยอดเยี่ยมที่สุด
              </p>
            </div>
            
            <div className="info-card glass-panel animate-scale-in">
              <ShieldCheck size={36} className="info-card-icon" />
              <h3>สะอาด ปลอดภัย ไร้กังวล</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                ครัวระดับมาตรฐานสากล พร้อมสุขอนามัยที่เข้มงวดในทุกขั้นตอนการปรุงและบรรจุภัณฑ์ที่ปิดมิดชิด
              </p>
            </div>
            
            <div className="info-card glass-panel animate-scale-in">
              <HeartHandshake size={36} className="info-card-icon" />
              <h3>บริการอันอบอุ่นและประทับใจ</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                ทีมงานของเราพร้อมดูแลคุณด้วยหัวใจการบริการ ไม่ว่าจะเป็นการทานที่ร้านหรือบริการส่งตรงถึงบ้าน
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-section container">
        <div className="section-header">
          <h4 className="section-subtitle">รีวิวจากลูกค้า</h4>
          <h2 className="section-title">เสียงตอบรับจากผู้ใช้บริการ</h2>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card glass-panel-gold">
            <p className="testimonial-quote">
              "มันฝรั่งทอดทรัฟเฟิลหอมมากค่ะ และสเต็กริบอายแองกัสมีความสุกที่พอดีตามที่สั่งเป๊ะ เนื้อนุ่มชุ่มฉ่ำละลายในปาก คุ้มราคามากๆ ค่ะ!"
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">ณ</div>
              <div>
                <h4 className="testimonial-name">คุณ ณิชาภัทร ส.</h4>
                <span className="badge badge-gold">Verified Customer</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card glass-panel-gold">
            <p className="testimonial-quote">
              "พาสต้าล็อบสเตอร์รสชาติเข้มข้นจัดจ้านสะใจคนไทยมากครับ วัตถุดิบสดมาก เนื้อล็อบสเตอร์เด้งหวาน บริการจัดส่งก็รวดเร็ว สุภาพประทับใจมากครับ"
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">ก</div>
              <div>
                <h4 className="testimonial-name">คุณ กิตติพงษ์ ร.</h4>
                <span className="badge badge-gold">Verified Customer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info: Opening Hours & Location */}
      <section className="home-section" style={{ background: 'var(--bg-darker)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container info-cards-grid">
          <div className="info-card">
            <Clock size={28} className="text-gold" />
            <h3 className="brand-font">เวลาทำการ</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              เปิดบริการทุกวันจันทร์ - อาทิตย์<br />
              เวลา 11:00 น. - 22:00 น. (รับออเดอร์สุดท้าย 21:30 น.)
            </p>
          </div>

          <div className="info-card">
            <MapPin size={28} className="text-gold" />
            <h3 className="brand-font">สถานที่ตั้งร้าน</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              เลขที่ 123 ซอยสุขุมวิท 21 (อโศก)<br />
              แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพมหานคร 10110
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
