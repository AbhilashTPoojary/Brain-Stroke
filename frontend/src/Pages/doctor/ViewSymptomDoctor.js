import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FormControl,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  Button,
  Box,
  IconButton,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  TextField,
  InputAdornment,
  Paper,
  Fade,
  Container,
} from "@mui/material";
import { Edit, Close, Search, FilterList } from "@mui/icons-material";
import DoctorHeader from "../../Component/DoctorHeader";
import DoctorFooter from "../../Component/DoctorFooter";

const ViewSymptomDoctor = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [filteredSymptoms, setFilteredSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Edit state
  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editStatus, setEditStatus] = useState("pending");

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchSymptoms();
  }, []);

  const fetchSymptoms = async () => {
    try {
      const doctorId = localStorage.getItem("userId");
      if (!doctorId) {
        alert("User session expired. Please log in again.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/symptoms/doctor/${doctorId}`
      );

      const formattedData = response.data.map((item) => ({
        id: item.id,
        patient_name: item.patient_name || "N/A",
        patient_email: item.patient_email || "N/A",
        patient_age: item.patient_age || "N/A",
        patient_gender: item.patient_gender || "N/A",
        doctor_name: item.doctor_name || "N/A",
        description: item.description,
        image: item.image,
        status: item.status,
        created_at: item.created_at,
        updated_at: item.updated_at,
      }));

      setSymptoms(formattedData);
      setFilteredSymptoms(formattedData);
    } catch (error) {
      console.error("Error fetching doctor symptoms:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter & Search logic
  useEffect(() => {
    let filtered = [...symptoms];

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (s) =>
          s.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.patient_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((s) => s.status === statusFilter);
    }

    setFilteredSymptoms(filtered);
  }, [searchQuery, statusFilter, symptoms]);

  const handleOpenEdit = (symptom) => {
    setEditId(symptom.id);
    setEditStatus(symptom.status || "pending");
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

  const getStatusConfig = (status) => {
    switch (status) {
      case "verified":
        return {
          bgcolor: "#e8f5e8",
          textColor: "#2e7d32",
          icon: "✓",
        };
      case "pending":
        return {
          bgcolor: "#fff3e0",
          textColor: "#ed6c02",
          icon: "⏳",
        };
      case "unverified":
        return {
          bgcolor: "#ffebee",
          textColor: "#d32f2f",
          icon: "❌",
        };
      default:
        return {
          bgcolor: "#f5f5f5",
          textColor: "#757575",
          icon: "?",
        };
    }
  };

  return (
    <>
      <DoctorHeader />

      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #fff 0%)",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          {/* Header Section */}
          <Paper
            elevation={0}
            sx={{
              background: "rgba(221, 227, 237, 0.95)",
              backdropFilter: "blur(10px)",
              borderRadius: 4,
              p: 4,
              mb: 4,
              textAlign: "center",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(45deg, #121526ff, #8109faff)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                mb: 1,
              }}
            >
              Symptoms Assigned to Me
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Manage and verify symptoms reported by your patients
            </Typography>
          </Paper>

          {/* Search & Filter */}
          <Paper
            elevation={0}
            sx={{
              background: "rgba(221, 227, 237, 0.95)",
              backdropFilter: "blur(10px)",
              borderRadius: 3,
              p: 3,
              mb: 4,
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 3,
              }}
            >
              {/* Search Field */}
              <TextField
                placeholder="Search by patient, email, or description..."
                variant="outlined"
                size="medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: "primary.main" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  flex: 1,
                  minWidth: "300px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    backgroundColor: "rgba(255,255,255,0.8)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,1)",
                      transform: "translateY(-1px)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    },
                    "&.Mui-focused": {
                      backgroundColor: "rgba(255,255,255,1)",
                      transform: "translateY(-1px)",
                      boxShadow: "0 6px 20px rgba(102,126,234,0.3)",
                    },
                  },
                }}
              />

              {/* Filter Dropdown */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <FilterList sx={{ color: "primary.main" }} />
                <FormControl
                  variant="outlined"
                  sx={{
                    minWidth: 160,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      backgroundColor: "rgba(255,255,255,0.8)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,1)",
                        transform: "translateY(-1px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      },
                    },
                  }}
                >
                  <Select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="">All Status</MenuItem>
                    <MenuItem value="verified">Verified</MenuItem>
                    <MenuItem value="unverified">Unverified</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Paper>

          {/* Cards Section */}
          {loading ? (
            <Typography align="center">Loading symptoms...</Typography>
          ) : filteredSymptoms.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                p: 6,
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <Typography variant="h5" color="text.secondary" gutterBottom>
                No symptoms found
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {searchQuery || statusFilter
                  ? "Try adjusting your search criteria"
                  : "No symptoms have been assigned to you yet"}
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {filteredSymptoms.map((symptom, index) => {
                const statusConfig = getStatusConfig(symptom.status);
                const src = symptom.image
                  ? symptom.image.startsWith("/uploads")
                    ? `http://localhost:5000${symptom.image}`
                    : `http://localhost:5000/uploads/${symptom.image}`
                  : null;

                return (
                  <Grid item xs={12} sm={6} md={4} key={symptom.id}>
                    <Fade in timeout={300 + index * 100}>
                      <Card
                        sx={{
                          height: "100%",
                          borderRadius: 3,
                          background: "rgba(255,255,255,0.95)",
                          backdropFilter: "blur(10px)",
                          border: "1px solid rgba(255,255,255,0.2)",
                          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                          overflow: "hidden",
                          "&:hover": {
                            transform: "scale(1.02) translateY(-8px)",
                            boxShadow: "0 25px 80px rgba(0,0,0,0.2)",
                          },
                        }}
                      >
                        {src && (
                          <CardMedia
                            component="img"
                            height="200"
                            image={src}
                            alt="symptom"
                            sx={{
                              objectFit: "cover",
                              transition: "transform 0.3s ease",
                              "&:hover": { transform: "scale(1.05)" },
                            }}
                          />
                        )}

                        <CardContent sx={{ p: 3 }}>
                          <Typography variant="body2" color="text.secondary">
                            Added: {formatDate(symptom.created_at)}
                          </Typography>
                          <Typography variant="h6" fontWeight={600}>
                            {symptom.patient_name} ({symptom.patient_age},{" "}
                            {symptom.patient_gender})
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Email: {symptom.patient_email}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Doctor: {symptom.doctor_name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              mt: 1,
                              lineHeight: 1.6,
                              display: "-webkit-box",
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {symptom.description}
                          </Typography>

                          <Chip
                            label={`${statusConfig.icon} ${symptom.status}`}
                            sx={{
                              mt: 2,
                              backgroundColor: statusConfig.bgcolor,
                              color: statusConfig.textColor,
                              fontWeight: 600,
                              textTransform: "capitalize",
                              border: `1px solid ${statusConfig.textColor}20`,
                            }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            Last Updated: {formatDate(symptom.updated_at)}
                          </Typography>

                          <Box
                            sx={{
                              textAlign: "right",
                              mt: 3,
                              display: "flex",
                              gap: 2,
                              justifyContent: "flex-end",
                            }}
                          >
                            {src && (
                              <Button
                                size="small"
                                variant="outlined"
                                component="a"
                                href={src}
                                download
                                sx={{
                                  borderRadius: 2,
                                  px: 2.5,
                                  py: 1,
                                  fontWeight: 600,
                                  textTransform: "none",
                                }}
                              >
                                Download Image
                              </Button>
                            )}

                            <Button
                              size="small"
                              variant="contained"
                              startIcon={<Edit />}
                              onClick={() => handleOpenEdit(symptom)}
                              sx={{
                                background:
                                  "linear-gradient(45deg, #6a11cb, #2575fc)",
                                color: "#fff",
                                fontWeight: 600,
                                borderRadius: 2,
                                px: 2.5,
                                py: 1,
                                textTransform: "none",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                  background:
                                    "linear-gradient(45deg, #2575fc, #6a11cb)",
                                  transform: "translateY(-2px)",
                                  boxShadow: "0 6px 20px rgba(102,126,234,0.4)",
                                },
                              }}
                            >
                              Edit Status
                            </Button>
                          </Box>
                        </CardContent>
                      </Card>
                    </Fade>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </Container>
      </Box>

      {/* Edit Dialog */}
      <Dialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        maxWidth="xs"
        fullWidth
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            p: 2,
            backgroundColor: "#f4f8ff",
            borderBottom: "1px solid #ddd",
          }}
        >
          <Typography variant="h6">Edit Symptom Status</Typography>
          <IconButton onClick={() => setOpenEdit(false)}>
            <Close />
          </IconButton>
        </Box>

        <DialogContent>
          <Select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            fullWidth
          >
            <MenuItem value="verified">Verified</MenuItem>
            <MenuItem value="unverified">Unverified</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
          </Select>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveStatus}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      <DoctorFooter />
    </>
  );
};

export default ViewSymptomDoctor;
