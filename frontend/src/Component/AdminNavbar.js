import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import LogoutButton from "./LogoutButton";
import logo from "../assets/LogoAdmin3.png";

const AdminNavbar = () => {
  const [user, setUser] = useState({ id: "", name: "", email: "" });

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const userName = localStorage.getItem("userName");
    const userEmail = localStorage.getItem("userEmail");

    if (userId && userName && userEmail) {
      setUser({
        id: userId,
        name: userName,
        email: userEmail,
      });
    }
  }, []);

  return (
    <nav
      style={{
        fontSize: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
        background: "#fff",
        height: "100vh",
        width: "250px",
        position: "fixed",
        overflowY: "auto",
        boxShadow: "2px 0 6px rgba(0,0,0,0.1)",
      }}
    >
      {/* Logo + Title */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <img
          src={logo}
          alt="Admin Logo"
          style={{
            width: "40px",
            height: "35px",
            borderRadius: "12px",
            marginRight: "5px",
          }}
        />
        <h4
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <span
            style={{ color: "#111", textShadow: "0 0 3px rgba(0,0,0,0.6)" }}
          >
            Stroke
          </span>
          <span
            style={{
              color: "#007BFF",
              textShadow:
                "0 0 10px #007BFF, 0 0 20px #007BFF, 0 0 30px #007BFF",
              marginRight: "3px",
            }}
          >
            Watch
          </span>
        </h4>
      </div>

      {/* User Info */}
      {user.id && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "0px",
            padding: "10px",
            background: "#f9f9f9",
            borderRadius: "8px",
            transition: "all 0.3s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#007BFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: "bold",
              fontSize: "14px",
            }}
          >
            {user.name
              ? user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
              : "U"}
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: "bold", color: "#111" }}>
              {user.name}
            </p>
            <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>
              {user.email}
            </p>
          </div>
        </div>
      )}

      <hr style={{ border: "none", borderTop: "1px solid #ddd", margin: 0 }} />
      <div style={{ fontSize: "14px", fontWeight: "bold", color: "#888" }}>
        NAVIGATION
      </div>

      {/* Nav Links */}
      <NavLink to="/AdminDash" style={navLinkStyle}>
        <span style={iconStyle}>📊</span> Dashboard
      </NavLink>
      <NavLink to="/ManagePatient" style={navLinkStyle}>
        <span style={iconStyle}>👥</span> Manage Patients
      </NavLink>
      <NavLink to="/ManageDoctor" style={navLinkStyle}>
        <span style={iconStyle}>🩺</span> Manage Doctors
      </NavLink>
      <NavLink to="/ViewSymptoms" style={navLinkStyle}>
        <span style={iconStyle}>📝</span> View Symptoms
      </NavLink>

      {/* Logout Button */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          justifyContent: "center",
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <LogoutButton />
      </div>
    </nav>
  );
};

/* Navigation link style with hover & active */
const navLinkStyle = ({ isActive }) => ({
  color: isActive ? "#007BFF" : "#333",
  background: isActive ? "rgba(0,123,255,0.1)" : "transparent",
  textDecoration: "none",
  fontSize: "15px",
  padding: "10px 12px",
  borderRadius: "6px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontWeight: isActive ? "bold" : "normal",
  cursor: "pointer",
  borderLeft: isActive ? "4px solid #007BFF" : "4px solid transparent",
  transition: "all 0.3s ease",
  ":hover": {
    background: "#f0f0f0",
    color: "#007BFF",
    borderLeft: "4px solid #007BFF",
    transform: "translateX(5px)",
  },
});

/* Icon style for bounce */
const iconStyle = {
  transition: "transform 0.3s ease",
};

/* Icon hover bounce (manual) */
document.addEventListener("mouseover", (e) => {
  const link = e.target.closest("a");
  if (link) {
    const icon = link.querySelector("span");
    if (icon) icon.style.transform = "scale(1.2)";
  }
});
document.addEventListener("mouseout", (e) => {
  const link = e.target.closest("a");
  if (link) {
    const icon = link.querySelector("span");
    if (icon) icon.style.transform = "scale(1)";
  }
});

export default AdminNavbar;
