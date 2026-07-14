import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, CreditCard, MapPin } from 'lucide-react';

export default function Cart({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  currentUser, 
  onCheckout,
  onNavigateToLogin
}) {
  const [address, setAddress] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    
    if (couponCode.toUpperCase() === 'ETOILE10') {
      setDiscount(0.10); // 10% off
      setCouponSuccess('적용 완료! ส่วนลด 10% ถูกใช้แล้ว');
    } else if (couponCode.trim() === '') {
      setDiscount(0);
    } else {
      setDiscount(0);
      setCouponError('รหัสคูปองไม่ถูกต้อง');
    }
  };

  const discountAmount = subtotal * discount;
  const deliveryFee = subtotal > 0 ? 50 : 0;
  const total = subtotal - discountAmount + deliveryFee;

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setCheckoutError('');

    if (!currentUser) {
      setCheckoutError('กรุณาเข้าสู่ระบบก่อนสั่งซื้ออาหาร');
      return;
    }

    if (cartItems.length === 0) {
      setCheckoutError('ไม่มีสินค้าในตะกร้า');
      return;
    }

    if (!address.trim()) {
      setCheckoutError('กรุณากรอกที่อยู่สำหรับจัดส่ง');
      return;
    }

    // Call checkout trigger
    onCheckout(address, total);
    setAddress('');
    setCouponCode('');
    setDiscount(0);
    setCouponSuccess('');
  };

  return (
    <>
      {/* Background overlay */}
      <div className="cart-overlay" onClick={onClose}></div>
      
      {/* Sliding sidebar panel */}
      <div className="cart-sidebar">
        <div className="cart-header">
          <div className="cart-header-title">
            <ShoppingBag size={22} className="text-gold" />
            <h3 className="brand-font">ตะกร้าของคุณ</h3>
            <span className="badge badge-gold">{cartItems.length} รายการ</span>
          </div>
          <button className="close-cart-btn" onClick={onClose} title="ปิดตะกร้า">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable items */}
        <div className="cart-items-container">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <ShoppingBag size={48} className="text-gold" style={{ opacity: 0.5 }} />
              <p>ไม่มีสินค้าในตะกร้าของคุณในขณะนี้</p>
              <button className="btn btn-secondary" onClick={onClose}>
                เลือกดูเมนูอาหาร
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const imageMap = {
                truffle_fries: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=150&q=80",
                salmon_carpaccio: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80",
                bruschetta: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=150&q=80",
                ribeye_steak: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=150&q=80",
                lobster_pasta: "https://images.unsplash.com/photo-1563379971899-660589a01cf3?auto=format&fit=crop&w=150&q=80",
                grilled_salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=150&q=80",
                risotto: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=150&q=80",
                lava_cake: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=150&q=80",
                creme_brulee: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=150&q=80",
                tiramisu: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=150&q=80",
                mocktail: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=150&q=80",
                matcha: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=150&q=80"
              };
              const itemImg = imageMap[item.image] || "https://images.unsplash.com/photo-149514740007a-f8a5393ad14f?auto=format&fit=crop&w=150&q=80";

              return (
                <div key={item.id} className="cart-item-card">
                  <img src={itemImg} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-details">
                    <div>
                      <h4 className="cart-item-name">{item.nameTh}</h4>
                      <p className="cart-item-price">{item.price} THB</p>
                    </div>
                    <div className="cart-item-actions">
                      <div className="quantity-control">
                        <button 
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="qty-num">{item.quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="remove-item-btn" 
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <Trash2 size={14} />
                        <span>ลบ</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Area with summaries */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary-row">
              <span>ยอดรวมค่าอาหาร</span>
              <span>{subtotal.toLocaleString()} THB</span>
            </div>

            {/* Coupon Promo Box */}
            <div className="form-group flex" style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="โค้ดส่วนลด (เช่น ETOILE10)" 
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                style={{ flexGrow: 1, padding: '8px 12px', fontSize: '0.85rem' }}
              />
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={handleApplyCoupon}
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}
              >
                ใช้โค้ด
              </button>
            </div>
            {couponError && <p className="form-error" style={{ marginBottom: '10px' }}>{couponError}</p>}
            {couponSuccess && <p className="badge badge-green" style={{ marginBottom: '10px', display: 'block', textAlign: 'center' }}>{couponSuccess}</p>}

            {discount > 0 && (
              <div className="cart-summary-row" style={{ color: '#28a745' }}>
                <span>ส่วนลด (10%)</span>
                <span>-{discountAmount.toLocaleString()} THB</span>
              </div>
            )}

            <div className="cart-summary-row">
              <span>ค่าบริการจัดส่ง</span>
              <span>{deliveryFee} THB</span>
            </div>

            <div className="cart-summary-row cart-summary-total">
              <span>ยอดชำระสุทธิ</span>
              <span className="text-gold">{total.toLocaleString()} THB</span>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="cart-checkout-box">
              {/* Delivery Address Input */}
              <div className="form-group checkout-address-input">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} className="text-gold" />
                  <span>ที่อยู่สำหรับจัดส่งอาหาร</span>
                </label>
                <textarea 
                  className="form-input" 
                  rows="2"
                  placeholder="กรอกชื่อผู้รับ เบอร์โทรศัพท์ และที่อยู่โดยละเอียด..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{ resize: 'none', fontSize: '0.9rem' }}
                  required
                />
              </div>

              {checkoutError && (
                <div className="form-error" style={{ marginBottom: '15px', justifyContent: 'center' }}>
                  <span>{checkoutError}</span>
                  {!currentUser && (
                    <button 
                      type="button" 
                      className="auth-link" 
                      onClick={() => {
                        onClose();
                        onNavigateToLogin();
                      }}
                      style={{ background: 'none', border: 'none', padding: 0, marginLeft: '5px' }}
                    >
                      เข้าสู่ระบบที่นี่
                    </button>
                  )}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary w-full"
                style={{ display: 'flex', width: '100%', padding: '14px', gap: '10px', borderRadius: '30px' }}
              >
                <CreditCard size={18} />
                <span>ยืนยันการสั่งซื้อ (ชำระเงินปลายทาง)</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
