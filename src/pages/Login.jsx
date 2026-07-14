import React, { useState } from 'react';
import { loginUser } from '../db/database';
import { Mail, Lock, AlertCircle, KeyRound } from 'lucide-react';

export default function Login({ onLoginSuccess, onNavigateToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('กรุณากรอกรูปแบบอีเมลให้ถูกต้อง');
      return;
    }

    setLoading(true);

    try {
      // Delay to simulate a network call
      setTimeout(() => {
        try {
          const user = loginUser(email, password);
          onLoginSuccess(user);
        } catch (err) {
          setError(err.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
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
          <KeyRound size={40} className="text-gold" style={{ marginBottom: '15px', display: 'inline-block' }} />
          <h2 className="auth-header-title brand-font">เข้าสู่ระบบ</h2>
          <p className="auth-header-desc">ยินดีต้อนรับกลับสู่ L'Étoile Dorée</p>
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
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            style={{ width: '100%', padding: '12px', marginTop: '10px', borderRadius: '30px' }}
            disabled={loading}
          >
            {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>

        <p className="auth-footer-text">
          ยังไม่มีบัญชีสมาชิก?{' '}
          <span className="auth-link" onClick={onNavigateToRegister}>
            สมัครสมาชิกใหม่ที่นี่
          </span>
        </p>

        {/* Demo info helper */}
        <div style={{ marginTop: '30px', padding: '12px', border: '1px dashed var(--border-gold)', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <p style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '5px' }}>💡 ข้อมูลสำหรับทดสอบ (Demo Account)</p>
          <p>อีเมล: <code style={{ color: 'var(--text-light)' }}>john@example.com</code></p>
          <p>รหัสผ่าน: <code style={{ color: 'var(--text-light)' }}>password123</code></p>
        </div>
      </div>
    </div>
  );
}
