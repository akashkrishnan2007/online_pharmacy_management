import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Header.css";
import { FaCapsules, FaShoppingCart, FaUserShield } from "react-icons/fa";
import { CartContext } from "../pages/CartContext";

function Header() {
  const { getCartCount } = useContext(CartContext);
  const cartCount = getCartCount();

  return (
    <div className="header">
      <div className="logo">
        <FaCapsules />
        <span>Online Pharma</span>
      </div>

      <div className="nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/medicines">Medicines</NavLink>
        <NavLink to="/cart" className="cart-link">
          <FaShoppingCart />
          Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </NavLink>
        <NavLink to="/admin" className="admin-link">
          <FaUserShield />
          Admin
        </NavLink>
        <NavLink to="/login">Login</NavLink>
        <button className="signup">Sign Up</button>
      </div>
    </div>
  );
}

export default Header;
