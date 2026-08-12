import axios from 'axios';
import React, { useCallback, useEffect, useState } from 'react';

const HomePage = () => {

   const [medicines, setMedicines] = useState([]);


  useEffect(()=>{

     axios.get("http://localhost:8080/medicines/viewall")
      .then((response) => {
        setMedicines(response.data);
        console.log("Fetched Medicine: ", response.data);
      })
      .catch((error) => {
        console.error("Error fetching medicines: ", error);
      });

  },[]);
   
 
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-light py-5 position-relative overflow-hidden">
        <div className="container py-4">
          <div className="row align-items-center gy-4">
            
            {/* Left Content Column */}
            <div className="col-lg-6">
              <span className="badge bg-primary-subtle text-primary fw-semibold px-3 py-2 rounded-pill mb-3">
                High-Demand Equipment
              </span>
              <h1 className="display-4 fw-bold text-dark mb-3">
                GET <span className="text-warning">30% OFF</span>
              </h1>
              <p className="lead text-muted mb-4 fs-6">
                Effective For Cough, Wheezing, Asthma, COPD, Bronchitis And Other Respiratory tract disorders
              </p>
              <div className="d-flex gap-3">
                <button className="btn btn-primary btn-lg px-4 fs-6 fw-semibold" type="button">
                  View Details
                </button>
                <button className="btn btn-outline-primary btn-lg px-4 fs-6 fw-semibold" type="button">
                  Purchase
                </button>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="col-lg-6 position-relative text-center d-flex justify-content-center align-items-center">
                {/* Main Product Image */}
            <img src="https://images.pexels.com/photos/20140027/pexels-photo-20140027.jpeg" alt="Product Showcase" className="img-fluid position-relative"/>
            </div>

          </div>
        </div>
      </section>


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


                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

           
          </div>


    </main>
  );
};

export default HomePage;