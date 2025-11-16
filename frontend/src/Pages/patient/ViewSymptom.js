import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Typography,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Skeleton,
  Paper,
  Fade,
} from "@mui/material";
import {
  Search,
  FilterList,
  LocalHospital,
  Person,
  Description,
} from "@mui/icons-material";
import UserHeader from "../../Component/UserHeader";
import PatientFooter from "../../Component/PatientFooter";

const ViewSymptom = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);

  // search + filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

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

  useEffect(() => {
    fetchSymptoms();
  }, []);

  const fetchSymptoms = async () => {
    try {
      const patientId = localStorage.getItem("userId");
      if (!patientId) {
        alert("User session expired. Please log in again.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/symptoms/patient/${patientId}`
      );

      const formattedData = response.data.map((item) => ({
        id: item.id,
        patient_name: item.patient_name || "N/A",
        doctor_name: item.doctor_name || "N/A",
        description: item.description,
        image: item.image,
        status: item.status,
        created_at: item.created_at,
        updated_at: item.updated_at,
      }));

      setSymptoms(formattedData);
    } catch (error) {
      console.error("Error fetching symptoms:", error);
    } finally {
      setLoading(false);
    }
  };

  // filter + search logic
  const filteredSymptoms = symptoms.filter((s) => {
    const matchesSearch =
      s.doctor_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter ? s.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const getStatusConfig = (status) => {
    switch (status) {
      case "verified":
        return {
          color: "success",
          bgcolor: "#e8f5e8",
          textColor: "#2e7d32",
          icon: "✓",
        };
      case "pending":
        return {
          color: "warning",
          bgcolor: "#fff3e0",
          textColor: "#ed6c02",
          icon: "⏳",
        };
      case "unverified":
        return {
          color: "error",
          bgcolor: "#ffebee",
          textColor: "#d32f2f",
          icon: "❌",
        };
      default:
        return {
          color: "default",
          bgcolor: "#f5f5f5",
          textColor: "#757575",
          icon: "?",
        };
    }
  };

  const LoadingSkeleton = () => (
    <Grid container spacing={3}>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <Skeleton variant="rectangular" height={200} />
            <CardContent>
              <Skeleton variant="text" height={30} width="80%" />
              <Skeleton variant="text" height={25} width="60%" />
              <Skeleton variant="text" height={20} width="90%" />
              <Box sx={{ mt: 2 }}>
                <Skeleton variant="rounded" height={24} width={80} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <>
      <UserHeader />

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
              My Health Journey
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Track and manage your submitted symptoms
            </Typography>
          </Paper>

          {/* Search and Filter Section */}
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
                placeholder="Search by doctor or description..."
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

          {/* Content Section */}
          {loading ? (
            <LoadingSkeleton />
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
              <LocalHospital
                sx={{ fontSize: 80, color: "text.secondary", mb: 2 }}
              />
              <Typography variant="h5" color="text.secondary" gutterBottom>
                No symptoms found
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {searchQuery || statusFilter
                  ? "Try adjusting your search criteria"
                  : "Start by submitting your first symptom"}
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {filteredSymptoms.map((symptom, index) => {
                const statusConfig = getStatusConfig(symptom.status);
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
                          transform: "scale(1)",
                          "&:hover": {
                            transform: "scale(1.02) translateY(-8px)",
                            boxShadow: "0 25px 80px rgba(0,0,0,0.2)",
                          },
                        }}
                      >
                        {symptom.image && (
                          <Box
                            sx={{ position: "relative", overflow: "hidden" }}
                          >
                            <CardMedia
                              component="img"
                              height="200"
                              image={`http://localhost:5000/uploads/${symptom.image}`}
                              alt="symptom"
                              sx={{
                                objectFit: "cover",
                                transition: "transform 0.3s ease",
                                "&:hover": {
                                  transform: "scale(1.05)",
                                },
                              }}
                            />
                            <Box
                              sx={{
                                position: "absolute",
                                top: 12,
                                right: 12,
                                zIndex: 1,
                              }}
                            >
                              <Chip
                                label={`${statusConfig.icon} ${symptom.status}`}
                                size="small"
                                sx={{
                                  backgroundColor: statusConfig.bgcolor,
                                  color: statusConfig.textColor,
                                  fontWeight: 600,
                                  textTransform: "capitalize",
                                  border: `1px solid ${statusConfig.textColor}20`,
                                }}
                              />
                            </Box>
                          </Box>
                        )}

                        <CardContent
                          sx={{ p: 3, height: symptom.image ? "auto" : "100%" }}
                        >
                          <Typography variant="body2" color="text.secondary">
                            Added: {formatDate(symptom.created_at)}
                          </Typography>
                          {/* Patient Info */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 2,
                            }}
                          >
                            <Person
                              sx={{
                                color: "primary.main",
                                mr: 1,
                                fontSize: 20,
                              }}
                            />
                            <Typography variant="body2" color="">
                              Patient: <strong>{symptom.patient_name}</strong>
                            </Typography>
                          </Box>

                          {/* Doctor Info */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 2,
                            }}
                          >
                            <LocalHospital
                              sx={{
                                color: "primary.main",
                                mr: 1,
                                fontSize: 20,
                              }}
                            />
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                              Dr. {symptom.doctor_name}
                            </Typography>
                          </Box>

                          {/* Description */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              mb: 3,
                            }}
                          >
                            <Description
                              sx={{
                                color: "text.secondary",
                                mr: 1,
                                fontSize: 20,
                                mt: 0.2,
                              }}
                            />
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                lineHeight: 1.6,
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {symptom.description}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            Last Updated: {formatDate(symptom.updated_at)}
                          </Typography>

                          {/* Status Chip (if no image) */}
                          {!symptom.image && (
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "flex-start",
                              }}
                            >
                              <Chip
                                label={`${statusConfig.icon} ${symptom.status}`}
                                size="medium"
                                sx={{
                                  backgroundColor: statusConfig.bgcolor,
                                  color: statusConfig.textColor,
                                  fontWeight: 600,
                                  textTransform: "capitalize",
                                  border: `1px solid ${statusConfig.textColor}20`,
                                }}
                              />
                            </Box>
                          )}
                        </CardContent>
                      </Card>
                    </Fade>
                  </Grid>
                );
              })}
            </Grid>
          )}

          {/* Divider after symptom cards */}
          <Box sx={{ mt: 8, mb: 4 }}>
            <hr
              style={{
                border: "none",
                borderTop: "2px solid rgba(0,0,0,0.1)",
                maxWidth: "90%",
                margin: "0 auto",
              }}
            />
          </Box>
        </Container>
      </Box>
      {/* Other Warning Signs Section */}
      <Box sx={{ mt: 8, mb: 6 }}>
        <Typography variant="h4" align="center" sx={{ fontWeight: 700, mb: 1 }}>
          Other Warning Signs
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Additional symptoms that may indicate a stroke emergency
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {/* Sudden Symptoms */}
          <Grid item xs={12} md={6}>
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
                transform: "scale(1)",
                "&:hover": {
                  transform: "scale(1.02) translateY(-8px)",
                  boxShadow: "0 25px 80px rgba(0,0,0,0.2)",
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#e67e22", mb: 2 }}
                >
                  ⚠ Sudden Symptoms
                </Typography>
                <ul style={{ paddingLeft: "20px", margin: 0, lineHeight: 1.8 }}>
                  <li>Sudden severe headache with no known cause</li>
                  <li>Sudden trouble seeing in one or both eyes</li>
                  <li>Sudden trouble walking, dizziness, loss of balance</li>
                  <li>Sudden confusion or trouble understanding</li>
                </ul>
              </CardContent>
            </Card>
          </Grid>

          {/* Time-Critical Actions */}
          <Grid item xs={12} md={6}>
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
                transform: "scale(1)",
                "&:hover": {
                  transform: "scale(1.02) translateY(-8px)",
                  boxShadow: "0 25px 80px rgba(0,0,0,0.2)",
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#2980b9", mb: 2 }}
                >
                  ⏱ Time-Critical Actions
                </Typography>
                <ul style={{ paddingLeft: "20px", margin: 0, lineHeight: 1.8 }}>
                  <li>Seek medical help immediately — don’t delay</li>
                  <li>Note the time symptoms first appeared</li>
                  <li>Stay with the person until help arrives</li>
                  <li>Don’t give food, water, or medication</li>
                </ul>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
      {/* Risk Factors Section */}
      <Box sx={{ mt: 10, mb: 8 }}>
        <Typography variant="h4" align="center" sx={{ fontWeight: 700, mb: 1 }}>
          Risk Factors
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="text.secondary"
          sx={{ mb: 5 }}
        >
          Understanding controllable and uncontrollable stroke risk factors
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {/* Controllable Risk Factors */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-6px) scale(1.01)",
                  boxShadow: "0 25px 80px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <span style={{ color: "#27ae60", marginRight: "8px" }}>
                    🛡
                  </span>
                  Controllable Risk Factors
                </Typography>

                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {[
                    "High Blood Pressure",
                    "Smoking",
                    "Diabetes",
                    "High Cholesterol",
                    "Obesity",
                    "Physical Inactivity",
                  ].map((factor, i) => (
                    <Box
                      key={i}
                      sx={{
                        backgroundColor: "#f9fafb",
                        px: 2.5,
                        py: 1,
                        borderRadius: "9999px",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                      }}
                    >
                      {factor}
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Uncontrollable Risk Factors */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                background: "rgba(255,255,255,0.95)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                overflow: "hidden",
                "&:hover": {
                  transform: "translateY(-6px) scale(1.01)",
                  boxShadow: "0 25px 80px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <span style={{ color: "#8e44ad", marginRight: "8px" }}>
                    ⚡
                  </span>
                  Uncontrollable Risk Factors
                </Typography>

                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {[
                    "Age (55+)",
                    "Gender (higher risk for men)",
                    "Family History",
                    "Previous Stroke/TIA",
                    "Certain Medical Conditions",
                    "Race/Ethnicity",
                  ].map((factor, i) => (
                    <Box
                      key={i}
                      sx={{
                        backgroundColor: "#f9fafb",
                        px: 2.5,
                        py: 1,
                        borderRadius: "9999px",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                      }}
                    >
                      {factor}
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
      {/* Report Stroke Symptoms Section */}
      <Box sx={{ mt: 10, mb: 12, textAlign: "center" }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Report Stroke Symptoms
        </Typography>
        <Typography
          variant="subtitle1"
          color="text.secondary"
          sx={{ mb: 5, maxWidth: "700px", mx: "auto" }}
        >
          If you're experiencing stroke symptoms or want to report them for
          someone else, use our secure platform to connect with medical
          professionals.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          {/* Report Symptoms Button */}
          <Link to="/symptoms" style={{ textDecoration: "none" }}>
            <Box
              component="button"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                border: "none",
                background: "#0d6efd",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "#0b5ed7",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(13,110,253,0.4)",
                },
              }}
            >
              Report Symptoms Now
            </Box>
          </Link>

          {/* Return to Home Button */}
          <Link to="/home" style={{ textDecoration: "none" }}>
            <Box
              component="button"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                border: "1px solid #ccc",
                background: "#fff",
                color: "#333",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                  background: "#f8f9fa",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                },
              }}
            >
              Return to Home
            </Box>
          </Link>
        </Box>
      </Box>
      <PatientFooter />
    </>
  );
};

export default ViewSymptom;
