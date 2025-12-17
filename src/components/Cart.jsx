import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
    const { cartItems, products, removeFromCart, updateCartItemCount, getTotalCartAmount } = useContext(ShopContext);
    const totalAmount = getTotalCartAmount();

    if (!isOpen) return null;

    return (
        <div className="cart-overlay" onClick={onClose}>
            <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>Your Cart</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="cart-items">
                    {products.map((product) => {
                        if (cartItems[product.id] > 0) {
                            return (
                                <div key={product.id} className="cart-item">
                                    <img src={product.image} alt={product.name} />
                                    <div className="item-details">
                                        <h4>{product.name}</h4>
                                        <p className="item-price">${product.price}</p>
                                        <div className="count-handler">
                                            <button onClick={() => removeFromCart(product.id)}>-</button>
                                            <input
                                                value={cartItems[product.id]}
                                                onChange={(e) => updateCartItemCount(Number(e.target.value), product.id)}
                                            />
                                            <button onClick={() => updateCartItemCount(cartItems[product.id] + 1, product.id)}>+</button>
                                        </div>
                                    </div>
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>

                {totalAmount > 0 ? (
                    <div className="cart-footer">
                        <div className="subtotal">
                            <span>Subtotal:</span>
                            <span>${totalAmount.toFixed(2)}</span>
                        </div>
                        <button className="btn btn-primary checkout-btn" onClick={() => alert("Proceeding to Checkout Page...")}>
                            Checkout Securely
                        </button>
                    </div>
                ) : (
                    <div className="empty-cart">
                        <p>Your cart is empty.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
