import React from 'react';

const About = () => {
  return (
    <>
      <style>{`
        .about {
          font-family: monospace;
        }
      `}</style>

      {/* Top Banner Section */}
      <section 
        className="py-5 text-center position-relative overflow-hidden about" 
        style={{ 
          backgroundColor: '#e6f2ff', 
          minHeight: '220px'
        }}
      >
        <div className="container py-4">
          {/* Main Title */}
          <h1 className="nav-text fw-bold text-dark mb-2 display-5">
            About Us
          </h1>

          {/* Breadcrumb Navigation */}
          <nav aria-label="breadcrumb">
            <p className="mb-0 text-secondary fs-6">
              <span className="nav-text text-dark fw-medium" style={{ cursor: 'pointer' }}>
                Home
              </span>
              <span className="mx-2 text-muted">&mdash;</span>
              <span className="nav-text text-secondary">About Us</span>
            </p>
          </nav>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-5 bg-white position-relative overflow-hidden about">
        <div className="container py-4">
          <div className="row align-items-center gy-5">
            
            {/* Left Dual Image Showcase with Floating Badge */}
            <div className="col-lg-6 position-relative">
              <div className="row g-3 align-items-center">
                
                {/* Image 1 (Taller) */}
                <div className="col-6">
                  <img 
                    src="https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="Lab Testing" 
                    className="img-fluid rounded-3 shadow-sm w-100"
                    style={{ height: '380px', objectFit: 'cover' }}
                  />
                </div>

                {/* Image 2 (Offset Down) */}
                <div className="col-6">
                  <img 
                    src="https://images.pexels.com/photos/3825368/pexels-photo-3825368.jpeg?auto=compress&cs=tinysrgb&w=600" 
                    alt="Medical Model" 
                    className="img-fluid rounded-3 shadow-sm w-100 mt-4"
                    style={{ height: '340px', objectFit: 'cover' }}
                  />
                </div>
              </div>

              {/* Circular Badge Floating Overlay */}
              <div 
                className="position-absolute bg-primary text-white rounded-circle d-flex flex-column justify-content-center align-items-center text-center shadow-lg border border-4 border-white"
                style={{ 
                  width: '130px', 
                  height: '130px', 
                  bottom: '-20px', 
                  left: '35%', 
                  zIndex: 2 
                }}
              >
                <h3 className="fw-bold mb-0 display-6" style={{ lineHeight: '1' }}>
                  25+
                </h3>
                <span className="fw-semibold fs-6">Years</span>
              </div>
            </div>

            {/* Right Text Content */}
            <div className="col-lg-6 ps-lg-5">
              <h2 className="display-6 fw-bold text-dark mb-4" style={{ color: '#0d1b2a' }}>
                A Faithful and Dedicated Service since 1997
              </h2>
              
              <p className="text-muted mb-4 fs-6">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley of
                type and scrambled it to make a type specimen book.
              </p>
              
              <p className="text-muted mb-0 fs-6">
                It has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default About;