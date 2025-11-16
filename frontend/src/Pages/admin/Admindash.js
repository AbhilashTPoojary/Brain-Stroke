import React, { useEffect, useState } from "react";
import AdminNavbar from "../../Component/AdminNavbar";
import axios from "axios";
import PeopleIcon from "@mui/icons-material/People";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { LockReset, Close } from "@mui/icons-material";
import {
  Avatar,
  Popover,
  Box,
  Typography,
  Divider,
  Button,
  TextField,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

const AdminDash = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [anchorEl, setAnchorEl] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [stats, setStats] = useState({
    totalPatients: 0,
    activeDoctors: 0,
    symptomsRecorded: 0,
  });

  const [percentage, setPercentage] = useState({
    patientsChange: "+0%",
    doctorsChange: "+0%",
    symptomsChange: "+0%",
  });

  const [recentActivity, setRecentActivity] = useState([]);

  // Utility function to format "time ago"
  const timeAgo = (dateString) => {
    const diffMs = Date.now() - new Date(dateString).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hours ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} days ago`;
  };

  useEffect(() => {
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");

    if (name && email) {
      setUser({ name, email });
    }

    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };
    const fetchPercentage = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/admin/percentage"
        );
        setPercentage(res.data);
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };

    const fetchRecentActivity = async () => {
      try {
        const [patientsRes, doctorsRes, symptomsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/admin/recent-patients"),
          axios.get("http://localhost:5000/api/admin/recent-doctors"),
          axios.get("http://localhost:5000/api/admin/recent-symptoms"),
        ]);

        const patients = patientsRes.data.map((p) => ({
          id: `patient-${p.id}`,
          text: "New patient registered",
          detail: `${p.name} - ${timeAgo(p.created_at)}`,
          color: "#28a745",
          created_at: p.created_at,
        }));

        const doctors = doctorsRes.data.map((d) => ({
          id: `doctor-${d.id}`,
          text: "Newly Added Doctor",
          detail: `${d.name} - ${timeAgo(d.created_at)}`,
          color: "#007bff",
          created_at: d.created_at,
        }));

        const symptoms = symptomsRes.data.map((s) => ({
          id: `symptom-${s.id}`,
          text: "New Symptom Reported",
          detail: `${s.patient_name} (Dr. ${s.doctor_name}) - ${timeAgo(
            s.created_at
          )}`,
          color: "#ffc107",
          created_at: s.created_at,
        }));

        // Merge and sort by created_at (latest first)
        const allActivity = [...patients, ...doctors, ...symptoms].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );

        setRecentActivity(allActivity);
      } catch (err) {
        console.error("Error fetching recent activity", err);
      }
    };
    fetchPercentage();
    fetchStats();
    fetchRecentActivity();
  }, []);
  // ✅ Profile popover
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

  // Password update handler (connected to backend)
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
          userId: localStorage.getItem("userId"), // stored during login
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

  // ✅ Avatar initial
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  const cardStyle = {
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    padding: "20px",
    textAlign: "left",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  };

  return (
    <div style={{ display: "flex" }}>
      <AdminNavbar />
      <div
        style={{
          marginLeft: "251px",
          padding: "15px",
          width: "100%",
          background: "#f8fbff",
          minHeight: "100vh",
        }}
      >
        {/* Dashboard Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#fff", // White background
            padding: "15px 20px",
            borderBottom: "1px solid #dee2e6", // Divider line
            borderRadius: "8px",
            transition: "all 0.3s ease",
          }}
          className="top-bar"
        >
          {/* Left Side: Title with Icon */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <AssignmentIcon style={{ color: "#343a40" }} />
            <h2 style={{ fontWeight: "600", margin: 0 }}>Admin Dashboard</h2>
          </div>

          {/* Right Side: Avatar with Hover */}
          <div style={{ marginLeft: "auto", display: "flex", gap: "20px" }}>
            <Avatar
              onClick={handleOpen}
              sx={{
                cursor: "pointer",
                backgroundColor: "#2563eb",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "#1d4ed8", // darker blue
                  transform: "scale(1.1)", // slight zoom
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.2)", // shadow on hover
                },
              }}
            >
              {userInitial}
            </Avatar>
          </div>
        </div>

        {/* Inline CSS for hover effect on top bar */}
        <style>
          {`
          .top-bar:hover {
            box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
            transform: translateY(-2px);
          }
        `}
        </style>
        {/* ✅ Profile Popover */}
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            sx: {
              width: 320,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              p: 2,
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 8px 28px rgba(0,0,0,0.25)", // stronger shadow
                transform: "translateY(-3px)", // slight lift
              },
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
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "scale(1.08)",
                  boxShadow: "0 4px 15px rgba(37,99,235,0.5)",
                },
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

          {/* Actions List */}
          <List>
            <ListItemButton
              onClick={() => setShowChangePassword(true)}
              sx={{
                borderRadius: 1,
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "rgba(37,99,235,0.08)", // light blue
                  transform: "translateX(4px)",
                },
              }}
            >
              <ListItemIcon>
                <LockReset sx={{ color: "#2563eb" }} />
              </ListItemIcon>
              <ListItemText primary="Change Password" />
            </ListItemButton>
          </List>
        </Popover>

        {/* ✅ Change Password Dialog (center modal) */}
        <Dialog
          open={showChangePassword}
          onClose={() => setShowChangePassword(false)}
          maxWidth="xs"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 2,
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 10px 30px rgba(0,0,0,0.25)", // stronger shadow
                transform: "translateY(-4px)", // lift effect
              },
            },
          }}
        >
          {/* ======= Header with Icon and Close ======= */}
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
            {/* Left Side: Icon and Title */}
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

            {/* Right Side: Close Button */}
            <IconButton
              onClick={() => setShowChangePassword(false)}
              size="small"
            >
              <Close style={{ color: "#555" }} />
            </IconButton>
          </div>

          <DialogContent sx={{ padding: "24px" }}>
            {/* Section Heading */}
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

          {/* ======= Footer ======= */}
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

        <h4 style={{ fontWeight: "700", marginBottom: "5px" }}>
          Dashboard Overview
        </h4>
        <p style={{ color: "#6c757d", marginBottom: "20px" }}>
          Welcome back! Here's what's happening in your healthcare system today.
        </p>

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          {/* Total Patients */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            className="dashboard-card"
          >
            <PeopleIcon
              style={{
                fontSize: "40px",
                marginBottom: "10px",
                color: "#007bff",
              }}
            />
            <h5 style={{ margin: "5px 0" }}>Total Patients</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0 }}>
              {stats.totalPatients}
            </p>
            <small
              style={{
                color: percentage.patientsChange?.startsWith("-")
                  ? "red"
                  : "green",
                fontWeight: 500,
              }}
            >
              {percentage.patientsChange} from last month
            </small>
          </div>

          {/* Active Doctors */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            className="dashboard-card"
          >
            <LocalHospitalIcon
              style={{
                fontSize: "40px",
                marginBottom: "10px",
                color: "#28a745",
              }}
            />
            <h5 style={{ margin: "5px 0" }}>Active Doctors</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0 }}>
              {stats.activeDoctors}
            </p>
            <small
              style={{
                color: percentage.doctorsChange?.startsWith("-")
                  ? "red"
                  : "green",
                fontWeight: 500,
              }}
            >
              {percentage.doctorsChange} from last month
            </small>
          </div>

          {/* Symptoms Recorded */}
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            className="dashboard-card"
          >
            <AssignmentIcon
              style={{
                fontSize: "40px",
                marginBottom: "10px",
                color: "#ff9800",
              }}
            />
            <h5 style={{ margin: "5px 0" }}>Symptoms Recorded</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0 }}>
              {stats.symptomsRecorded}
            </p>
            <small
              style={{
                color: percentage.symptomsChange?.startsWith("-")
                  ? "red"
                  : "green",
                fontWeight: 500,
              }}
            >
              {percentage.symptomsChange} from last month
            </small>
          </div>

          {/* Hover Effect Styles */}
          <style>
            {`
      .dashboard-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      }
    `}
          </style>
        </div>

        {/* Bottom Section: Recent Activity + Quick Actions */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
          }}
        >
          {/* Recent Activity */}
          <div style={{ ...cardStyle, width: "1220px" }}>
            <h5 style={{ marginBottom: "15px" }}>Recent Activity</h5>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "20px",
              }}
            >
              {/* Recent Patients */}
              <div>
                <h6 style={{ marginBottom: "10px", color: "#28a745" }}>
                  Patients
                </h6>
                {recentActivity
                  .filter((item) => item.text === "New patient registered")
                  .map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: "#f8fbff",
                        borderRadius: "6px",
                        padding: "10px 15px",
                        marginBottom: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-5px)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 15px rgba(0, 0, 0, 0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "#28a745",
                        }}
                      ></span>
                      <div>
                        <strong>{item.text}</strong>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.9rem",
                            color: "#6c757d",
                          }}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Recent Doctors */}
              <div>
                <h6 style={{ marginBottom: "10px", color: "#007bff" }}>
                  Doctors
                </h6>
                {recentActivity
                  .filter((item) => item.text === "Newly Added Doctor")
                  .map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: "#f8fbff",
                        borderRadius: "6px",
                        padding: "10px 15px",
                        marginBottom: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-5px)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 15px rgba(0, 0, 0, 0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "#007bff",
                        }}
                      ></span>
                      <div>
                        <strong>{item.text}</strong>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.9rem",
                            color: "#6c757d",
                          }}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Recent Symptoms */}
              <div>
                <h6 style={{ marginBottom: "10px", color: "#ffc107" }}>
                  Symptoms
                </h6>
                {recentActivity
                  .filter((item) => item.text === "New Symptom Reported")
                  .map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: "#f8fbff",
                        borderRadius: "6px",
                        padding: "10px 15px",
                        marginBottom: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-5px)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 15px rgba(0, 0, 0, 0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "#ffc107",
                        }}
                      ></span>
                      <div>
                        <strong>{item.text}</strong>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.9rem",
                            color: "#6c757d",
                          }}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
