import React from "react";
import { CiFacebook } from "react-icons/ci";
import { FaInstagramSquare } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 pt-5 pb-3">

      <div className="container">

        <div className="row">

          {/* Column 1 */}
          <div className="col-md-3">
            <h5>Shopify</h5>
            <p className="small">
              Your one-stop online shopping destination for electronics,
              fashion, beauty, and more.
            </p>
          </div>  

          {/* Column 2 */}
          <div className="col-md-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>Home</li>
              <li>Products</li>
              <li>Categories</li>
              <li>Cart</li>
              <li>Login</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-3">
            <h5>Customer Service</h5>
            <ul className="list-unstyled">
              <li>Help Center</li>
              <li>Returns</li>
              <li>Shipping</li>
              <li>Track Order</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="col-md-3">
            <h5>Follow Us</h5>
            <p className="small">Stay connected with us on social media</p>

            <div className="d-flex gap-3"style={{fontSize:'25px'}}>
              <i className="bi bi-facebook" ><CiFacebook /></i>
              <i className="bi bi-instagram"><FaInstagramSquare /></i>
              <i className="bi bi-twitter"><FaWhatsappSquare /></i>
              <i className="bi bi-youtube"><FaTelegram />
</i>
            </div>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © 2025 Shopify Website | All Rights Reserved
          </p>
        </div>

      </div>
    </footer>
  );
}