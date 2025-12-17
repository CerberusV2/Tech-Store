import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link, useNavigate } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
    const { cartItems, products, removeFromCart, updateCartItemCount, getTotalCartAmount } = useContext(ShopContext);
    const totalAmount = getTotalCartAmount();
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/checkout');
    };

    if (totalAmount === 0) {
        return (
            <div className="cart-page-empty container">
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <Link to="/catalog" className="btn btn-primary">Start Shopping</Link>
            </div>
        )
    }

    return (
        <div className="cart-page container">
            <h1 className="cart-page-title">Shopping Cart</h1>

            <div className="cart-page-layout">
                <div className="cart-product-list">
                    {products.map((product) => {
                        if (cartItems[product.id] > 0) {
                            return (
                                <div key={product.id} className="cart-page-item animate-fade-in">
                                    <div className="cart-item-img-wrapper">
                                        <img src={product.image} alt={product.name} />
                                    </div>
                                    <div className="cart-item-info">
                                        <h3>{product.name}</h3>
                                        <span className="cart-item-category">{product.category}</span>
                                    </div>
                                    <div className="cart-item-controls">
                                        <div className="count-handler large">
                                            <button onClick={() => removeFromCart(product.id)}>-</button>
                                            <input
                                                value={cartItems[product.id]}
                                                onChange={(e) => updateCartItemCount(Number(e.target.value), product.id)}
                                            />
                                            <button onClick={() => updateCartItemCount(cartItems[product.id] + 1, product.id)}>+</button>
                                        </div>
                                    </div>
                                    <div className="cart-item-price">
                                        ${(product.price * cartItems[product.id]).toFixed(2)}
                                    </div>
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>

                <div className="cart-summary-card">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-total-row">
                        <span>Total</span>
                        <span>${totalAmount.toFixed(2)}</span>
                    </div>
                    <button className="btn btn-primary btn-block checkout-btn-lg" onClick={handleCheckout}>
                        Proceed to Checkout
                    </button>
                    <Link to="/catalog" className="continue-shopping">or Continue Shopping</Link>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
