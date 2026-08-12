import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserDashboard = () => {
  const [medicines, setMedicines] = useState([]);
  
  // Safe parsing to prevent crashes if user data isn't present
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    axios.get("http://localhost:8080/medicines/viewall")
      .then((response) => {
        setMedicines(response.data);
        console.log("Fetched Medicine: ", response.data);
      })
      .catch((error) => {
        console.error("Error fetching medicines: ", error);
      });
  }, []);

  return (
    <div className="container py-4">
      {/* Centered & Styled Welcome Heading */}
      <div className="text-center my-4">
        <h1 
          className="display-5 fw-normal text-dark" 
          style={{ fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', sans-serif", letterSpacing: '0.5px' }}
        >
          Welcome, <span className="fw-semibold text-primary">{user?.user?.fullName || "User"}</span>
        </h1>
        <p className="text-muted fs-6 fw-light">Manage your health and order your required medicines below</p>
        <hr className="w-25 mx-auto opacity-25 mt-3" />
      </div>

      <div className="content-body">
        <h4 className="page-title text-center mb-4 fw-semibold text-secondary">
          All Medicines <i className="fa-solid fa-pills text-primary ms-1"></i>
        </h4>

        {medicines.length === 0 ? (
          <div className="empty-state text-center py-5 bg-white rounded-3 shadow-sm">
            <p className="text-muted m-0">No medicines available in database.</p>
          </div>
        ) : (
          <div className="row g-4">
            {medicines.map((medicine) => (
              <div className="col-12 col-md-6 col-lg-4" key={medicine.id}>
                {/* overflow-hidden ensures the image respects the rounded corners */}
                <div className="med-card border rounded-3 shadow-sm bg-white h-100 d-flex flex-column overflow-hidden">
                  
                  {/* Edge-to-edge image taking full width */}
                  <div className="w-100">
                    <img
                      src={medicine.img || 'https://via.placeholder.com/200?text=No+Image'}
                      alt={medicine.medicineName}
                      className="w-100"
                      style={{ height: '220px', objectFit: 'cover' }}
                    />
                  </div>

                  {/* Card Body with padding for text */}
                  <div className="p-3 d-flex flex-column flex-grow-1 justify-content-between">
                    <div className="text-center">
                      <h6 className="fw-bold mb-2 text-dark">{medicine.medicineName}</h6>
                      <p className="med-info mb-1 text-muted small">
                        <strong className="text-dark">Manufacturer:</strong> {medicine.manufacturerName}
                      </p>
                      <p className="med-info mb-1 text-muted small">
                        <strong className="text-dark">Quantity:</strong> {medicine.quantity}
                      </p>
                      <p className="med-info mb-1 text-muted small">
                        <strong className="text-dark">Expiry:</strong> {medicine.expiryDate}
                      </p>
                      <h5 className="price-tag fw-bold mt-2 mb-3 text-success">₹{medicine.price}</h5>
                    </div>

                    <div className="d-flex justify-content-center w-100 mt-3">
                      <button type="button" className="btn btn-primary w-100 fw-semibold rounded-2">
                        Add to cart
                      </button>
                    </div>
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;