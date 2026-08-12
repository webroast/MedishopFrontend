import React from 'react'

const Services = () => {
  const servicesList = [
    {
      id: 1,
      icon: 'bi-capsule',
      title: 'Genuine Medicines',
      description: '100% authentic pharmaceuticals sourced directly from certified manufacturers.'
    },
    {
      id: 2,
      icon: 'bi-truck',
      title: 'Express Delivery',
      description: 'Fast and safe doorstep delivery for all your essential medical supplies.'
    },
    {
      id: 3,
      icon: 'bi-heart-pulse',
      title: 'Health Diagnostics',
      description: 'Accurate home test kits and medical equipment for monitoring vital signs.'
    },
    {
      id: 4,
      icon: 'bi-headset',
      title: '24/7 Expert Support',
      description: 'Consult with licensed pharmacists anytime for guidance on dosages and equipment.'
    },
    {
      id: 5,
      icon: 'bi-shield-check',
      title: 'Quality Guaranteed',
      description: 'Strict quality assurance and proper cold-chain storage for sensitive items.'
    },
    {
      id: 6,
      icon: 'bi-percent',
      title: 'Affordable Pricing',
      description: 'Best market rates with regular discounts on essential prescription items.'
    }
  ];

  return (
    <>
      <style>{`
        .services-page {
          font-family: monospace;
        }
        .service-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid #e2e8f0;
        }
        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.08) !important;
        }
      `}</style>

      {/* Header Banner */}
      <section 
        className="py-5 text-center position-relative overflow-hidden services-page" 
        style={{ backgroundColor: '#e6f2ff', minHeight: '220px' }}
      >
        <div className="container py-4">
          <h1 className="nav-text fw-bold text-dark mb-2 display-5">Our Services</h1>
          <nav aria-label="breadcrumb">
            <p className="mb-0 text-secondary fs-6">
              <span className="nav-text text-dark fw-medium" style={{ cursor: 'pointer' }}>
                Home
              </span>
              <span className="mx-2 text-muted">&mdash;</span>
              <span className="nav-text text-secondary">Services</span>
            </p>
          </nav>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-5 bg-white services-page">
        <div className="container py-4">
          <div className="text-center max-w-lg mx-auto mb-5">
            <span className="nav-text badge bg-primary-subtle text-primary fw-semibold px-3 py-2 rounded-pill mb-2">
              What We Offer
            </span>
            <h2 className="nav-text display-6 fw-bold text-dark">
              Comprehensive Healthcare & Supply Solutions
            </h2>
          </div>

          <div className="row g-4">
            {servicesList.map((service) => (
              <div className="col-md-6 col-lg-4" key={service.id}>
                <div className="card h-100 p-4 rounded-4 shadow-sm service-card bg-white">
                  <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-3 mb-3" style={{ width: '50px', height: '50px' }}>
                    <i className={`bi ${service.icon} fs-4`}></i>
                  </div>
                  <h4 className="fw-bold fs-5 text-dark mb-2">{service.title}</h4>
                  <p className="text-muted mb-0 fs-6">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-5 bg-light services-page">
        <div className="container py-3">
          <div className="row align-items-center bg-primary text-white rounded-4 p-4 p-md-5 shadow">
            <div className="col-lg-8 mb-3 mb-lg-0">
              <h3 className="fw-bold mb-2">Need Bulk Medical Supplies or Custom Orders?</h3>
              <p className="mb-0 opacity-75">
                Reach out to our dedicated support team to arrange bulk pricing for clinics, hospitals, or personal care.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <button className="btn btn-light text-primary fw-bold btn-lg px-4" type="button">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services