import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../CSS/Admin.css';
import axios from 'axios';

const AdminDashboard = () => {
  const navigate = useNavigate();

  // ==========================================
  // MODIFIED: State initialization now checks localStorage first.
  // If no tab is saved, it falls back to 'dashboard'.
  // ==========================================
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('adminActiveTab') || 'dashboard';
  });

  // ==========================================
  // MODIFIED: Helper function to switch tabs and save the selection to localStorage.
  // This ensures the tab state survives page refreshes.
  // ==========================================
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    localStorage.setItem('adminActiveTab', tabName);
  };

  // Backend Data States
  const [medicines, setMedicines] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  // Form State matched with Spring Boot Medicine Entity (Lower Camel Case)
  const [newMedicine, setNewMedicine] = useState({
    medicineName: '',
    medicineDescription: '',
    manufacturerName: '',
    manufactureDate: '',
    expiryDate: '',
    ingredients: '',
    quantity: 0,
    price: 0,
    img: ''
  });

  // Modal State for Editing Medicine
  const [showModal, setShowModal] = useState(false);
  const [editMedicine, setEditMedicine] = useState({
    id: null,
    medicineName: '',
    medicineDescription: '',
    manufacturerName: '',
    manufactureDate: '',
    expiryDate: '',
    ingredients: '',
    quantity: 0,
    price: 0,
    img: ''
  });

  // Fetch medicines from backend API
  const fetchMedicines = useCallback(() => {
    axios.get("http://localhost:8080/medicines/viewall")
      .then((response) => {
        setMedicines(response.data);
        console.log("Fetched Medicine: ", response.data);
      })
      .catch((error) => {
        console.error("Error fetching medicines: ", error);
      });
  }, []);

  // useEffect(() => {
  //   fetchMedicines();
  // }, [fetchMedicines]);

  // Open Modal & Populate Selected Medicine Data
  const handleEditClick = (medicine) => {
    setEditMedicine({
      id: medicine.id,
      medicineName: medicine.medicineName || '',
      medicineDescription: medicine.medicineDescription || '',
      manufacturerName: medicine.manufacturerName || '',
      manufactureDate: medicine.manufactureDate || '',
      expiryDate: medicine.expiryDate || medicine.expiryDate || '',
      ingredients: medicine.ingredients || '',
      quantity: medicine.quantity || 0,
      price: medicine.price || 0,
      img: medicine.img || ''
    });
    setShowModal(true);
  };

  // Submit Updated Medicine Details
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:8080/medicines/update/${editMedicine.id}`, editMedicine);
      alert("Medicine Updated Successfully!");
      setShowModal(false);
      fetchMedicines(); // Refresh UI after update
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update medicine.");
    }
  };

  // Handle Input Changes for Add Form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMedicine({
      ...newMedicine,
      [name]: value
    });
  };

  // Handle Logout & Navigation to Login Page
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      // ==========================================
      // MODIFIED: Optional cleanup of stored tab on logout so future loggers start fresh
      // ==========================================
      localStorage.removeItem('adminActiveTab');
      navigate('/login');
    }
  };

  // Handle Delete Medicine
const handleDeleteClick = async (id) => {
  if (window.confirm("Are you sure you want to delete this medicine?")) {
    try {
      // Calls your Spring Boot @DeleteMapping("/delete/{id}") endpoint
      await axios.delete(`http://localhost:8080/medicines/deletebyid/${id}`);
      alert("Medicine deleted successfully!");
      fetchMedicines(); // Refresh the list from the database
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete medicine.");
    }
  }
};

// API Fetch for Users
const fetchUsers = useCallback(() => {
  axios.get("http://localhost:8080/users/viewall")
    .then((response) => {
      setUsers(response.data);
      console.log("Fetched Users: ", response.data);
    })
    .catch((error) => {
      console.error("Error fetching users: ", error);
    });
}, []);

// Fetch both medicines and users on mount
useEffect(() => {
  fetchMedicines();
  fetchUsers(); // 👈 Add this line
}, [fetchMedicines, fetchUsers]); // 👈 Add fetchUsers to dependency array


