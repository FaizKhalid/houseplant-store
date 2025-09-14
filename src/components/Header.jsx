import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const items = useSelector((state) => state.cart.items);
  const totalCount = Object.values(items).reduce((s, it) => s + it.quantity, 0);
  const loc = useLocation();

  return (
    <header className="header">
      <div className="brand">
        <Link to="/" className="brand-name">
          GreenHouse
        </Link>
      </div>
      <nav className="nav">
        <Link
          to="/products"
          className={loc.pathname === "/products" ? "active" : ""}
        >
          Products
        </Link>
        <Link to="/cart" className={loc.pathname === "/cart" ? "active" : ""}>
          Cart <span className="cart-count">{totalCount}</span>
        </Link>
      </nav>
    </header>
  );
}
