import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { AuthContext } from '../context/AuthContext';
import './Header.css';

const Header = ({ toggleCart }) => {
    const { getTotalCartItems } = useContext(ShopContext);
    const { user, logout } = useContext(AuthContext);
    const totalItems = getTotalCartItems();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <header className="header">
            <div className="container header-content">
                <Link to="/" className="logo">
                    <span className="logo-icon">⚡</span>
                    <span className="logo-text">TechStore</span>
                </Link>

                <nav className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/catalog" className="nav-link">Catalog</Link>
                    <Link to="/builds" className="nav-link">Builds</Link>
                </nav>

                <div className="header-actions">
                    {user ? (
                        <div className="user-menu">
                            <span className="user-name">Hi, {user.name}</span>
                            <button className="btn-text" onClick={logout}>Logout</button>
                        </div>
                    ) : (
                        <Link to="/login" className="nav-link">Login</Link>
                    )}

                    <Link to="/cart" className="cart-btn">
                        <span className="cart-icon">🛒</span>
                        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
