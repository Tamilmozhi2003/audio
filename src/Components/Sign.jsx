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
      
              <li className="nav-item mx-2  mb-2 px-2">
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
  
   

<section className="py-5">

  <div className="container d-flex justify-content-center align-items-center vh-100">

    <div className="card shadow-lg border-0 p-4 audio-card">

      {/* HEADER */}
      <div className="text-center mb-4">

        <h2 className="fw-bold text-primary">
          <i className="bi bi-headphones me-2"></i> Audio
        </h2>

        <p className="text-muted">
          Create your account to enjoy music
        </p>

      </div>

      {/* FORM */}
      <form>

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input 
            type="text" 
            className="form-control audio-input" 
            placeholder="Enter your name"
          />
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <div className="input-group">
            <span className="input-group-text bg-primary text-white border-0">
              <i className="bi bi-envelope-fill"></i>
            </span>
            <input 
              type="email" 
              className="form-control audio-input" 
              placeholder="Enter your email"
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <div className="input-group">
            <span className="input-group-text bg-primary text-white border-0">
              <i className="bi bi-lock-fill"></i>
            </span>
            <input 
              type="password" 
              className="form-control audio-input" 
              placeholder="Create password"
            />
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-3">
          <label className="form-label">Confirm Password</label>
          <input 
            type="password" 
            className="form-control audio-input" 
            placeholder="Confirm password"
          />
        </div>

        {/* TERMS */}
        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox"/>
          <label className="form-check-label">
            I agree to Terms & Conditions
          </label>
        </div>

        {/* SIGN UP BUTTON */}
        <button className="btn btn-audio w-100 mb-3 fw-bold">
          <i className="bi bi-person-plus-fill me-2"></i> Sign Up
        </button>

        {/* SOCIAL SIGNUP */}
        <div className="text-center mb-3">

          <p className="text-muted">or sign up with</p>

          <div className="d-flex justify-content-center gap-3 fs-4">

            <a href="#" className="text-danger">
              <i className="bi bi-google"></i>
            </a>

            <a href="#" className="text-primary">
              <i className="bi bi-facebook"></i>
            </a>

            <a href="#" className="text-dark">
              <i className="bi bi-apple"></i>
            </a>

          </div>

        </div>

        {/* LOGIN LINK */}
        <div className="text-center">

          <p className="small">
            Already have an account?
            <a href="#" className="text-primary fw-bold text-decoration-none"> Login</a>
          </p>

        </div>

      </form>

    </div>

  </div>

</section>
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