import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import  image1 from "../assets/images/home.jpg";

function Home() {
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


    <>
      {/* HERO SECTION */}
      <div className="container mb-5">
        <div className="row align-items-center hero-box">

          <div className="col-md-6 text-black">
            <h2 className="fw-bold">Elevate Your Audio Journey</h2>
            <p>
              Discover premium headphones, speakers, and accessories 
              designed for powerful sound and modern lifestyle.
            </p>
            <button className="btn btn-light me-2">Shop Now</button>
            <button className="btn btn-outline-dark">Learn More</button>
          </div>

          <div className="col-md-6 text-center mt-3">
            <img src={image1} className="img-fluid hero-img" />
          </div>

        </div>
      </div>

 <div class="hero mb-5">
    <h1 class="fw-bold">🎧 Feel the Sound Like Never Before</h1>
    <p>Premium audio products for music lovers</p>
    <button class="btn btn-light">Explore Now</button>
  </div>

      {/* FEATURES */}
      <div className="container">
        <h2 className="text-center mb-4">Features Audio Store</h2>

        <div className="row g-4 text-center">

          <div className="col-md-4 col-lg-3">
            <div className="feature-card">🎧<h5>High Quality</h5><p>Crystal sound</p></div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="feature-card">⚡<h5>Fast Delivery</h5><p>Quick shipping</p></div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="feature-card">💰<h5>Best Price</h5><p>Affordable deals</p></div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="feature-card">🔋<h5>Battery</h5><p>Long usage</p></div>
          </div>

        </div>
      </div>

      {/* REVIEWS */}
      <div className="container mt-5">
        <h4 className="text-center mb-4">Customer Reviews</h4>

        <div className="row g-4 text-center mb-4">

          <div className="col-md-4">
            <div className="review-card p-3">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" className="review-img mb-2"/>
              <h6>Arun</h6>
              <p>⭐⭐⭐⭐⭐</p>
              <p>Excellent sound quality!</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="review-card p-3">
              <img src="https://randomuser.me/api/portraits/women/45.jpg" className="review-img mb-2"/>
              <h6>Priya</h6>
              <p>⭐⭐⭐⭐☆</p>
              <p>Very comfortable.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="review-card p-3">
              <img src="https://randomuser.me/api/portraits/men/55.jpg" className="review-img mb-2"/>
              <h6>Rahul</h6>
              <p>⭐⭐⭐⭐⭐</p>
              <p>Great battery life.</p>
            </div>
          </div>

        </div>
      </div>
    </>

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

export default Home;