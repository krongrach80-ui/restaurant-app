import React, { useEffect, useState } from 'react';
import { getOrders } from '../db/database';
import { User, Calendar, ShieldCheck, Mail, ClipboardList, Clock, CheckCircle, Truck } from 'lucide-react';

export default function Profile({ currentUser }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (currentUser) {
      const userOrders = getOrders(currentUser.id);
      setOrders(userOrders);
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>กรุณาเข้าสู่ระบบเพื่อดูข้อมูลส่วนตัว</p>
      </div>
    );
  }

  // Format order date
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }) + ' น.';
  };

  // Get status icon and class
  const getStatusInfo = (status) => {
    switch (status) {
      case 'Delivered':
        return {
          label: 'จัดส่งสำเร็จ',
          icon: <CheckCircle size={14} />,
          badgeClass: 'badge-green'
        };
      case 'Out for Delivery':
        return {
          label: 'กำลังจัดส่ง',
          icon: <Truck size={14} />,
          badgeClass: 'badge-blue'
        };
      case 'Preparing':
      default:
        return {
          label: 'กำลังปรุงอาหาร',
          icon: <Clock size={14} />,
          badgeClass: 'badge-gold'
        };
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '80px', paddingTop: '40px' }}>
      <h2 className="section-title brand-font" style={{ marginBottom: '30px' }}>บัญชีผู้ใช้งาน</h2>
      
      <div className="profile-grid">
        {/* User Info Sidebar Card */}
        <div className="profile-sidebar-card glass-panel-gold">
          <div className="profile-avatar-circle">
            {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{currentUser.name}</h3>
            <span className="badge badge-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={12} />
              <span>สมาชิกระดับพรีเมียม</span>
            </span>
          </div>

          <div className="profile-user-details">
            <div className="profile-detail-row">
              <span className="profile-detail-label">
                <Mail size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                อีเมล
              </span>
              <span className="profile-detail-val">{currentUser.email}</span>
            </div>
            
            <div className="profile-detail-row">
              <span className="profile-detail-label">
                <Calendar size={14} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                วันที่เป็นสมาชิก
              </span>
              <span className="profile-detail-val">
                {new Date(currentUser.createdAt).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        {/* Orders History Main Panel */}
        <div className="profile-main-panel glass-panel">
          <h3 className="brand-font" style={{ fontSize: '1.6rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ClipboardList size={22} className="text-gold" />
            <span>ประวัติการสั่งซื้ออาหาร</span>
          </h3>

          {orders.length === 0 ? (
            <div className="no-orders-box">
              <p style={{ fontSize: '1.1rem', marginBottom: '10px' }}>คุณยังไม่มีประวัติการสั่งซื้อในระบบ</p>
              <p style={{ fontSize: '0.9rem' }}>เมนูอร่อยมากมายรอคุณอยู่! สั่งซื้ออาหารรายการโปรดของคุณได้เลย</p>
            </div>
          ) : (
            <div className="profile-orders-list">
              {orders.map((order) => {
                const statusInfo = getStatusInfo(order.status);
                
                return (
                  <div key={order.id} className="order-history-card">
                    <div className="order-card-header">
                      <div>
                        <span className="order-id-txt">รหัสสั่งซื้อ: {order.id.replace('ord_', '')}</span>
                        <span className="order-date-txt" style={{ display: 'block', marginTop: '4px' }}>
                          {formatDate(order.createdAt)}
                        </span>
                      </div>
                      
                      <div className={`badge ${statusInfo.badgeClass}`} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px' }}>
                        {statusInfo.icon}
                        <span>{statusInfo.label}</span>
                      </div>
                    </div>

                    <div className="order-card-body">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item-summary" style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>{item.nameTh} x {item.quantity}</span>
                          <span>{(item.price * item.quantity).toLocaleString()} THB</span>
                        </div>
                      ))}
                      
                      <div style={{ marginTop: '12px', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <p>📍 <strong>ที่อยู่จัดส่ง:</strong> {order.address}</p>
                        <p style={{ marginTop: '4px' }}>💳 <strong>วิธีชำระเงิน:</strong> {order.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="order-card-footer">
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>ยอดรวมทั้งหมด:</span>
                      <span className="order-total-price">{order.total.toLocaleString()} THB</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
