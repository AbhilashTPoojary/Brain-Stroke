import React, { useState, useEffect } from "react";
import { Close, MedicalServices, WarningAmber } from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import {
  Typography,
  Box,
  IconButton,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  InputAdornment,
  Grid,
} from "@mui/material";
import {
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  Search,
} from "@mui/icons-material";
import axios from "axios";
import AdminNavbar from "../../Component/AdminNavbar";

const ManageDoctor = () => {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Search state
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedUser, setSelectedUser] = useState(null);

  // States for fields
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [specialization, setSpecialization] = useState("");
  const [specializationTouched, setSpecializationTouched] = useState(false);
  const [contact, setContact] = useState("");
  const [contactTouched, setContactTouched] = useState(false);
  const [image, setImage] = useState(null);

  // Backend validation error states
  const [emailError, setEmailError] = useState("");
  const [contactError, setContactError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/doctors");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };
  // 🔍 Search doctors
  const handleSearch = async (value) => {
    setSearchQuery(value);
    if (!value.trim()) {
      fetchUsers();
      return;
    }
    try {
      console.log("Searching for:", value); // Debug log
      const res = await axios.get(
        `http://localhost:5000/api/doctors/search`,
        { params: { query: value } } // safer way
      );
      console.log("Search results:", res.data);
      setUsers(res.data);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  const [monthlyCount, setMonthlyCount] = useState(0);

  useEffect(() => {
    fetchMonthlyCount();
  }, []);

  const fetchMonthlyCount = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/doctors/monthly-count"
      );
      setMonthlyCount(res.data.count);
    } catch (err) {
      console.error("Error fetching monthly count:", err);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setSpecialization("");
    setContact("");
    setImage(null);
    setNameTouched(false);
    setEmailTouched(false);
    setPasswordTouched(false);
    setSpecializationTouched(false);
    setContactTouched(false);
    setEmailError("");
    setContactError("");
  };

  const handleOpen = () => {
    resetForm();
    setIsEditing(false);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = async () => {
    setEmailError("");
    setContactError("");

    // ✅ Frontend Validations
    if (!name.trim()) {
      alert("Name is required");
      return;
    }
    if (!/^[a-zA-Z\s]*$/.test(name)) {
      alert("Name must only contain letters and spaces");
      return;
    }
    if (!isEditing) {
      if (!email.trim()) {
        alert("Email is required");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address");
        return;
      }
      if (!password.trim()) {
        alert("Password is required");
        return;
      }
    }
    if (!specialization.trim()) {
      alert("Specialization is required");
      return;
    }
    if (!/^[a-zA-Z\s]*$/.test(specialization)) {
      alert("Specialization must only contain letters and spaces");
      return;
    }
    if (!contact.trim()) {
      alert("Contact number is required");
      return;
    }
    if (!/^\d{10}$/.test(contact)) {
      alert("Contact number must be exactly 10 digits");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("role", "Doctor");
      formData.append("specialization", specialization);
      formData.append("contact", contact);
      if (image) formData.append("image", image);

      if (isEditing) {
        await axios.put(
          `http://localhost:5000/api/doctors/${editUserId}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/doctor-register",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
      }

      fetchUsers();
      handleClose();
    } catch (error) {
      if (error.response && error.response.data.error) {
        const errMsg = error.response.data.error;
        if (errMsg.includes("Email")) {
          setEmailError(errMsg);
          setEmailTouched(true);
        } else if (errMsg.includes("Contact")) {
          setContactError(errMsg);
          setContactTouched(true);
        } else {
          alert(`Save failed: ${errMsg}`);
        }
      } else {
        alert(`Save failed: ${error.message}`);
      }
    }
  };

  const handleEdit = (doctor_id) => {
    const user = users.find((u) => u.doctor_id === doctor_id);
    if (!user) return;

    setName(user.name || "");
    setEmail(user.email || "");
    setPassword("");
    setSpecialization(user.specialization || "");
    setContact(user.contact || "");
    setImage(null);

    setEditUserId(doctor_id);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/doctors/${deleteId}`);
      fetchUsers();
      setOpenConfirm(false);
      setDeleteId(null);
      setSelectedUser(null);
    } catch (error) {
      console.error("Error deleting doctor:", error);
    }
  };

  const confirmDelete = (doctor_id) => {
    const user = users.find((u) => u.doctor_id === doctor_id);
    setSelectedUser(user);
    setDeleteId(doctor_id);
    setOpenConfirm(true);
  };

  const columns = [
    {
      field: "doctor_id",
      headerName: "ID",
      width: 90,
      renderCell: (params) => `#${String(params.value).padStart(3, "0")}`,
    },
    { field: "name", headerName: "Name", width: 180 },
    { field: "email", headerName: "Email", width: 250 },
    { field: "specialization", headerName: "Specialization", width: 240 },
    { field: "contact", headerName: "Contact", width: 150 },
    {
      field: "image",
      headerName: "Image",
      width: 150,
      sortable: false,
      renderCell: (params) =>
        params.value ? (
          <img
            src={`http://localhost:5000${params.value}`}
            alt="Doctor"
            style={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid #ddd",
            }}
          />
        ) : (
          <span style={{ color: "#aaa", fontSize: "13px" }}>No Image</span>
        ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <IconButton
            color="success"
            onClick={() => handleEdit(params.row.doctor_id)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            color="error"
            onClick={() => confirmDelete(params.row.doctor_id)}
          >
            <Delete fontSize="small" />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f8fbff", // ✅ apply background to the whole page
        minHeight: "100vh", // ✅ ensures it covers full height
        width: "100%",
      }}
    >
      <AdminNavbar />
      <div style={{ marginLeft: "270px", padding: "20px", width: "100%" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "30px",
          }}
        >
          {/* Left Heading */}
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "24px",
                fontWeight: "bold",
                color: "#222",
              }}
            >
              Doctor Management
            </h2>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: "14px",
                color: "#666",
              }}
            >
              Manage doctor records, appointments, and medical information
            </p>
          </div>

          <Button
            onClick={handleOpen}
            startIcon={
              <span style={{ fontSize: "20px", fontWeight: "bold" }}>+</span>
            }
            style={{
              background: "linear-gradient(to right, #00c6ff, #0072ff)",
              color: "#fff",
              fontWeight: "600",
              fontSize: "14px",
              textTransform: "none",
              borderRadius: "8px",
              padding: "8px 18px",
              boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.15)",
            }}
          >
            Add New Doctor
          </Button>
        </div>
        <div
          style={{
            background: "#fff",
            padding: "15px 25px",
            borderRadius: "12px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          {/* Search bar */}
          <TextField
            placeholder="Search doctors by name, email, or contact..."
            variant="outlined"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search style={{ color: "#888" }} />
                </InputAdornment>
              ),
              style: { fontSize: "14px" },
            }}
            sx={{
              width: "400px",
              backgroundColor: "#fff",
              borderRadius: "50px",
              "& .MuiOutlinedInput-root": {
                borderRadius: "50px",
                "& fieldset": { borderColor: "#ddd" },
                "&:hover fieldset": { borderColor: "#0072ff" },
                "&.Mui-focused fieldset": {
                  borderColor: "#0072ff",
                  boxShadow: "0 0 6px rgba(0,114,255,0.4)",
                },
              },
            }}
          />

          {/* Monthly count card */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#f8fbff",
              borderRadius: "8px",
              padding: "8px 16px",
              marginLeft: "20px",
            }}
          >
            <span
              style={{
                color: "#7B61FF",
                fontSize: "20px",
                fontWeight: "bold",
                marginRight: "8px",
              }}
            >
              +
            </span>
            <div>
              <div style={{ color: "#555", fontSize: "12px" }}>This Month</div>
              <div
                style={{
                  color: "#7B61FF",
                  fontWeight: "bold",
                  fontSize: "20px",
                }}
              >
                {monthlyCount}
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: 400, width: "100%" }}>
          <DataGrid
            rows={users}
            columns={columns}
            getRowId={(row) => row.doctor_id}
            pageSize={5}
            rowsPerPageOptions={[5, 10, 20]}
            disableRowSelectionOnClick
            sx={{
              // Header styling
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#d6e4ff", // bright header background
                color: "#002855",
                fontWeight: "bold",
                fontSize: "15px",
                borderBottom: "2px solid #b0c4de",
              },
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: "bold",
                textTransform: "uppercase",
              },
              // Row styling
              "& .MuiDataGrid-row": {
                backgroundColor: "#fff",
                "&:nth-of-type(even)": { backgroundColor: "#f9fbff" },
              },
              "& .MuiDataGrid-cell": {
                fontSize: "14px",
              },
            }}
          />
        </div>
        {/* Confirm Delete Dialog */}
        <Dialog
          open={openConfirm}
          onClose={() => setOpenConfirm(false)}
          maxWidth="xs"
          fullWidth
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              backgroundColor: "#fff5f5", // Light red background for header
              borderBottom: "1px solid #f5c2c7",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <WarningAmber sx={{ color: "#d32f2f", fontSize: 28 }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "#b71c1c" }}
              >
                Confirm Deletion
              </Typography>
            </Box>
            <IconButton onClick={() => setOpenConfirm(false)}>
              <Close sx={{ color: "#555" }} />
            </IconButton>
          </Box>

          {/* Body */}
          <DialogContent sx={{ padding: "24px" }}>
            <Typography sx={{ mb: 2 }}>
              Are you sure you want to delete the doctor record for{" "}
              <strong>{selectedUser?.name}</strong>?
            </Typography>

            <Box
              sx={{
                backgroundColor: "#fff5f5",
                border: "1px solid #f5c2c7",
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <Typography sx={{ color: "#d32f2f", fontWeight: "bold", mb: 1 }}>
                Warning:
              </Typography>
              <Typography variant="body2" sx={{ color: "#555" }}>
                This action cannot be undone. All  data, medical records,
                and appointment history will be permanently deleted.
              </Typography>
            </Box>
          </DialogContent>

          {/* Footer */}
          <DialogActions
            sx={{
              padding: "16px 24px",
              backgroundColor: "#fff5f5",
              borderTop: "1px solid #f5c2c7",
            }}
          >
            <Button
              onClick={() => setOpenConfirm(false)}
              variant="outlined"
              sx={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 500,
                color: "#333",
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              variant="contained"
              sx={{
                backgroundColor: "#d32f2f",
                "&:hover": { backgroundColor: "#b71c1c" },
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 600,
                color: "#fff",
              }}
            >
              Delete Doctor
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add/Edit Doctor Dialog */}
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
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
                <MedicalServices fontSize="small" />
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: "20px", color: "#1a1a1a" }}>
                  {isEditing ? "Edit Doctor" : "Add Doctor"}
                </h2>
                <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>
                  {isEditing
                    ? "Update doctor information"
                    : "Enter details to create a new doctor"}
                </p>
              </div>
            </div>

            {/* Right Side: Close Button */}
            <IconButton onClick={handleClose} size="small">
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
              <MedicalServices
                fontSize="small"
                style={{ marginRight: "8px" }}
              />
              Doctor Information
            </div>

            <TextField
              variant="outlined"
              label="Name"
              fullWidth
              size="small"
              padding="20px"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setNameTouched(true)}
              error={
                nameTouched &&
                (name.trim() === "" || !/^[a-zA-Z\s]*$/.test(name))
              }
              helperText={
                nameTouched
                  ? name.trim() === ""
                    ? "Name is required"
                    : !/^[a-zA-Z\s]*$/.test(name)
                    ? "Only letters and spaces allowed"
                    : ""
                  : ""
              }
              required
              style={{ marginBottom: "16px" }}
            />

            {/* Email */}
            <Grid item xs={12} sm={6}>
              {!isEditing && (
                <TextField
                  variant="outlined"
                  label="Email Address"
                  type="email"
                  fullWidth
                  size="small"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  required
                  error={
                    emailTouched &&
                    (email.trim() === "" ||
                      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
                      !!emailError)
                  }
                  helperText={
                    emailTouched && email.trim() === ""
                      ? "Email is required"
                      : emailTouched &&
                        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                      ? "Enter a valid email address"
                      : emailError
                  }
                  style={{ marginBottom: "16px" }}
                />
              )}

              {!isEditing && (
                <TextField
                  variant="outlined"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  size="small"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setPasswordTouched(true)}
                  required
                  error={passwordTouched && password.trim() === ""}
                  helperText={
                    passwordTouched && password.trim() === ""
                      ? "Password is required"
                      : ""
                  }
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  style={{ marginBottom: "16px" }}
                />
              )}

              {/* Specialization */}
              <TextField
                variant="outlined"
                label="Specialization"
                fullWidth
                size="small"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                onBlur={() => setSpecializationTouched(true)}
                error={
                  specializationTouched &&
                  (specialization.trim() === "" ||
                    !/^[a-zA-Z\s]*$/.test(specialization))
                }
                helperText={
                  specializationTouched
                    ? specialization.trim() === ""
                      ? "Specialization is required"
                      : !/^[a-zA-Z\s]*$/.test(specialization)
                      ? "Only letters and spaces allowed"
                      : ""
                    : ""
                }
                required
                style={{ marginBottom: "16px" }}
              />
              {/* Contact */}
              <TextField
                variant="outlined"
                label="Contact Number"
                fullWidth
                size="small"
                value={contact}
                onChange={(e) =>
                  setContact(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                onBlur={() => setContactTouched(true)}
                required
                error={
                  contactTouched &&
                  (!/^\d{10}$/.test(contact) || !!contactError)
                }
                helperText={
                  contactTouched && !/^\d{10}$/.test(contact)
                    ? "Contact number must be exactly 10 digits"
                    : contactError
                }
                style={{ marginBottom: "16px" }}
              />
              {/* Image */}
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                style={{ marginTop: "15px" }}
              />
            </Grid>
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
              onClick={handleClose}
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
              onClick={handleSubmit}
              variant="contained"
              color="primary"
              sx={{
                textTransform: "none",
                borderRadius: "6px",
                background: "#1976d2",
              }}
            >
              {isEditing ? "Update" : "Add"}
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};

export default ManageDoctor;
