import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, products, getTotalCartAmount } = useContext(ShopContext);
    const totalAmount = getTotalCartAmount();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Order Placed Successfully! (This is a demo)");
        console.log("Order Data:", formData, cartItems);
    };

    if (totalAmount === 0) {
        return (
            <div className="container checkout-container">
                <h1>Checkout</h1>
                <p>Your cart is empty. Please add items to proceed.</p>
            </div>
        )
    }

    return (
        <div className="container checkout-container">
            <h1>Checkout</h1>

            <div className="checkout-layout">
                <div className="checkout-form-section">
                    <h2>Shipping & Payment</h2>
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input required type="text" name="fullName" placeholder="John Doe" onChange={handleInputChange} />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input required type="email" name="email" placeholder="john@example.com" onChange={handleInputChange} />
                        </div>

                        <div className="form-group">
                            <label>Address</label>
                            <input required type="text" name="address" placeholder="123 Tech Street" onChange={handleInputChange} />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input required type="text" name="city" placeholder="San Francisco" onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label>ZIP Code</label>
                                <input required type="text" name="zip" placeholder="94105" onChange={handleInputChange} />
                            </div>
                        </div>

                        <hr className="divider" />

                        <div className="form-group">
                            <label>Card Number</label>
                            <input required type="text" name="cardNumber" placeholder="0000 0000 0000 0000" onChange={handleInputChange} />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Expiry Date</label>
                                <input required type="text" name="expiryDate" placeholder="MM/YY" onChange={handleInputChange} />
                            </div>
                            <div className="form-group">
                                <label>CVV</label>
                                <input required type="text" name="cvv" placeholder="123" onChange={handleInputChange} />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn">
                            Place Order (${totalAmount.toFixed(2)})
                        </button>
                    </form>
                </div>

                <div className="order-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-items">
                        {products.map((product) => {
                            if (cartItems[product.id] > 0) {
                                return (
                                    <div key={product.id} className="summary-item">
                                        <span>{product.name} x {cartItems[product.id]}</span>
                                        <span>${(product.price * cartItems[product.id]).toFixed(2)}</span>
                                    </div>
                                )
                            }
                            return null;
                        })}
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>${totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
