import React, { useState } from 'react';
import './FilterSidebar.css';

const categories = ["All", "GPU", "CPU", "Motherboard", "Memory", "Storage", "Tools", "Accessories"];

const FilterSidebar = ({ activeCategory, setActiveCategory, priceRange, setPriceRange, maxPrice }) => {
    return (
        <aside className="sidebar">
            <div className="filter-group">
                <h3 className="filter-title">Categories</h3>
                <div className="category-list">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h3 className="filter-title">Price Range</h3>
                <div className="price-slider-container">
                    <input
                        type="range"
                        min="0"
                        max="2000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                        className="range-input"
                    />
                    <div className="price-labels">
                        <span>$0</span>
                        <span>${priceRange[1]}</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default FilterSidebar;
