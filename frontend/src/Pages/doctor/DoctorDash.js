import React from "react";
import DoctorNavbar from "../../Component/DoctorNavbar";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EventIcon from "@mui/icons-material/Event";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const DoctorDash = () => {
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

  const iconStyle = {
    fontSize: "28px",
    marginBottom: "10px",
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar Navbar */}
      <DoctorNavbar />

      {/* Main Content */}
      <div
        style={{
          marginLeft: "250px",
          padding: "30px",
          background: "#f8fbff",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
            background: "#fff",
            padding: "15px 20px",
            borderBottom: "1px solid #dee2e6",
            borderRadius: "8px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <LocalHospitalIcon style={{ color: "#343a40" }} />
            <h2 style={{ fontWeight: "600", margin: 0 }}>Doctor Dashboard</h2>
          </div>

          <div style={{ marginLeft: "auto", display: "flex", gap: "20px" }}>
            <NotificationsIcon style={{ cursor: "pointer" }} />
            <AccountCircleIcon style={{ cursor: "pointer" }} />
          </div>
        </div>

        <h4 style={{ fontWeight: "700", marginBottom: "5px" }}>
          Dashboard Overview
        </h4>
        <p style={{ color: "#6c757d", marginBottom: "20px" }}>
          Welcome back, Doctor! Here’s your summary for today.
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
          <div style={cardStyle}>
            <PeopleIcon style={{ ...iconStyle, color: "#007bff" }} />
            <h5>Today's Patients</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>12</p>
          </div>
          <div style={cardStyle}>
            <EventIcon style={{ ...iconStyle, color: "#28a745" }} />
            <h5>Upcoming Appointments</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>5</p>
          </div>
          <div style={cardStyle}>
            <AssignmentIcon style={{ ...iconStyle, color: "#ff9800" }} />
            <h5>Reports Reviewed</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>8</p>
          </div>
          <div style={cardStyle}>
            <LocalHospitalIcon style={{ ...iconStyle, color: "#17a2b8" }} />
            <h5>Total Patients</h5>
            <p style={{ fontSize: "2rem", fontWeight: "bold" }}>120</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
          }}
        >
          {/* Upcoming Appointments */}
          <div style={{ ...cardStyle }}>
            <h5 style={{ marginBottom: "15px" }}>Upcoming Appointments</h5>
            <div style={{ padding: "10px", borderBottom: "1px solid #e9ecef" }}>
              <strong>John Doe</strong> – Aug 20, 10:00 AM
            </div>
            <div style={{ padding: "10px", borderBottom: "1px solid #e9ecef" }}>
              <strong>Jane Smith</strong> – Aug 20, 11:30 AM
            </div>
            <div style={{ padding: "10px" }}>
              <strong>Robert Brown</strong> – Aug 20, 01:00 PM
            </div>
          </div>

          {/* Recent Patients */}
          <div style={{ ...cardStyle }}>
            <h5 style={{ marginBottom: "15px" }}>Recent Patients</h5>
            <div
              style={{ padding: "8px 0", borderBottom: "1px solid #e9ecef" }}
            >
              Alice Johnson (32 yrs) – Last Visit: Aug 15
            </div>
            <div
              style={{ padding: "8px 0", borderBottom: "1px solid #e9ecef" }}
            >
              Michael Lee (45 yrs) – Last Visit: Aug 14
            </div>
            <div style={{ padding: "8px 0" }}>
              Sarah Williams (29 yrs) – Last Visit: Aug 13
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDash;
