import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartTotalQuantity } from '../redux/cartSlice';

function Header() {
  const cartQuantity = useSelector(selectCartTotalQuantity);

  return (
    <header className="header">
      <div className="logo-container">
        <h1>Колеція дорогоцінних каменів</h1>
      </div>
      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Головна</NavLink>
        <NavLink to="/catalog" className={({ isActive }) => isActive ? "active-link" : ""}>Каталог</NavLink>
        <NavLink to="/cart" className={({ isActive }) => isActive ? "active-link" : ""}>
          Кошик {cartQuantity > 0 && <span className="cart-badge">({cartQuantity})</span>}
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
