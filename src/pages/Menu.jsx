import React, { useState } from 'react';
import MenuCard from '../components/MenuCard';
import { Search } from 'lucide-react';

export default function Menu({ menuItems, onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Appetizers', 'Mains', 'Desserts', 'Drinks'];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  // Filter menu items by category and search query
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      item.name.toLowerCase().includes(searchLower) ||
      item.nameTh.includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower) ||
      item.descriptionTh.includes(searchLower) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchLower));
      
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px', paddingTop: '40px' }}>
      <div className="menu-page-header">
        <div>
          <h4 className="section-subtitle">Fine Dining Collection</h4>
          <h2 className="section-title">เมนูความอร่อยของเรา</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            คัดเลือกอาหารเลิศรสหลากชนิด พร้อมเสิร์ฟความพิเศษให้คุณถึงบ้าน
          </p>
        </div>

        {/* Filter Tabs and Search Bar */}
        <div className="menu-search-filter">
          <div className="menu-category-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category === 'All' ? 'ทั้งหมด' : 
                 category === 'Appetizers' ? 'ของทานเล่น' : 
                 category === 'Mains' ? 'จานหลัก' : 
                 category === 'Desserts' ? 'ของหวาน' : 'เครื่องดื่ม'}
              </button>
            ))}
          </div>

          <div className="search-bar-box">
            <Search className="search-icon-fixed" size={18} />
            <input
              type="text"
              className="form-input search-bar-input"
              placeholder="ค้นหาชื่ออาหาร, ส่วนผสม..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Grid List */}
      {filteredItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>ไม่พบรายการอาหารที่ค้นหา</p>
          <p style={{ fontSize: '0.9rem' }}>กรุณาลองป้อนคำค้นหาอื่นหรือเปลี่ยนหมวดหมู่อาหาร</p>
        </div>
      ) : (
        <div className="menu-grid">
          {filteredItems.map(item => (
            <MenuCard 
              key={item.id} 
              item={item} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
