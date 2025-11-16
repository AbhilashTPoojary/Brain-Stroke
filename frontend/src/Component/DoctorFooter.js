import React from "react";
import { Link } from "react-router-dom";

const DoctorFooter = () => {
  return (
    <footer
      className="footer_section"
      style={{ backgroundColor: "#0668f1ff", color: "#fff" }}
    >
      <div className="container">
        <div className="row">
          {/* Contact */}
          <div className="col-md-6 col-lg-3 footer_col">
            <div className="footer_contact">
              <h4>Reach at..</h4>
              <div className="contact_link_box">
                <Link to="/location" style={{ color: "#fff" }}>
                  <i className="fa fa-map-marker" aria-hidden="true" />
                  <span style={{ marginLeft: "8px" }}>Location</span>
                </Link>
                <a href="tel:+011234567890" style={{ color: "#fff" }}>
                  <i className="fa fa-phone" aria-hidden="true" />
                  <span style={{ marginLeft: "8px" }}>Call +01 1234567890</span>
                </a>
                <a href="mailto:demo@gmail.com" style={{ color: "#fff" }}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                  <span style={{ marginLeft: "8px" }}>demo@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="footer_social">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-facebook" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-twitter" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-linkedin" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-instagram" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* About */}
          <div className="col-md-6 col-lg-3 footer_col">
            <div className="footer_detail">
              <h4>About</h4>
              <p>
                Beatae provident nobis mollitia magnam voluptatum, unde dicta
                facilis minima veniam corporis laudantium alias tenetur eveniet
                illum reprehenderit fugit a delectus officiis blanditiis ea.
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="col-md-6 col-lg-2 mx-auto footer_col">
            <div className="footer_link_box">
              <h4>Links</h4>
              <div className="footer_links">
                <Link className="active" to="/">
                  Home
                </Link>
                <Link to="/about">About</Link>
                <Link to="/departments">Departments</Link>
                <Link to="/doctors">Doctors</Link>
                <Link to="/contact">Contact Us</Link>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-md-6 col-lg-3 footer_col">
            <h4>Newsletter</h4>
            <form action="#">
              <input
                type="email"
                placeholder="Enter email"
                style={{ padding: "8px", borderRadius: "4px", border: "none" }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#fff",
                  color: "#0668f1ff",
                  border: "none",
                  padding: "8px 16px",
                  marginLeft: "5px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        
      </div>
    </footer>
  );
};

export default DoctorFooter;
