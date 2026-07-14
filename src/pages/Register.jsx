import React, { useState } from 'react';
import { registerUser } from '../db/database';
import { UserPlus, Mail, Lock, User, AlertCircle } from 'lucide-react';

export default function Register({ onRegisterSuccess, onNavigateToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Field check
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('กรุณากรอกรูปแบบอีเมลให้ถูกต้อง');
      return;
    }

    // Password strength check
    if (password.length < 6) {
      setError('รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
      return;
    }

    // Passwords mismatch check
    if (password !== confirmPassword) {
      setError('รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }

    setLoading(true);

    try {
      setTimeout(() => {
        try {
          const newUser = registerUser(name, email, password);
          onRegisterSuccess(newUser);
        } catch (err) {
          setError(err.message || 'เกิดข้อผิดพลาดในการลงทะเบียน');
          setLoading(false);
        }
      }, 600);
    } catch (err) {
      setError('เกิดข้อผิดพลาดไม่คาดคิด');
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '60px 24px' }}>
      <div className="auth-page-wrapper glass-panel-gold animate-scale-in">
        <div className="auth-header">
          <UserPlus size={40} className="text-gold" style={{ marginBottom: '15px', display: 'inline-block' }} />
          <h2 className="auth-header-title brand-font">สมัครสมาชิก</h2>
          <p className="auth-header-desc">สร้างบัญชีผู้ใช้เพื่อสะสมคะแนนและสั่งซื้ออาหาร</p>
        </div>

        {error && (
          <div className="form-error" style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '12px', borderRadius: '8px', marginBottom: '20px', justifyContent: 'center' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={14} className="text-gold" />
              <span>ชื่อ-นามสกุล</span>
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="กรอกชื่อและนามสกุลของคุณ"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={14} className="text-gold" />
              <span>อีเมล</span>
            </label>
            <input
              type="email"
              className="form-input"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={14} className="text-gold" />
              <span>รหัสผ่าน</span>
            </label>
            <input
              type="password"
              className="form-input"
              placeholder="กำหนดรหัสผ่านอย่างน้อย 6 ตัวอักษร"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={14} className="text-gold" />
              <span>ยืนยันรหัสผ่าน</span>
            </label>
            <input
              type="password"
              className="form-input"
              placeholder="พิมพ์รหัสผ่านอีกครั้งเพื่อยืนยัน"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            style={{ width: '100%', padding: '12px', marginTop: '10px', borderRadius: '30px' }}
            disabled={loading}
          >
            {loading ? 'กำลังลงทะเบียน...' : 'สมัครสมาชิก'}
          </button>
        </form>

        <p className="auth-footer-text">
          มีบัญชีสมาชิกอยู่แล้ว?{' '}
          <span className="auth-link" onClick={onNavigateToLogin}>
            เข้าสู่ระบบที่นี่
          </span>
        </p>
      </div>
    </div>
  );
}
