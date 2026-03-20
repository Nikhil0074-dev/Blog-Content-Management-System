import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>Blog CMS</h5>
            <p className="text-muted">
              A powerful content management system for creating and managing your blog.
            </p>
          </div>
          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-muted">Home</Link></li>
              <li><Link to="/dashboard" className="text-muted">Dashboard</Link></li>
              <li><Link to="/create-post" className="text-muted">Create Post</Link></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Connect</h5>
            <div className="social-links">
              <a href="#" className="text-muted me-3"><i className="fab fa-facebook fa-lg"></i></a>
              <a href="#" className="text-muted me-3"><i className="fab fa-twitter fa-lg"></i></a>
              <a href="#" className="text-muted me-3"><i className="fab fa-instagram fa-lg"></i></a>
              <a href="#" className="text-muted"><i className="fab fa-linkedin fa-lg"></i></a>
            </div>
          </div>
        </div>
        <hr className="bg-secondary" />
        <div className="text-center text-muted">
          <p>&copy; {new Date().getFullYear()} Blog CMS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

