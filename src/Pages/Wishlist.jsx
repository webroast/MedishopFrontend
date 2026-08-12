import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const navigate = useNavigate();

  const getWishlistKey = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const userId = parsed?.id || parsed?.user?.id;
        if (userId) return `medishop_wishlist_${userId}`;
      } catch (e) {
        console.error(e);
      }
    }
    return "medishop_wishlist_guest";
  };

  const getCartKey = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const userId = parsed?.id || parsed?.user?.id;
        if (userId) return `medishop_cart_${userId}`;
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  };

  const loadWishlist = () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setWishlistItems([]);
      return;
    }
    const wishlistKey = getWishlistKey();
    const items = JSON.parse(localStorage.getItem(wishlistKey)) || [];
    setWishlistItems(items);
  };

  useEffect(() => {
    loadWishlist();

    const handleStorageChange = () => loadWishlist();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleRemoveWishlist = (productId) => {
    const wishlistKey = getWishlistKey();
    const updated = wishlistItems.filter((item) => item.id !== productId);
    setWishlistItems(updated);
    localStorage.setItem(wishlistKey, JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  const handleAddToCart = (product) => {
    const cartKey = getCartKey();
    if (!cartKey) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const existingIndex = cart.findIndex((item) => item.id === product.id);

    if (existingIndex > -1) {
      cart[existingIndex].cartQuantity = (cart[existingIndex].cartQuantity || 1) + 1;
    } else {
      cart.push({
        id: product.id,
        medicineName: product.medicineName,
        manufacturerName: product.manufacturerName,
        medicineDescription: product.medicineDescription,
        price: product.price,
        img: product.img,
        quantity: product.quantity,
        cartQuantity: 1
      });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));
    
    // Remove item from wishlist after moving to cart
    handleRemoveWishlist(product.id);
    alert(`${product.medicineName} moved to cart!`);
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">
        <i className="fa-solid fa-heart text-danger me-2"></i>My Wishlist ({wishlistItems.length})
      </h2>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-4">
          <div className="display-1 text-muted mb-3">❤️</div>
          <h3>Your wishlist is empty</h3>
          <p className="text-muted">Save your favorite medicines and health essentials here.</p>
          <Link to="/products" className="btn btn-primary rounded-pill px-4 fw-bold">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {wishlistItems.map((item) => (
            <div key={item.id} className="col-md-4 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden position-relative">
                {/* Minimalist Transparent Cross Button */}
                <button
                  className="btn position-absolute top-0 end-0 m-2 p-0 border-0 bg-transparent text-dark z-3 lh-1"
                  style={{
                    fontSize: '1.6rem',
                    cursor: 'pointer',
                    textShadow: '0 0 4px rgba(255, 255, 255, 0.8)'
                  }}
                  onClick={() => handleRemoveWishlist(item.id)}
                  title="Remove from Wishlist"
                >
                  &times;
                </button>

                <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
                  <img
                    src={item.img || "https://via.placeholder.com/300x200?text=Medicine"}
                    className="w-100 h-100"
                    alt={item.medicineName}
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                  />
                </div>

                <div className="card-body d-flex flex-column p-3">
                  <small className="text-muted">{item.manufacturerName || "Medicine"}</small>
                  <h6 className="fw-bold mb-2 text-truncate">{item.medicineName}</h6>
                  <span className="fw-bold fs-5 text-primary mb-3">₹{item.price}</span>
                  <button
                    className="btn btn-outline-primary mt-auto rounded-pill fw-bold"
                    onClick={() => handleAddToCart(item)}
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;