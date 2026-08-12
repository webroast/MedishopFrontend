import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../CSS/Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const [deliveryDetails, setDeliveryDetails] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "RAZORPAY"
  });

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
    return "medishop_cart_guest";
  };

  const loadCart = () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      setCartItems([]);
      return;
    }
    const cartKey = getCartKey();
    const savedCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCartItems(savedCart);
  };

  useEffect(() => {
    loadCart();

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser);
        setDeliveryDetails((prev) => ({
          ...prev,
          fullName: userObj?.user?.fullName || "",
          phone: userObj?.user?.contact || ""
        }));
      } catch (e) {
        console.error(e);
      }
    }

    const handleStorageChange = () => loadCart();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const updateLocalStorage = (updatedCart) => {
    const cartKey = getCartKey();
    setCartItems(updatedCart);
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  const handleQuantityChange = (itemId, currentQty, delta) => {
    const newQuantity = currentQty + delta;
    if (newQuantity <= 0) return handleRemoveItem(itemId);

    const updated = cartItems.map((item) =>
      item.id === itemId ? { ...item, cartQuantity: newQuantity } : item
    );
    updateLocalStorage(updated);
  };

  const handleRemoveItem = (itemId) => {
    const updated = cartItems.filter((item) => item.id !== itemId);
    updateLocalStorage(updated);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.cartQuantity || 1),
    0
  );
  const deliveryCharge = subtotal > 499 || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal + deliveryCharge;

  const handleFinalOrderSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderPayload = {
      items: cartItems,
      subtotal,
      deliveryCharge,
      grandTotal,
      deliveryDetails
    };

    console.log("Order Placed Payload:", orderPayload);
    alert(`Order Placed Successfully via ${deliveryDetails.paymentMethod}!`);

    updateLocalStorage([]);
    setShowCheckoutModal(false);
    navigate("/userdashboard");
  };

  return (
    <div className="medishop-page-wrapper">
      <div className="medishop-container">
        
        <header className="cart-page-header">
          <span className="brand-badge">
            <span className="badge-dot"></span> Secure Checkout
          </span>
          <h1>Your <span className="text-teal">Shopping</span> Cart</h1>
          <p>Review your selected medicines & healthcare essentials</p>
        </header>

        {cartItems.length === 0 ? (
          <div className="cart-empty-box text-center py-5">
            <div className="empty-cart-illustration display-1 mb-3">🛒</div>
            <h2>Your cart is currently empty</h2>
            <p className="text-muted">Looks like you haven't added any medicines or health products yet.</p>
            <Link to="/products" className="btn btn-primary mt-3">
              Browse Medicines & Essentials
            </Link>
          </div>
        ) : (
          <div className="cart-grid-layout">
            
            <div className="cart-items-list">
              {cartItems.map((item) => {
                const itemId = item.id;
                const itemPrice = item.price || 0;
                const itemQty = item.cartQuantity || 1;
                const itemName = item.medicineName;

                return (
                  <div key={itemId} className="cart-item-card">
                    <img
                      src={item.img || "https://via.placeholder.com/80?text=Medicine"}
                      alt={itemName}
                      className="item-thumb"
                    />

                    <div className="item-info">
                      <span className="item-cat">{item.manufacturerName || "Medicine"}</span>
                      <h4 className="item-name">{itemName}</h4>
                      <span className="item-unit-price">₹{itemPrice} / item</span>
                    </div>

                    <div className="item-qty-stepper">
                      <button className="stepper-btn" onClick={() => handleQuantityChange(itemId, itemQty, -1)}>-</button>
                      <span className="qty-val">{itemQty}</span>
                      <button className="stepper-btn" onClick={() => handleQuantityChange(itemId, itemQty, 1)}>+</button>
                    </div>

                    <div className="item-subtotal">₹{itemPrice * itemQty}</div>

                    <button className="item-delete-btn" onClick={() => handleRemoveItem(itemId)} title="Remove item">&times;</button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary-sidebar">
              <div className="summary-card">
                <h3>Order Summary</h3>

                <div className="summary-line">
                  <span>Subtotal</span>
                  <span className="val-bold">₹{subtotal}</span>
                </div>

                <div className="summary-line">
                  <span>Delivery Charge</span>
                  <span>{deliveryCharge === 0 ? <span className="free-badge">FREE</span> : `₹${deliveryCharge}`}</span>
                </div>

                {deliveryCharge > 0 && (
                  <div className="free-shipping-promo">
                    Add ₹{499 - subtotal} more to unlock <strong>FREE Delivery</strong>!
                  </div>
                )}

                <hr className="summary-divider" />

                <div className="summary-line total-line">
                  <span>Total Amount</span>
                  <span className="total-price">₹{grandTotal}</span>
                </div>

                <button className="btn-checkout" onClick={() => setShowCheckoutModal(true)}>
                  Proceed to Checkout &rarr;
                </button>

                <div className="trust-badges">
                  <span>🔒 256-Bit Encrypted</span>
                  <span>⚡ Fast Delivery</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

      {showCheckoutModal && (
        <div className="modal fade show d-block tab-modal-backdrop" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content shadow-lg border-0 rounded-4">
              
              <div className="modal-header bg-primary text-white border-0 px-4 py-3">
                <h5 className="modal-title fw-bold">
                  <i className="fa-solid fa-receipt me-2"></i>Checkout & Order Review
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowCheckoutModal(false)}></button>
              </div>

              <div className="modal-body p-4" style={{ maxHeight: '75vh', overflowY: 'auto' }}>
                <form id="checkoutForm" onSubmit={handleFinalOrderSubmit}>
                  
                  <div className="mb-4">
                    <h6 className="fw-bold text-dark border-bottom pb-2">
                      <i className="fa-solid fa-pills me-2 text-primary"></i>1. Selected Medicines
                    </h6>
                    
                    <div className="list-group mb-3">
                      {cartItems.map((item) => (
                        <div key={item.id} className="list-group-item d-flex align-items-center justify-content-between p-3 border-0 bg-light mb-2 rounded-3">
                          <div className="d-flex align-items-center gap-3">
                            <img src={item.img || "https://via.placeholder.com/50"} alt={item.medicineName} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                            <div>
                              <h6 className="mb-0 fw-bold">{item.medicineName}</h6>
                              <small className="text-muted">₹{item.price} each</small>
                            </div>
                          </div>

                          <div className="d-flex align-items-center gap-3">
                            <div className="btn-group btn-group-sm">
                              <button type="button" className="btn btn-outline-secondary" onClick={() => handleQuantityChange(item.id, item.cartQuantity || 1, -1)}>-</button>
                              <span className="btn btn-light disabled text-dark fw-bold px-3">{item.cartQuantity || 1}</span>
                              <button type="button" className="btn btn-outline-secondary" onClick={() => handleQuantityChange(item.id, item.cartQuantity || 1, 1)}>+</button>
                            </div>
                            <span className="fw-bold text-success" style={{ minWidth: '70px', textAlign: 'right' }}>
                              ₹{(item.price || 0) * (item.cartQuantity || 1)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6 className="fw-bold text-dark border-bottom pb-2">
                      <i className="fa-solid fa-truck-fast me-2 text-primary"></i>2. Delivery Address
                    </h6>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Full Name</label>
                        <input type="text" className="form-control" name="fullName" required value={deliveryDetails.fullName} onChange={handleInputChange} placeholder="Enter your full name" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Contact Number</label>
                        <input type="text" className="form-control" name="phone" required value={deliveryDetails.phone} onChange={handleInputChange} placeholder="10-digit mobile number" />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-bold">Delivery Address</label>
                        <textarea className="form-control" name="address" rows="2" required value={deliveryDetails.address} onChange={handleInputChange} placeholder="House no., Street, Landmark"></textarea>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">City</label>
                        <input type="text" className="form-control" name="city" required value={deliveryDetails.city} onChange={handleInputChange} placeholder="City name" />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-bold">Pincode</label>
                        <input type="text" className="form-control" name="pincode" required value={deliveryDetails.pincode} onChange={handleInputChange} placeholder="6-digit pincode" />
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h6 className="fw-bold text-dark border-bottom pb-2">
                      <i className="fa-solid fa-credit-card me-2 text-primary"></i>3. Select Payment Method
                    </h6>
                    <div className="row g-2">
                      <div className="col-md-6">
                        <div className="form-check p-3 border rounded-3 bg-light">
                          <input className="form-check-input" type="radio" name="paymentMethod" id="payRazorpay" value="RAZORPAY" checked={deliveryDetails.paymentMethod === "RAZORPAY"} onChange={handleInputChange} />
                          <label className="form-check-label fw-bold" htmlFor="payRazorpay">
                            <i className="fa-solid fa-shield-halved text-primary me-2"></i>Online / UPI (Razorpay)
                          </label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-check p-3 border rounded-3 bg-light">
                          <input className="form-check-input" type="radio" name="paymentMethod" id="payCOD" value="COD" checked={deliveryDetails.paymentMethod === "COD"} onChange={handleInputChange} />
                          <label className="form-check-label fw-bold" htmlFor="payCOD">
                            <i className="fa-solid fa-money-bill-1-wave text-success me-2"></i>Cash on Delivery (COD)
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-light rounded-3 border">
                    <div className="d-flex justify-content-between mb-1">
                      <span>Subtotal:</span>
                      <span className="fw-semibold">₹{subtotal}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                      <span>Delivery Fee:</span>
                      <span className="fw-semibold">{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</span>
                    </div>
                    <hr className="my-2" />
                    <div className="d-flex justify-content-between fs-5 fw-bold text-dark">
                      <span>Total Payable:</span>
                      <span className="text-primary">₹{grandTotal}</span>
                    </div>
                  </div>

                </form>
              </div>

              <div className="modal-footer border-0 px-4 pb-4">
                <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowCheckoutModal(false)}>
                  Cancel
                </button>
                <button type="submit" form="checkoutForm" className="btn btn-primary rounded-pill px-5 fw-bold">
                  Confirm & Place Order (₹{grandTotal})
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Cart;