import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image11 from '../assets/images/about.jpg';
import image12 from '../assets/images/about1.jpg';
import image13 from '../assets/images/about2.jpg';

function About() {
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

      <div class="container py-5">

 
  <div class="row align-items-center about-box">


    <div class="col-md-6 text-center">
      <img src={image11} class="img-fluid about-img"/>
    </div>

    <div class="col-md-6">
      <h2 class="fw-bold">About Our Audio Store</h2>
      <p>
        We provide high-quality audio products like headphones, speakers,
        earbuds, and smart devices. Our goal is to give the best sound
        experience with modern technology.
      </p>
      <p>
        We focus on quality, affordability, and customer satisfaction.
        Explore our wide range of products and enjoy powerful sound.
      </p>
      <p>Our audio store offers high-quality headphones, speakers, and smart devices.
We focus on delivering the best sound experience with modern technology.
Our products are affordable, durable, and designed for everyday use.
We aim to provide excellent customer service and fast delivery.
Your satisfaction is our priority, and we bring music closer to you.</p>
      <button class="btn btn-light">Shop Now</button>
    </div>

  </div>

</div>

    <div class="container py-5">


  <div class="row product-box align-items-center mb-5">
    <div class="col-md-6 text-center">
      <img src={image12} class="img-fluid product-img"/>
    </div>
    <div class="col-md-6">
      <h2 class="fw-bold">Wireless Earbuds</h2>
      <p class="price">$150 <span class="old-price">$200</span></p>
      <p>Enjoy seamless music with compact design and powerful bass.</p>
      <ul>
        <p>✔ Touch Controls</p>
        <p>✔ Fast Charging</p>
        <p>✔ Noise Isolation</p>
        <p>✔ Pocket Friendly</p>
      </ul>
      <button class="btn btn-buy me-2">Buy Now</button>
      <button class="btn btn-outline-primary">Add to Cart</button>
    </div>
  </div>


  <div class="row product-box align-items-center mb-5 flex-md-row-reverse">
    <div class="col-md-6 text-center">
      <img src="https://images.unsplash.com/photo-1589003077984-894e133dabab" class="img-fluid product-img"/>
    </div>
    <div class="col-md-6">
      <h2 class="fw-bold">Bluetooth Speaker</h2>
      <p class="price">$180 <span class="old-price">$220</span></p>
      <p>Portable speaker with deep bass and long-lasting battery.</p>
      <ul>
        <p>✔ Waterproof</p>
        <p>✔ 15 Hours Playtime</p>
        <p>✔ Strong Bass</p>
        <p>✔ Compact Design</p>
      </ul>
      <button class="btn btn-buy me-2">Buy Now</button>
      <button class="btn btn-outline-primary">Add to Cart</button>
    </div>
  </div>

 
  <div class="row product-box align-items-center mb-5">
    <div class="col-md-6 text-center">
      <img src={image13} class="img-fluid product-img"/>
    </div>
    <div class="col-md-6">
      <h2 class="fw-bold">Smart Watch</h2>
      <p class="price">$120 <span class="old-price">$160</span></p>
      <p>Track your fitness and stay connected with smart features.</p>
      <ul>
        <p>✔ Heart Rate Monitor</p>
        <p>✔ Fitness Tracking</p>
        <p>✔ Call Notifications</p>
        <p>✔ Stylish Design</p>
      </ul>
      <button class="btn btn-buy me-2">Buy Now</button>
      <button class="btn btn-outline-primary">Add to Cart</button>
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

export default About;