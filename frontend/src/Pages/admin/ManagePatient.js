import React, { useState, useEffect } from "react";
import { Close, WarningAmber } from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import {
  IconButton,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  InputAdornment,
  Grid,
  MenuItem,
  Typography,
  Box,
} from "@mui/material";
import { Visibility, VisibilityOff, Search } from "@mui/icons-material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";
import AdminNavbar from "../../Component/AdminNavbar";

const ManagePatient = () => {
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
  const [age, setAge] = useState("");
  const [ageTouched, setAgeTouched] = useState(false);
  const [gender, setGender] = useState("");
  const [genderTouched, setGenderTouched] = useState(false);
  const [contact, setContact] = useState("");
  const [contactTouched, setContactTouched] = useState(false);
  const [address, setAddress] = useState("");
  const [addressTouched, setAddressTouched] = useState(false);

  // Backend validation error states
  const [emailError, setEmailError] = useState("");
  const [contactError, setContactError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/auth/patients"
      );

      const formattedUsers = response.data.map((user) => ({
        ...user,
        id: user.id || user.ID || user.user_id,
      }));

      setUsers(formattedUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleOpen = () => {
    setIsEditing(false);
    // Reset states
    setName("");
    setEmail("");
    setPassword("");
    setAge("");
    setGender("");
    setContact("");
    setAddress("");
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = async () => {
    setEmailError("");
    setContactError("");

    // ✅ Build payload from states
    const dataToSend = {
      name,
      email,
      password,
      role: "Patient",
      age,
      gender,
      contact,
      address,
    };

    // Frontend validations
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
    if (!String(age).trim()) {
      alert("Age is required");
      return;
    }
    if (isNaN(Number(age)) || Number(age) < 0 || Number(age) > 120) {
      alert("Age must be between 0 and 120");
      return;
    }

    if (!gender.trim()) {
      alert("Gender is required");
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
    if (!address.trim()) {
      alert("Address is required");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(
          `http://localhost:5000/api/auth/patients/${editUserId}`,
          dataToSend
        );
      } else {
        await axios.post("http://localhost:5000/api/auth/register", dataToSend);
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
          alert(`Registration failed: ${errMsg}`);
        }
      } else {
        alert(`Registration failed: ${error.message}`);
      }
    }
  };

  // search function
  const handleSearch = async (value) => {
    setSearchQuery(value);

    if (!value.trim()) {
      fetchUsers(); // reload all if search empty
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:5000/api/auth/patients/search?query=${value}`
      );
      const formattedUsers = response.data.map((user) => ({
        ...user,
        id: user.id || user.ID || user.user_id,
      }));
      setUsers(formattedUsers);
    } catch (error) {
      console.error("Error searching patients:", error);
    }
  };

  const [monthlyPatientCount, setMonthlyPatientCount] = useState(0);

  useEffect(() => {
    fetchMonthlyPatientCount();
  }, []);

  const fetchMonthlyPatientCount = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/patients/monthly-count"
      );
      setMonthlyPatientCount(res.data.count);
    } catch (err) {
      console.error("Error fetching monthly patients count:", err);
    }
  };

  const handleEdit = (id) => {
    const user = users.find((user) => user.id === id);
    if (!user) return;

    setName(user.name || "");
    setEmail(user.email || "");
    setPassword("");
    setAge(user.age || "");
    setGender(user.gender || "");
    setContact(user.contact || "");
    setAddress(user.address || "");

    setEditUserId(id);
    setIsEditing(true);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/patients/${deleteId}`);
      fetchUsers();
      setOpenConfirm(false);
      setDeleteId(null);
      setSelectedUser(null);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const confirmDelete = (id) => {
    const user = users.find((u) => u.id === id); // find selected patient
    setSelectedUser(user);
    setDeleteId(id); // id refers to patients.id
    setOpenConfirm(true);
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 80,
      renderCell: (params) => `#${String(params.value).padStart(3, "0")}`,
    },
    { field: "name", headerName: "Name", width: 150 },
    { field: "email", headerName: "Email", width: 230 },
    { field: "age", headerName: "Age", width: 90 },
    {
      field: "gender",
      headerName: "Gender",
      width: 120,
      renderCell: (params) => (
        <span
          style={{
            padding: "4px 10px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: "bold",
            color: params.value === "Male" ? "#1a73e8" : "#d81b60",
            backgroundColor: params.value === "Male" ? "#e3f2fd" : "#fce4ec",
          }}
        >
          {params.value}
        </span>
      ),
    },
    { field: "contact", headerName: "Contact", width: 170 },
    { field: "address", headerName: "Address", width: 250 },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <IconButton color="success" onClick={() => handleEdit(params.row.id)}>
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            color="error"
            onClick={() => confirmDelete(params.row.id)}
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
        {/* Top header container */}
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
              Patient Management
            </h2>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: "14px",
                color: "#666",
              }}
            >
              Manage patient records, appointments, and medical information
            </p>
          </div>

          {/* Add New Patient Button */}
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
            Add New Patient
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
          {/* Search Bar */}
          <TextField
            placeholder="Search patients by name, email, or phone..."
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

          {/* Monthly Patients Count */}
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
                {monthlyPatientCount}
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: 400, width: "100%" }}>
          <DataGrid
            rows={users}
            columns={columns}
            pageSize={5}
            rowsPerPageOptions={[5, 10, 20]}
            disableRowSelectionOnClick
            sx={{
              // Header styling
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#d6e4ff", // brighter background for header
                color: "#002855", // dark text for better contrast
                fontWeight: "bold",
                fontSize: "15px",
                borderBottom: "2px solid #b0c4de", // adds definition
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
              Are you sure you want to delete the patient record for{" "}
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
                This action cannot be undone. All patient data, medical records,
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
                backgroundColor:"#fff",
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
              Delete Patient
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add/Edit User Dialog */}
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
                <span style={{ fontSize: "20px" }}>👤</span>
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: "20px", color: "#1a1a1a" }}>
                  {isEditing ? "Edit Patient" : "Add Patient"}
                </h2>
                <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>
                  {isEditing
                    ? "Update patient information"
                    : "Enter details to create a new patient"}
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
              <span style={{ marginRight: "8px" }}>👤</span>
              Personal Information
            </div>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  variant="outlined"
                  label="Name"
                  fullWidth
                  size="small"
                  sx={{ minWidth: "258px" }}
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
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                {!isEditing && (
                  <TextField
                    variant="outlined"
                    label="Email Address"
                    type="email"
                    fullWidth
                    size="small"
                    sx={{ minWidth: "258px" }}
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
                  />
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                {!isEditing && (
                  <TextField
                    variant="outlined"
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    size="small"
                    sx={{ minWidth: "250px" }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                    }}
                    onBlur={() => setPasswordTouched(true)}
                    required
                    error={passwordTouched && password.trim() === ""}
                    helperText={
                      passwordTouched && password.trim() === ""
                        ? "Password is required"
                        : "Only numbers allowed, max 10 digits"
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
                  />
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  variant="outlined"
                  label="Age"
                  type="number"
                  fullWidth
                  size="small"
                  sx={{ minWidth: "258px" }}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  onBlur={() => setAgeTouched(true)}
                  required
                  error={
                    ageTouched &&
                    (!String(age).trim() ||
                      Number(age) < 0 ||
                      Number(age) > 120)
                  }
                  helperText={
                    ageTouched
                      ? !String(age).trim()
                        ? "Age is required"
                        : Number(age) < 0 || Number(age) > 120
                        ? "Age must be between 0 and 120"
                        : ""
                      : ""
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  variant="outlined"
                  label="Gender"
                  fullWidth
                  size="small"
                  sx={{ minWidth: "258px" }}
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  onBlur={() => setGenderTouched(true)}
                  required
                  error={genderTouched && gender.trim() === ""}
                  helperText={
                    genderTouched && gender.trim() === ""
                      ? "Gender is required"
                      : ""
                  }
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  variant="outlined"
                  label="Contact Number"
                  fullWidth
                  size="small"
                  sx={{ minWidth: "258px" }}
                  value={contact}
                  onChange={(e) =>
                    setContact(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  onBlur={() => setContactTouched(true)}
                  required
                  error={
                    contactTouched &&
                    (contact.trim() === "" ||
                      !/^\d{10}$/.test(contact) ||
                      !!contactError)
                  }
                  helperText={
                    contactTouched && contact.trim() === ""
                      ? "Contact number is required"
                      : contactTouched && !/^\d{10}$/.test(contact)
                      ? "Contact number must be exactly 10 digits"
                      : contactError
                  }
                />
              </Grid>
              <TextField
                variant="outlined"
                label="Address"
                multiline
                rows={3}
                fullWidth
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                onBlur={() => setAddressTouched(true)}
                required
                error={addressTouched && address.trim() === ""}
                helperText={
                  addressTouched && address.trim() === ""
                    ? "Address is required"
                    : ""
                }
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

export default ManagePatient;
