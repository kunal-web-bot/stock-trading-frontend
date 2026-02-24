import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className='container p-1'>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          
          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img 
              className='p-2 mx-5' 
              style={{ width: "30%" }} 
              src='media/images/logo.svg' 
              alt="Logo"
            />
          </Link>

     
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto gap-4">

              <li className="nav-item">
                <Link className="nav-link active" to="/signup">SignUp</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/products">Products</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/pricing">Pricing</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/support">Support</Link>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </div>
  );
}

export default Navbar;
