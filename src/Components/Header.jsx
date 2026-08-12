import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../CSS/Header.css';
import { ShoppingCart } from 'lucide-react';
import Wishlist from '../Pages/Wishlist';

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const navigate = useNavigate();
  const inactivityTimerRef = useRef(null);

  // 5 Minutes limit (5 * 60 * 1000)
  const INACTIVITY_LIMIT = 5 * 60 * 1000;

  // Key getters scoped to logged-in user ID
  const getCartKey = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const userId = parsed?.id || parsed?.user?.id;
        if (userId) return `medishop_cart_${userId}`;
      } catch (e) {
        console.error("Cart Key Parse Error:", e);
      }
    }
    return "medishop_cart_guest";
  };

  const getWishlistKey = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const userId = parsed?.id || parsed?.user?.id;
        if (userId) return `medishop_wishlist_${userId}`;
      } catch (e) {
        console.error("Wishlist Key Parse Error:", e);
      }
    }
    return "medishop_wishlist_guest";
  };

  const updateCounts = () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setCartCount(0);
      setWishlistCount(0);
      return;
    }

    // 1. Update Cart Count
    const cartKey = getCartKey();
    const savedCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const totalCartItems = savedCart.reduce(
      (total, item) => total + (item.cartQuantity || 1),
      0
    );
    setCartCount(totalCartItems);

    // 2. Update Wishlist Count
    const wishlistKey = getWishlistKey();
    const savedWishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];
    setWishlistCount(savedWishlist.length);
  };

  const checkAuthStatus = () => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  };

  const handleLogout = (isAutoLogout = false) => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }

    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setCartCount(0);
    setWishlistCount(0);

    window.dispatchEvent(new Event("storage"));

    if (isAutoLogout) {
      alert("Session expired due to 5 minutes of inactivity. Please login again.");
    }

    navigate("/login");
  };

  const resetInactivityTimer = () => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      inactivityTimerRef.current = setTimeout(() => {
        handleLogout(true);
      }, INACTIVITY_LIMIT);
    }
  };

  useEffect(() => {
    checkAuthStatus();
    updateCounts();

    const handleStorageChange = () => {
      checkAuthStatus();
      updateCounts();
      resetInactivityTimer();
    };

    window.addEventListener("storage", handleStorageChange);

    const activityEvents = ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "click"];
    const handleUserInteraction = () => resetInactivityTimer();

    activityEvents.forEach((event) => {
      window.addEventListener(event, handleUserInteraction);
    });

    resetInactivityTimer();

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      activityEvents.forEach((event) => {
        window.removeEventListener(event, handleUserInteraction);
      });
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg bg-light py-2 border-bottom sticky-top">
      <div className="container d-flex align-items-center justify-content-between">
        <Link className="navbar-brand d-flex align-items-center me-0" to="/">
          <i className="fa-solid logo fa-heart-pulse"></i>
          <span className="fw-bold fs-3" style={{ color: '#5297ff' }}>
            Medi<span style={{ color: '#42d697' }}>Shop</span>
          </span>
        </Link>

        <div className="nav-text d-none d-md-flex align-items-center gap-4">
          <Link className="nav-link text-dark fw-bolder" to="/">Home</Link>
          <Link className="nav-link text-dark fw-bolder" to="/about">About</Link>
          <Link className="nav-link text-dark fw-bolder" to="/services">Services</Link>
          <Link className="nav-link text-dark fw-bolder" to="/products">Products</Link>

          <Link to="/cart" className="nav-link text-dark fw-bolder d-inline-flex align-items-center gap-2 position-relative" aria-label="Cart">
            <span 
              className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-primary"
              style={{ fontSize: '0.65rem', padding: '0.25em 0.45em' }}
            >
              {cartCount}
            </span>
            <ShoppingCart size={22} strokeWidth={1.8} />
          </Link>
        </div>

        <div className="d-flex align-items-center gap-3">
          {isLoggedIn ? (
            <button 
              className="btn btn-outline-danger rounded-pill px-3 py-1 fw-bold d-flex align-items-center gap-2" 
              onClick={() => handleLogout(false)}
            >
              <span>Logout</span>
              <i className="fa-solid fa-right-from-bracket"></i>
            </button>
          ) : (
            <Link className="nav-link text-dark fw-bolder" to="/login">Login</Link>
          )}

          <Link to="/search" className="nav-link text-dark d-flex align-items-center fs-6 ms-1" aria-label="Search">
            <i className="fa-solid fa-magnifying-glass"></i>
          </Link>

          {/* Wishlist Link with Dynamic Count Badge */}
          <Link to="/wishlist" className="nav-link text-dark d-flex align-items-center fs-6 position-relative" to="/wishlist" aria-label="Wishlist">
            <span 
              className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger"
              style={{ fontSize: '0.65rem', padding: '0.25em 0.45em' }}
              onClick={Wishlist}
            >
              {wishlistCount}
            </span>
            <i className="fa-regular fa-heart fs-5"></i>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;