const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:8080/medicines/add`, newMedicine);
      alert("Medicine Added Successfully!");
      setNewMedicine({
        medicineName: '',
        medicineDescription: '',
        manufacturerName: '',
        manufactureDate: '',
        expiryDate: '',
        ingredients: '',
        quantity: 0,
        price: 0,
        img: ''
      })
      fetchMedicines(); 
      setActiveTab('view-medicines');
    } catch (err) {
      console.error("Adding error:", err);
      alert("Failed to Add medicine.");
    }
  };

  const toggleStatus = (id) => {
  setUsers((prevUsers) =>
    prevUsers.map((user) =>
      user.id === id
        ? { ...user, active: !user.active }
        : user
    )
  );
};


// Handle

  // ==========================================
  // SWITCH CASE CONTENT RENDERER
  // ==========================================
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="content-body">
            <h4 className="page-title text-center mb-4">
              Dashboard Overview <i className="fa-solid fa-chart-simple text-primary"></i>
            </h4>
            
            {/* STAT CARDS */}
            <div className="row g-4 mb-4">
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="stat-card shadow-sm rounded-3 bg-white p-3 border-start border-primary border-4">
                  <span className="text-muted small fw-semibold">Total Medicines</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">{medicines.length}</h3>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="stat-card shadow-sm rounded-3 bg-white p-3 border-start border-success border-4">
                  <span className="text-muted small fw-semibold">Total Registered Users</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">{users.length}</h3>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-4">
                <div className="stat-card shadow-sm rounded-3 bg-white p-3 border-start border-warning border-4">
                  <span className="text-muted small fw-semibold">Total Orders</span>
                  <h3 className="fw-bold text-dark mt-1 mb-0">{orders.length}</h3>
                </div>
              </div>
            </div>

            {/* QUICK ACTIVITY SUMMARY */}
            <div className="med-table-card shadow-sm rounded-3 bg-white p-4">
              <h6 className="fw-bold mb-3 text-secondary">Quick Activity Summary</h6>
              <p className="text-muted small mb-0">
                Welcome to your MediShop Admin Panel. Select an option from the sidebar to manage your store's inventory, review registered customers, or monitor customer orders.
              </p>
            </div>
          </div>
        );

      case 'view-medicines':
        return (
          <div className="content-body">
            <h4 className="page-title text-center mb-4">
              All Medicines <i className="fa-solid fa-pills text-primary"></i>
            </h4>
            {medicines.length === 0 ? (
              <div className="empty-state text-center py-5 bg-white rounded-3 shadow-sm">
                <p className="text-muted m-0">No medicines available in database.</p>
              </div>
            ) : (
              <div className="row g-4">
                {medicines.map((medicine) => (
                  <div className="col-12 col-md-6 col-lg-4" key={medicine.id}>
                    <div className="med-card">
                      <div className="med-img-wrapper">
                        <img
                          src={medicine.img || 'https://via.placeholder.com/200?text=No+Image'}
                          alt={medicine.medicineName}
                          className="med-img"
                        />
                      </div>
                      <div className="p-3 text-center">
                        <h6 className="fw-bold mb-2 text-dark">{medicine.medicineName}</h6>
                        <p className="med-info mb-1">
                          <strong>Manufacturer:</strong> {medicine.manufacturerName}
                        </p>
                        <p className="med-info mb-1">
                          <strong>Quantity:</strong> {medicine.quantity}
                        </p>
                        <p className="med-info mb-1">
                          <strong>Expiry:</strong> {medicine.expiryDate || medicine.expiryDate}
                        </p>
                        <h5 className="price-tag fw-bold mt-2 mb-3">₹{medicine.price}</h5>

                        <div className="d-flex justify-content-between align-items-center w-100 mt-3">
                          <button 
                            type="button"
                            className="btn btn-outline-primary btn-sm rounded-circle d-inline-flex align-items-center justify-content-center p-0"
                            style={{ width: '32px', height: '32px' }}
                            onClick={() => handleEditClick(medicine)}
                          >
                            <i className="fa-solid fa-pen"></i>
                          </button>
                          <button 
                            type="button"
                            className="btn btn-outline-danger btn-sm rounded-circle d-inline-flex align-items-center justify-content-center p-0" 
                            onClick={() => handleDeleteClick(medicine.id)}
                            style={{ width: '32px', height: '32px' }}
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* EDIT MEDICINE MODAL */}
            {showModal && (
              <div className="custom-modal-backdrop">
                <div className="custom-modal-content">
                  <div className="modal-header pb-3 mb-3 border-bottom d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold m-0">Edit Medicine Details</h5>
                    <button 
                      type="button" 
                      className="btn-close" 
                      onClick={() => setShowModal(false)}
                    ></button>
                  </div>

                  <form onSubmit={handleUpdateSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-medium">Medicine Name</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={editMedicine.medicineName}
                          onChange={(e) => setEditMedicine({...editMedicine, medicineName: e.target.value})}
                          required
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-medium">Manufacturer Name</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={editMedicine.manufacturerName}
                          onChange={(e) => setEditMedicine({...editMedicine, manufacturerName: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-medium">Description</label>
                      <textarea 
                        className="form-control" 
                        rows="2"
                        value={editMedicine.medicineDescription}
                        onChange={(e) => setEditMedicine({...editMedicine, medicineDescription: e.target.value})}
                      ></textarea>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-medium">Manufacture Date</label>
                        <input 
                          type="date" 
                          className="form-control" 
                          value={editMedicine.manufactureDate}
                          onChange={(e) => setEditMedicine({...editMedicine, manufactureDate: e.target.value})}
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-medium">Expiration Date</label>
                        <input 
                          type="date" 
                          className="form-control" 
                          value={editMedicine.expiryDate}
                          onChange={(e) => setEditMedicine({...editMedicine, expiryDate: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-4 mb-3">
                        <label className="form-label fw-medium">Quantity</label>
                        <input 
                          type="number" 
                          className="form-control" 
                          value={editMedicine.quantity}
                          onChange={(e) => setEditMedicine({...editMedicine, quantity: parseInt(e.target.value) || 0})}
                        />
                      </div>
                      <div className="col-md-4 mb-3">
                        <label className="form-label fw-medium">Price (₹)</label>
                        <input 
                          type="number" 
                          step="0.01"
                          className="form-control" 
                          value={editMedicine.price}
                          onChange={(e) => setEditMedicine({...editMedicine, price: parseFloat(e.target.value) || 0})}
                        />
                      </div>
                      <div className="col-md-4 mb-3">
                        <label className="form-label fw-medium">Ingredients</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={editMedicine.ingredients}
                          onChange={(e) => setEditMedicine({...editMedicine, ingredients: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-medium">Image URL</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={editMedicine.img}
                        onChange={(e) => setEditMedicine({...editMedicine, img: e.target.value})}
                      />
                    </div>

                    <div className="d-flex justify-content-end gap-2 border-top pt-3">
                      <button 
                        type="button" 
                        className="btn btn-secondary" 
                        onClick={() => setShowModal(false)}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary px-4">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        );

      case 'view-users':
        return (
          <div className="content-body">
            <h4 className="page-title text-center mb-4">
              Registered Users <i className="fa-regular fa-user text-primary"></i>
            </h4>
            <div className="med-table-card shadow-sm rounded-3 bg-white p-3">
              {users.length === 0 ? (
                <div className="empty-state text-center py-4">
                  <p className="text-muted m-0">No users registered yet.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>User ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Contact</th>
                        <th>Gender</th>
                        <th>Role</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td>#{u.id}</td>
                          <td className="fw-medium">{u.fullName}</td>
                          <td>{u.email}</td>
                          <td>{u.contact}</td>
                          <td>{u.gender}</td>
                          <td>
                            <span className="badge bg-teal-subtle text-teal">
                              {u.role || 'USER'}
                            </span>
                          </td>
                         
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="form-check form-switch mb-0">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  checked={u.active}
                                  onChange={() => toggleStatus(u.id)}
                                />
                              </div>

                              <span
                                className={`badge ${
                                  u.active
                                    ? "bg-success-subtle text-success"
                                    : "bg-danger-subtle text-danger"
                                }`}
                              >
                                {u.active ? "Active" : "Inactive"}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );

      case 'view-orders':
        return (
          <div className="content-body">
            <h4 className="page-title text-center mb-4">
              Customer Orders <i className="fa-solid fa-list text-primary"></i>
            </h4>
            <div className="med-table-card shadow-sm rounded-3 bg-white p-3">
              {orders.length === 0 ? (
                <div className="empty-state text-center py-4">
                  <p className="text-muted m-0">No orders placed yet.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Medicine</th>
                        <th>Quantity</th>
                        <th>Total Amount</th>
                        <th>Order Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td>#{order.id}</td>
                          <td className="fw-medium">{order.userName}</td>
                          <td>{order.medicineName}</td>
                          <td>{order.quantity}</td>
                          <td className="fw-bold text-success">₹{order.totalPrice}</td>
                          <td>{order.orderDate}</td>
                          <td>
                            <span className="badge bg-warning text-dark">
                              {console.log(order.active)}
                              {order.active || 'PENDING'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );

      case 'add-medicine':
        return (
          <div className="content-body">
            <h4 className="page-title text-center mb-4">
              Add New Medicine <i className="fa-solid fa-user-plus text-primary"></i>
            </h4>
            <div className="med-form-card shadow-sm rounded-3 bg-white p-4">
              <form onSubmit={handleAddMedicine}>
                <div className="mb-3">
                  <label className="form-label fw-medium">Medicine Name</label>
                  <input
                    type="text"
                    name="medicineName"
                    className="form-control"
                    placeholder="Enter medicine name"
                    value={newMedicine.medicineName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium">Description</label>
                  <textarea
                    name="medicineDescription"
                    className="form-control"
                    rows="2"
                    placeholder="Enter short description..."
                    value={newMedicine.medicineDescription}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium">Manufacturer Name</label>
                  <input
                    type="text"
                    name="manufacturerName"
                    className="form-control"
                    placeholder="Enter manufacturer name"
                    value={newMedicine.manufacturerName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Manufacture Date</label>
                    <input
                      type="date"
                      name="manufactureDate"
                      className="form-control"
                      value={newMedicine.manufactureDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Expiration Date</label>
                    <input
                      type="date"
                      name="expiryDate"
                      className="form-control"
                      value={newMedicine.expiryDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Quantity</label>
                    <input
                      type="number"
                      name="quantity"
                      className="form-control"
                      placeholder="0"
                      value={newMedicine.quantity}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Price (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      name="price"
                      className="form-control"
                      placeholder="0.00"
                      value={newMedicine.price}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Ingredients</label>
                    <input
                      type="text"
                      name="ingredients"
                      className="form-control"
                      placeholder="Active ingredients"
                      value={newMedicine.ingredients}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium">Image URL</label>
                  <input
                    type="text"
                    name="img"
                    className="form-control"
                    placeholder="Paste image URL here"
                    value={newMedicine.img}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 mt-2 py-2 fw-semibold">
                  Save Medicine
                </button>
              </form>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-5">
            <p className="text-muted">Select an option from the sidebar.</p>
          </div>
        );
    }
  };

  return (
    <div className="medishop-admin-container">
      {/* SIDEBAR NAVIGATION */}
      <aside className="medishop-sidebar">
        <div className="sidebar-brand-box">
          <h2 className="logo m-0">
            <span className="medi">Medi</span>
            <span className="shop">Shop</span>
          </h2>
          <span className="admin-badge">Admin</span>
        </div>

        {/* ==========================================
            MODIFIED: Updated onClick listeners below to call handleTabChange(...) 
            instead of direct setActiveTab(...)
           ========================================== */}
        <ul className="sidebar-menu-list">
          <li
            className={`sidebar-menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleTabChange('dashboard')}
          >
            Dashboard
          </li>
          <li
            className={`sidebar-menu-item ${activeTab === 'view-medicines' ? 'active' : ''}`}
            onClick={() => handleTabChange('view-medicines')}
          >
            View All Medicines
          </li>
          <li
            className={`sidebar-menu-item ${activeTab === 'view-users' ? 'active' : ''}`}
            onClick={() => handleTabChange('view-users')}
          >
            View All Users
          </li>
          <li
            className={`sidebar-menu-item ${activeTab === 'view-orders' ? 'active' : ''}`}
            onClick={() => handleTabChange('view-orders')}
          >
            View All Orders
          </li>
          <li
            className={`sidebar-menu-item ${activeTab === 'add-medicine' ? 'active' : ''}`}
            onClick={() => handleTabChange('add-medicine')}
          >
            Add New Medicine
          </li>
        </ul>

        {/* LOGOUT BUTTON */}
        <div className="sidebar-footer">
          <button type="button" className="btn btn-danger-custom w-100" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="medishop-main-content">
        {renderTabContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;