import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/Products.css";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Medicines", "Equipment", "Supplements", "Personal Care"];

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
    return null;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch("http://localhost:8080/medicines/viewall");
        if (!response.ok) {
          throw new Error("Failed to load medicines from server");
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    const cartKey = getCartKey();
    if (!cartKey) {
      alert("Please login first to add items to your cart!");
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
    window.dispatchEvent(new Event("storage"));
    alert(`${product.medicineName} added to cart successfully!`);
  };

  const handleAddToWishlist = (product) => {
    const wishlistKey = getWishlistKey();
    if (!wishlistKey) {
      alert("Please login first to add items to your wishlist!");
      navigate("/login");
      return;
    }

    let wishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];
    const exists = wishlist.some((item) => item.id === product.id);

    if (exists) {
      alert(`${product.medicineName} is already in your wishlist!`);
      return;
    }

    wishlist.push(product);
    localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
    window.dispatchEvent(new Event("storage"));
    alert(`${product.medicineName} added to wishlist!`);
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.medicineName?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="medishop-page-wrapper">
      <div className="medishop-container">
        
        <section className="medishop-hero-banner">
          <span className="brand-badge">
            <span className="badge-dot"></span> Verified Healthcare Essentials
          </span>
          <h1>
            Explore <span className="text-teal">Healthcare</span> & <span className="text-navy">Medicines</span>
          </h1>
          <p>Get authentic prescription medicines and healthcare products delivered to your door.</p>

          <div className="medishop-search-box">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search for medicines, healthcare items, or brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => setSearchQuery("")}>&times;</button>
            )}
          </div>
        </section>

        <div className="medishop-category-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <div className="medishop-status-box">
            <div className="status-spinner"></div>
            <p>Fetching medicines & healthcare products...</p>
          </div>
        )}

        {error && !loading && (
          <div className="medishop-status-box error-box">
            <p>⚠️ {error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="medishop-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const isAvailable = product.quantity > 0;
                return (
                  <div key={product.id} className="medishop-card">
                    <div className="card-image-wrapper">
                      <img
                        src={product.img || "https://via.placeholder.com/300x200?text=MediShop"}
                        alt={product.medicineName}
                      />

                      {isAvailable ? (
                        <span className="stock-tag in-stock">
                          In Stock ({product.quantity})
                        </span>
                      ) : (
                        <span className="stock-tag out-stock">
                          Out of Stock
                        </span>
                      )}
                      
                      <button 
                        className="btn-wishlist-icon"
                        title="Add to Wishlist"
                        onClick={() => handleAddToWishlist(product)}
                      >
                        <i className="fa-regular fa-heart"></i>
                      </button>
                    </div>

                    <div className="card-content">
                      <span className="category-tag">{product.manufacturerName || "Medicine"}</span>
                      <h3 className="product-title">{product.medicineName}</h3>
                      <p className="product-desc">{product.medicineDescription}</p>

                      <div className="card-footer-row">
                        <div className="price-block">
                          <span className="price-current">₹{product.price}</span>
                        </div>

                        <button
                          className="btn-add-cart"
                          disabled={!isAvailable}
                          onClick={() => handleAddToCart(product)}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                          </svg>
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="medishop-empty-grid">
                <div className="empty-icon-box">💊</div>
                <h3>No Medicines or Products Available</h3>
                <p>Try searching for another category or check back later.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Products;