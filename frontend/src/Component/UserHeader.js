import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/strokewatch-logo.png";
import {
  Avatar,
  Popover,
  Box,
  Typography,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import { LockReset, Logout, Close } from "@mui/icons-material";
import axios from "axios";

const UserHeader = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [anchorEl, setAnchorEl] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  // Load user info from localStorage
  useEffect(() => {
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");
    if (name && email) setUser({ name, email });
  }, []);

  // Avatar Initial
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  // Handle Popover open/close
  const handleOpen = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => {
    setAnchorEl(null);
    setShowChangePassword(false);
    setMessage("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };
  const open = Boolean(anchorEl);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    window.location.href = "/";
  };

  // Handle Password Change
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/change-password",
        {
          userId: localStorage.getItem("userId"),
          currentPassword,
          newPassword,
        }
      );

      setMessage("✅ " + res.data.message);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      if (err.response) {
        setMessage("❌ " + err.response.data.message);
      } else {
        setMessage("❌ Server error");
      }
    }
  };

  return (
    <header className="header_section" style={headerStyle}>
      <div className="container" style={containerStyle}>
        <nav
          className="navbar navbar-expand-lg custom_nav-container"
          style={navStyle}
        >
          {/* Brand Logo */}
          <Link className="navbar-brand" to="/home" style={brandStyle}>
            <img
              src={logo}
              alt="StrokeWatch Logo"
              style={{ height: "50px", marginRight: "0px" }}
            />
            <span
              style={{ color: "#ffffff", fontWeight: "bold", fontSize: "20px" }}
            >
              Stroke<span style={{ color: "#00ccff" }}>Watch</span>
            </span>
          </Link>

          {/* Menu */}
          <ul className="navbar-nav" style={menuStyle}>
            <li className="nav-item">
              <Link className="nav-link" to="/home" style={linkStyle}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about" style={linkStyle}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/doctor" style={linkStyle}>
                Doctors
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/symptoms" style={linkStyle}>
                Report symptoms
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/viewsymptom" style={linkStyle}>
                View Symptoms
              </Link>
            </li>

            {/* Avatar for Profile */}
            <li className="nav-item">
              <Avatar
                onClick={handleOpen}
                sx={{
                  bgcolor: "#ffffff", // White background
                  color: "#2563eb", // Blue text
                  width: 50,
                  height: 50,
                  mx: "auto",
                  border: "2px solid #2563eb", // optional: blue border to make it pop
                }}
              >
                {userInitial}
              </Avatar>
            </li>
          </ul>
        </nav>
      </div>

      {/* ✅ Profile Popover */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        PaperProps={{
          sx: {
            width: 320,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            p: 2,
          },
        }}
      >
        {/* Profile Info */}
        <Box textAlign="center" mb={2}>
          <Avatar
            sx={{
              bgcolor: "#2563eb",
              width: 60,
              height: 60,
              mx: "auto",
            }}
          >
            {userInitial}
          </Avatar>
          <Typography variant="h6" mt={1}>
            {user.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user.email}
          </Typography>
        </Box>

        <Divider sx={{ mb: 1 }} />

        {/* Actions */}
        <List>
          <ListItemButton onClick={() => setShowChangePassword(true)}>
            <ListItemIcon>
              <LockReset sx={{ color: "#2563eb" }} />
            </ListItemIcon>
            <ListItemText primary="Change Password" />
          </ListItemButton>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon>
              <Logout sx={{ color: "red" }} />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </List>
      </Popover>

      {/* ✅ Change Password Dialog */}
      <Dialog
        open={showChangePassword}
        onClose={() => setShowChangePassword(false)}
        maxWidth="xs"
        fullWidth
      >
        {/* ===== Header with Icon and Close ===== */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#f4f8ff",
            padding: "16px 24px",
            borderBottom: "1px solid #907fc5ff",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                backgroundColor: "#1976d2",
                color: "#fff",
                borderRadius: "50%",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "12px",
              }}
            >
              <LockReset fontSize="small" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: "20px", color: "#1a1a1a" }}>
                Change Password
              </h2>
              <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>
                Update your account password
              </p>
            </div>
          </div>
          <IconButton onClick={() => setShowChangePassword(false)} size="small">
            <Close style={{ color: "#555" }} />
          </IconButton>
        </div>

        <DialogContent sx={{ padding: "24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "16px",
              fontWeight: "bold",
              color: "#1976d2",
            }}
          >
            <LockReset fontSize="small" style={{ marginRight: "8px" }} />
            Password Information
          </div>

          <form onSubmit={handlePasswordChange}>
            <TextField
              label="Current Password"
              type="password"
              fullWidth
              size="small"
              margin="normal"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              style={{ marginBottom: "16px" }}
            />
            <TextField
              label="New Password"
              type="password"
              fullWidth
              size="small"
              margin="normal"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={{ marginBottom: "16px" }}
            />
            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              size="small"
              margin="normal"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ marginBottom: "8px" }}
            />

            {message && (
              <Typography
                variant="body2"
                textAlign="center"
                color={message.includes("✅") ? "success.main" : "error.main"}
                mt={1}
              >
                {message}
              </Typography>
            )}
          </form>
        </DialogContent>

        <DialogActions
          sx={{
            padding: "16px 24px",
            borderTop: "1px solid #907fc5ff",
            justifyContent: "flex-end",
            backgroundColor: "#f4f8ff",
          }}
        >
          <Button
            onClick={() => setShowChangePassword(false)}
            variant="outlined"
            color="secondary"
            sx={{
              textTransform: "none",
              borderRadius: "6px",
              marginRight: "8px",
              backgroundColor: "#fff",
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePasswordChange}
            variant="contained"
            color="primary"
            sx={{
              textTransform: "none",
              borderRadius: "6px",
              background: "#1976d2",
            }}
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </header>
  );
};

// Styles
const headerStyle = {
  background: "#0668f1ff",
  borderBottom: "1px solid #ddd",
  padding: "6px ",
};
const containerStyle = { display: "flex", justifyContent: "center" };
const navStyle = {
  display: "flex",
  alignItems: "center",
  width: "100%",
  justifyContent: "space-between",
};
const brandStyle = {
  display: "flex",
  alignItems: "center",
  textDecoration: "none",
};
const menuStyle = {
  display: "flex",
  gap: "18px",
  listStyle: "none",
  margin: 0,
  padding: 0,
  alignItems: "center",
};
const linkStyle = {
  color: "#ffffff",
  fontWeight: "500",
  textDecoration: "none",
  fontSize: "16px",
};

export default UserHeader;
