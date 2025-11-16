import React from "react";
import { Link } from "react-router-dom"; // ✅ Use React Router

const PatientFooter = () => {
  return (
    <footer
      className="footer_section"
      style={{ backgroundColor: "#2563eb", color: "#fff", padding: "40px 0" }}
    >
      <div className="container">
        <div className="row">
          {/* Contact */}
          <div className="col-md-6 col-lg-3 footer_col">
            <div className="footer_contact">
              <h4 style={{ color: "#e0f2fe" }}>Reach at..</h4>
              <div className="contact_link_box">
                <Link to="/location" style={{ color: "#fff" }}>
                  <i className="fa fa-map-marker" aria-hidden="true" />
                  <span style={{ marginLeft: "8px" }}>Location</span>
                </Link>
                <Link to="/contact" style={{ color: "#fff" }}>
                  <i className="fa fa-phone" aria-hidden="true" />
                  <span style={{ marginLeft: "8px" }}>Call +01 1234567890</span>
                </Link>
                <Link to="/contact" style={{ color: "#fff" }}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                  <span style={{ marginLeft: "8px" }}>demo@gmail.com</span>
                </Link>
              </div>
            </div>
            {/* Social */}
            <div className="footer_social mt-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#e0f2fe", marginRight: "10px" }}
              >
                <i className="fa fa-facebook" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#e0f2fe", marginRight: "10px" }}
              >
                <i className="fa fa-twitter" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#e0f2fe", marginRight: "10px" }}
              >
                <i className="fa fa-linkedin" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#e0f2fe", marginRight: "10px" }}
              >
                <i className="fa fa-instagram" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* About */}
          <div className="col-md-6 col-lg-3 footer_col">
            <div className="footer_detail">
              <h4 style={{ color: "#e0f2fe" }}>About</h4>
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
              <h4 style={{ color: "#e0f2fe" }}>Links</h4>
              <div className="footer_links">
                <Link to="/" style={{ color: "#fff" }}>
                  Home
                </Link>
                <Link to="/about" style={{ color: "#fff" }}>
                  About
                </Link>
                <Link to="/departments" style={{ color: "#fff" }}>
                  Departments
                </Link>
                <Link to="/doctor" style={{ color: "#fff" }}>
                  Doctors
                </Link>
                <Link to="/contact" style={{ color: "#fff" }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-md-6 col-lg-3 footer_col">
            <h4 style={{ color: "#e0f2fe" }}>Newsletter</h4>
            <form action="#">
              <input
                type="email"
                placeholder="Enter email"
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "none",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  background: "#e0f2fe",
                  color: "#000",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#e0f2fe",
                  color: "#000",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#fff";
                  e.target.style.color = "#2563eb";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#e0f2fe";
                  e.target.style.color = "#000";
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

export default PatientFooter;
