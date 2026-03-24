import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
 style={{background: "linear-gradient(45deg, #3a2d3cff, #f1ab9aff)"}}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
 AUDIO
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
                              <li className="nav-item mx-2">
                                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                              </li>
                           <li className="nav-item mx-2">
                                <Link to="/Products" className="nav-link text-black d-flex align-items-center">product</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                              </li>
                             
                              
                               <li className="nav-item mx-2">
                                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                              </li>                
               
      
              <li className="nav-item mx-2 mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
    
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
<div className="container py-5">

  <h2 className="text-center fw-bold mb-5">Get in Touch 🎧</h2>

  <div className="row contact-box">

    {/* LEFT SIDE - INFO */}
    <div className="col-md-5 contact-info text-white p-4">
      <h4>Contact Information</h4>
      <p>We’d love to hear from you. Reach out for any queries.</p>

      <p>📍 Chennai, India</p>
      <p>📞 +91 98765 43210</p>
      <p>📧 support@audiostore.com</p>

      <div className="mt-3">
        <span className="me-3">🌐</span>
        <span className="me-3">📘</span>
        <span className="me-3">📸</span>
      </div>
    </div>

    {/* RIGHT SIDE - FORM */}
    <div className="col-md-7 bg-white p-4">
      <form>

        <div className="row">
          <div className="col-md-6 mb-3">
            <input type="text" className="form-control" placeholder="Your Name"/>
          </div>

          <div className="col-md-6 mb-3">
            <input type="email" className="form-control" placeholder="Email"/>
          </div>
        </div>

        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Subject"/>
        </div>

        <div className="mb-3">
          <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
        </div>

        <button className="btn btn-contact w-100">Send Message</button>

      </form>
    </div>

  </div>

</div>
<footer class="text-light pt-5 pb-3"  style={{background: "linear-gradient(45deg, #c56b92ff, #22312fff)"}} >

  <div className="container">

    <div className="row">

      {/* BRAND */}
      <div className="col-md-4 mb-4">
        <h4 className="fw-bold">
          <i className="bi bi-headphones me-2"></i> AudioX
        </h4>
        <p>
          Experience premium sound with our latest headphones, speakers, 
          and smart audio devices designed for modern lifestyle.
        </p>
      </div>

      {/* QUICK LINKS */}
      <div className="col-md-2 mb-4">
        <h6 className="fw-bold">Quick Links</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="footer-link text-white">Home</a></li>
          <li><a href="#" className="footer-link text-white">Products</a></li>
          <li><a href="#" className="footer-link text-white">About</a></li>
          <li><a href="#" className="footer-link text-white">Contact</a></li>
        </ul>
      </div>

      {/* CATEGORIES */}
      <div className="col-md-3 mb-4">
        <h6 className="fw-bold">Categories</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="footer-link text-white">Headphones</a></li>
          <li><a href="#" className="footer-link text-white">Speakers</a></li>
          <li><a href="#" className="footer-link text-white">Earbuds</a></li>
          <li><a href="#" className="footer-link text-white">Accessories</a></li>
        </ul>
      </div>

      {/* NEWSLETTER */}
      <div className="col-md-3 mb-4">
        <h6 className="fw-bold">Subscribe</h6>
        <p>Get latest offers & updates</p>

        <div className="input-group mb-3">
          <input type="email" className="form-control" placeholder="Enter email"/>
          <button className="btn btn-subscribe">Join</button>
        </div>

        {/* SOCIAL ICONS */}
        <div className="d-flex gap-3 fs-5">
          <a href="#" className="footer-icon"><i className="bi bi-facebook"></i></a>
          <a href="#" className="footer-icon"><i className="bi bi-instagram"></i></a>
          <a href="#" className="footer-icon"><i className="bi bi-twitter-x"></i></a>
          <a href="#" className="footer-icon"><i className="bi bi-youtube"></i></a>
        </div>
      </div>

    </div>

    <hr className="border-light"/>

    {/* COPYRIGHT */}
    <div className="text-center">
      <p className="mb-0">© 2026 AudioX | All Rights Reserved 🎧</p>
    </div>

  </div>

</footer>



      </>
  );
}

export default Contact;