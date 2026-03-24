import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image1 from '../assets/images/p1.jpg';
import image2 from '../assets/images/p2.jpg';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/p4.jpg';
import image5 from '../assets/images/p5.jpg';
import image6 from '../assets/images/p6.jpg';
import image7 from '../assets/images/p7.jpg';
import image8 from '../assets/images/p8.jpg';
import image9 from '../assets/images/p9.jpg';
import image10 from '../assets/images/p10.jpg';
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

 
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
      
<div className="container">

  <h4 className="mt-5 mb-4 text-center fw-bold">Shop By Category</h4>

  <div className="row text-center g-4 justify-content-center">

    <div className="col-6 col-md-4 col-lg-2">
      <div className="card category-card p-3">
        <img src={image1} className="img-fluid mb-2 category-img"/>
        <h6>Speakers</h6>
        <p>Powerful sound</p>
      </div>
    </div>

    <div className="col-6 col-md-4 col-lg-2">
      <div className="card category-card p-3">
        <img src={image2} className="img-fluid mb-2 category-img"/>
        <h6>Headphones</h6>
        <p>Premium audio</p>
      </div>
    </div>

    <div className="col-6 col-md-4 col-lg-2">
      <div className="card category-card p-3">
        <img src={image3} className="img-fluid mb-2 category-img"/>
        <h6>Earbuds</h6>
        <p>Wireless freedom</p>
      </div>
    </div>

    <div className="col-6 col-md-4 col-lg-2">
      <div className="card category-card p-3">
        <img src={image4} className="img-fluid mb-2 category-img"/>
        <h6>Accessories</h6>
        <p>Cables & chargers</p>
      </div>
    </div>

    <div className="col-6 col-md-4 col-lg-2">
      <div className="card category-card p-3">
        <img src={image5} className="img-fluid mb-2 category-img"/>
        <h6>Smart Devices</h6>
        <p>Modern tech</p>
      </div>
    </div>

    <div className="col-6 col-md-4 col-lg-2">
      <div className="card category-card p-3">
        <img src={image6} className="img-fluid mb-2 category-img"/>
        <h6>Wireless Tech</h6>
        <p>Smart lifestyle</p>
      </div>
    </div>

  </div>

  </div>
  <div className="container">

  <h4 className="text-center fw-bold mt-5 mb-5">Featured Products</h4>

  <div className="row g-4 text-center justify-content-center mb-5">

    <div className="col-12 col-sm-6 col-md-3">
      <div className="card product-card h-100">
        <img src={image7} className="card-img-top product-img"/>
        <div className="card-body">
          <h6>AirPods Pro</h6>
          <p>$270</p>
          <button className="btn btn-sm btn-primary">Buy Now</button>
        </div>
      </div>
    </div>

    <div className="col-12 col-sm-6 col-md-3">
      <div className="card product-card h-100">
        <img src={image8} className="card-img-top product-img"/>
        <div className="card-body">
          <h6>Headset</h6>
          <p>$250</p>
          <button className="btn btn-sm btn-primary">Buy Now</button>
        </div>
      </div>
    </div>

    <div className="col-12 col-sm-6 col-md-3">
      <div className="card product-card h-100">
        <img src={image9} className="card-img-top product-img"/>
        <div className="card-body">
          <h6>Speaker</h6>
          <p>$240</p>
          <button className="btn btn-sm btn-primary">Buy Now</button>
        </div>
      </div>
    </div>

    <div className="col-12 col-sm-6 col-md-3">
      <div className="card product-card h-100">
        <img src={image10} className="card-img-top product-img"/>
        <div className="card-body">
          <h6>Smart Watch</h6>
          <p>$180</p>
          <button className="btn btn-sm btn-primary">Buy Now</button>
        </div>
      </div>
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

export default product;