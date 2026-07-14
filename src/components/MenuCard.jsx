import React from 'react';
import { Star, Plus } from 'lucide-react';

const IMAGE_MAP = {
  truffle_fries: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80",
  salmon_carpaccio: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  bruschetta: "https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=600&q=80",
  ribeye_steak: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
  lobster_pasta: "https://images.unsplash.com/photo-1563379971899-660589a01cf3?auto=format&fit=crop&w=600&q=80",
  grilled_salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80",
  risotto: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80",
  lava_cake: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
  creme_brulee: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=600&q=80",
  tiramisu: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
  mocktail: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80",
  matcha: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80"
};

export default function MenuCard({ item, onAddToCart }) {
  const imageUrl = IMAGE_MAP[item.image] || "https://images.unsplash.com/photo-149514740007a-f8a5393ad14f?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="menu-card glass-panel-gold animate-scale-in">
      <div className="menu-card-image-box">
        <img src={imageUrl} alt={item.name} className="menu-card-img" />
        <div className="menu-card-tags">
          {item.tags && item.tags.map((tag, idx) => (
            <span key={idx} className="badge badge-gold">{tag}</span>
          ))}
        </div>
        <div className="menu-card-rating">
          <Star size={12} fill="currentColor" />
          <span>{item.rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="menu-card-content">
        <h3 className="menu-card-title">{item.name}</h3>
        <p className="menu-card-title-th">{item.nameTh}</p>
        <p className="menu-card-desc" title={item.descriptionTh}>
          {item.descriptionTh}
        </p>
        <div className="menu-card-footer">
          <div className="menu-card-price">
            {item.price}
            <span className="currency">THB</span>
          </div>
          <button 
            className="add-cart-btn" 
            onClick={() => onAddToCart(item)}
            title="เพิ่มใส่ตะกร้า"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
