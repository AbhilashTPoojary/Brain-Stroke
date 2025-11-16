import React, { useState, useEffect } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Typography,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  Button,
  Select,
  MenuItem,
  FormControl,
  TextField,
  InputAdornment,
} from "@mui/material";
import { Delete, Edit, Close, WarningAmber } from "@mui/icons-material";
import AdminNavbar from "../../Component/AdminNavbar";
import { Search, FilterList } from "@mui/icons-material";

const ViewSymptoms = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editStatus, setEditStatus] = useState("pending");

  useEffect(() => {
    fetchSymptoms();
  }, []);

  const fetchSymptoms = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/symptoms");
      const formatted = response.data.map((item) => ({
        id: item.id,
        patient_name: item.patient_name,
        doctor_name: item.doctor_name,
        description: item.description,
        image: item.image,
        status: item.status,
      }));
      setSymptoms(formatted);
    } catch (error) {
      console.error("Error fetching symptoms:", error);
    }
  };

  const handleSearch = async (value) => {
    setSearchQuery(value);
    if (!value.trim()) {
      fetchSymptoms();
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:5000/api/symptoms/search?query=${value}`
      );
      const formatted = response.data.map((item) => ({
        id: item.id,
        patient_name: item.patient_name,
        doctor_name: item.doctor_name,
        description: item.description,
        image: item.image,
        status: item.status,
      }));
      setSymptoms(formatted);
    } catch (error) {
      console.error("Error searching symptoms:", error);
    }
  };

  const [monthlyCount, setMonthlyCount] = useState(0);

  useEffect(() => {
    fetchSymptoms();
    fetchMonthlyCount();
  }, []);

  const fetchMonthlyCount = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/symptoms/monthly-count"
      );
      setMonthlyCount(res.data.count);
    } catch (err) {
      console.error("Error fetching monthly symptoms count:", err);
    }
  };

  const fetchSymptomsByStatus = async (status) => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/symptoms/status",
        {
          params: { status },
        }
      );
      setSymptoms(response.data);
    } catch (error) {
      console.error("Error fetching symptoms by status:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/symptoms/${deleteId}`);
      fetchSymptoms();
      setOpenConfirm(false);
    } catch (error) {
      console.error("Error deleting symptom:", error);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setOpenConfirm(true);
  };

  const handleOpenEdit = (row) => {
    setEditId(row.id);
    setEditStatus(row.status || "pending");
    setOpenEdit(true);
  };

  const handleSaveStatus = async () => {
    try {
      await axios.put(`http://localhost:5000/api/symptoms/${editId}/status`, {
        status: editStatus,
      });
      fetchSymptoms();
      setOpenEdit(false);
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 90,
      renderCell: (params) => `#${String(params.value).padStart(3, "0")}`,
    },
    { field: "patient_name", headerName: "Patient Name", width: 200 },
    { field: "doctor_name", headerName: "Doctor Name", width: 200 },
    {
      field: "description",
      headerName: "Description",
      width: 250,
      renderCell: (params) => (
        <span
          style={{
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "230px",
            fontSize: "13px",
          }}
          title={params.value}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "image",
      headerName: "Image",
      width: 150,
      sortable: false,
      renderCell: (params) =>
        params.value ? (
          <img
            src={`http://localhost:5000/uploads/${params.value}`}
            alt="symptom"
            style={{
              width: 45,
              height: 45,
              borderRadius: "8px",
              objectFit: "cover",
              border: "2px solid #ddd",
            }}
          />
        ) : (
          <span style={{ color: "#aaa", fontSize: "13px" }}>No image</span>
        ),
    },
    {
      field: "status",
      headerName: "Status",
      width: 168,
      renderCell: (params) => (
        <span
          style={{
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "bold",
            color:
              params.value === "verified"
                ? "#2e7d32"
                : params.value === "pending"
                ? "#ed6c02"
                : "#d32f2f",
            backgroundColor:
              params.value === "verified"
                ? "#e8f5e9"
                : params.value === "pending"
                ? "#fff3e0"
                : "#ffebee",
          }}
        >
          {params.value}
        </span>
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
            onClick={() => handleOpenEdit(params.row)}
          >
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "30px",
          }}
        >
          {/* Left Heading with Subtitle */}
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "24px",
                fontWeight: "bold",
                color: "#222",
              }}
            >
              View Symptoms
            </h2>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: "14px",
                color: "#666",
              }}
            >
              View and manage patient status
            </p>
          </div>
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
          {/* Search bar on the left */}
          <TextField
            placeholder="Search symptoms by patient, doctor, or description..."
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

          {/* Right side: status and monthly count */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* Filter icon */}
            <FilterList style={{ color: "#555", marginRight: "8px" }} />

            {/* Status dropdown */}
            <FormControl
              variant="outlined"
              sx={{
                width: "160px",
                backgroundColor: "#fff",
                borderRadius: "8px",
                marginRight: "20px",
              }}
            >
              <Select
                value={statusFilter}
                onChange={(e) => {
                  const selectedStatus = e.target.value;
                  setStatusFilter(selectedStatus);
                  if (selectedStatus) {
                    fetchSymptomsByStatus(selectedStatus);
                  } else {
                    fetchSymptoms();
                  }
                }}
                displayEmpty
                sx={{
                  fontSize: "14px",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ddd" },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#0072ff",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#0072ff",
                  },
                }}
              >
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value="verified">Verified</MenuItem>
                <MenuItem value="unverified">Unverified</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
              </Select>
            </FormControl>

            {/* Monthly count card */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#f8fbff",
                borderRadius: "8px",
                padding: "8px 16px",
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
                <div style={{ color: "#555", fontSize: "12px" }}>
                  This Month
                </div>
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
        </div>

        <div style={{ height: 400, width: "100%" }}>
          <DataGrid
            rows={symptoms}
            columns={columns}
            getRowId={(row) => row.id}
            pageSize={7}
            rowsPerPageOptions={[7, 14, 21]}
            disableRowSelectionOnClick
            sx={{
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#d6e4ff", // bright header
                color: "#002855",
                fontWeight: "bold",
                fontSize: "15px",
                borderBottom: "2px solid #b0c4de",
              },
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: "bold",
                textTransform: "uppercase",
              },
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
              Are you sure you want to delete the Symptom?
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
              Delete Symptom
            </Button>
          </DialogActions>
        </Dialog>

        {/* Edit Status Dialog */}
        <Dialog
          open={openEdit}
          onClose={() => setOpenEdit(false)}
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
              backgroundColor: "#f4f8ff",
              borderBottom: "1px solid #907fc5ff",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Edit sx={{ color: "#1976d2", fontSize: 26 }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "#0d47a1" }}
              >
                Edit Symptom Status
              </Typography>
            </Box>
            <IconButton onClick={() => setOpenEdit(false)}>
              <Close sx={{ color: "#555" }} />
            </IconButton>
          </Box>

          {/* Body */}
          <DialogContent sx={{ padding: "24px" }}>
            <Typography sx={{ mb: 2, color: "#444" }}>
              Update the current status for this symptom. Select the new status
              from the dropdown below. Changes will reflect immediately once
              saved.
            </Typography>

            <Select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
              fullWidth
              sx={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ddd" },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                },
              }}
            >
              <MenuItem value="verified">Verified</MenuItem>
              <MenuItem value="unverified">Unverified</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
            </Select>
          </DialogContent>

          {/* Footer */}
          <DialogActions
            sx={{
              padding: "16px 24px",
              backgroundColor: "#f4f8ff",
              borderTop: "1px solid #907fc5ff",
            }}
          >
            <Button
              onClick={() => setOpenEdit(false)}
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
              onClick={handleSaveStatus}
              variant="contained"
              sx={{
                backgroundColor: "#1976d2",
                "&:hover": { backgroundColor: "#1565c0" },
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 600,
                color: "#fff",
              }}
            >
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};

export default ViewSymptoms;
