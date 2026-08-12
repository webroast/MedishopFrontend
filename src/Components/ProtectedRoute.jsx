import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const storedUser = localStorage.getItem("user");

  // Prevent back-button viewing of protected cached pages
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    const handlePopState = () => {
      if (!localStorage.getItem("user")) {
        window.history.pushState(null, "", window.location.href);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Show "You are Logged Out" view if session doesn't exist
  if (!storedUser) {
    return (
      <div className="container text-center py-5 my-5">
        <div className="card shadow-lg border-0 mx-auto p-4" style={{ maxWidth: "480px", borderRadius: "15px" }}>
          <div className="card-body">
            <div className="mb-3 display-3 text-warning">🔒</div>
            <h3 className="fw-bold text-dark mb-2">You are Logged Out</h3>
            <p className="text-muted small mb-4">
              Your session expired due to inactivity or you logged out. Please log in again to access this page.
            </p>
            <Link 
              to="/login" 
              state={{ from: location }} 
              className="btn btn-primary fw-bold px-4 py-2 rounded-pill shadow-sm"
            >
              Click Here to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;