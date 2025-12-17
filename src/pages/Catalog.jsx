import React, { useContext, useState, useMemo } from 'react';
import { ShopContext } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import './Catalog.css';

const Catalog = () => {
    const { products } = useContext(ShopContext);
    const [activeCategory, setActiveCategory] = useState("All");
    const [priceRange, setPriceRange] = useState([0, 2000]);
    const [sortBy, setSortBy] = useState("featured");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchCategory = activeCategory === "All" || product.category === activeCategory;
            const matchPrice = product.price <= priceRange[1];
            const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCategory && matchPrice && matchSearch;
        }).sort((a, b) => {
            if (sortBy === "price-asc") return a.price - b.price;
            if (sortBy === "price-desc") return b.price - a.price;
            return 0; // Featured (default order)
        });
    }, [products, activeCategory, priceRange, sortBy, searchQuery]);

    return (
        <div className="home-container container">
            <FilterSidebar
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
            />

            <main className="catalog-content">
                <div className="catalog-header">
                    <div className="catalog-title-section">
                        <h1 className="catalog-title">
                            {activeCategory === "All" ? "All Products" : activeCategory}
                        </h1>
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>
                    <div className="sort-controls">
                        <span className="product-count">{filteredProducts.length} items</span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select"
                        >
                            <option value="featured">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="product-grid">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <p>No products found matching your criteria.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Catalog;
