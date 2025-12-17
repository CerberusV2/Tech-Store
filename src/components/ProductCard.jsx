import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart, cartItems } = useContext(ShopContext);
    const cartItemAmount = cartItems[product.id];

    return (
        <div className="product-card animate-fade-in">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <button className="btn btn-primary add-btn" onClick={() => addToCart(product.id)}>
                        Add to Cart {cartItemAmount > 0 && `(${cartItemAmount})`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
