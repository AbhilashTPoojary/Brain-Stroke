import {
  Box,
  Button,
  Container,
  Link,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import brain from "../assets/brain.png";
import logo from "../assets/LogoAdmin4.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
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
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );
      if (response.data.success) {
        localStorage.setItem("userId", response.data.id);
        localStorage.setItem("userRole", response.data.role);
        localStorage.setItem("userName", response.data.name);
        localStorage.setItem("userEmail", response.data.email);

        // ✅ Debug logs
        console.log("Login Success:");
        console.log("User ID:", response.data.id);
        console.log("Role:", response.data.role);
        console.log("Name:", response.data.name);
        console.log("Email:", response.data.email);
      }

      const role = response.data.role;
      if (role === "Admin") navigate("/adminDash");
      else if (role === "Patient") navigate("/home");
      else if (role === "Doctor") navigate("/doctorhome");
      else alert("Role not Recognized");
    } catch (error) {
      if (error.response && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert("Login failed. Please check your credentials.");
      }
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            width: "100%",
            maxWidth: "900px",
            margin: "0 auto",
            backgroundColor: "white",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          {/* Left Side */}
          <Box
            sx={{
              flex: 1,
              background: "linear-gradient(135deg, #42a5f5 0%, #5510f8ff 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 5,
              color: "white",
              position: "relative",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0, 0, 0, 0.1)",
              },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
              <Box
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  borderRadius: "16px",
                  p: 3,
                  mb: 3,
                  backdropFilter: "blur(10px)",
                }}
              >
                <img
                  src={brain}
                  alt="Brain"
                  style={{
                    maxWidth: "160px",
                    width: "100%",
                    borderRadius: "12px",
                  }}
                />
              </Box>

              <Typography
                variant="h5"
                fontWeight="600"
                textAlign="center"
                mb={3}
                sx={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
              >
                Advanced Stroke Prediction
                <br />& Analysis System
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "12px",
                    p: 2,
                    backdropFilter: "blur(5px)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.25)",
                      transform: "translateX(5px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      fontSize: "20px",
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      borderRadius: "8px",
                      p: 1,
                      minWidth: "36px",
                      textAlign: "center",
                    }}
                  >
                    🔍
                  </Box>
                  <Typography variant="body2">
                    Early Stroke Detection
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "12px",
                    p: 2,
                    backdropFilter: "blur(5px)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.25)",
                      transform: "translateX(5px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      fontSize: "20px",
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      borderRadius: "8px",
                      p: 1,
                      minWidth: "36px",
                      textAlign: "center",
                    }}
                  >
                    📊
                  </Box>
                  <Typography variant="body2">Risk Factor Analysis</Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "12px",
                    p: 2,
                    backdropFilter: "blur(5px)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 0.25)",
                      transform: "translateX(5px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      fontSize: "20px",
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      borderRadius: "8px",
                      p: 1,
                      minWidth: "36px",
                      textAlign: "center",
                    }}
                  >
                    👨‍⚕️
                  </Box>
                  <Typography variant="body2">
                    Medical Professional Verification
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Right Side - Login Form */}
          <Box
            sx={{
              flex: 1,
              p: 5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Box
                sx={{
                  display: "inline-block",
                  borderRadius: "12px",
                  p: 2,
                }}
              >
                <img
                  src={logo}
                  alt="Logo"
                  style={{
                    maxWidth: "200px",
                    borderRadius: "8px",
                  }}
                />
              </Box>
              <Typography variant="h5" fontWeight="600" color="#1a202c">
                Sign In
              </Typography>
            </Box>

            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              error={
                emailTouched &&
                (email.trim() === "" ||
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
              }
              helperText={
                emailTouched && email.trim() === ""
                  ? "Email is required"
                  : emailTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                  ? "Please enter a valid email address"
                  : ""
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: "#64748b" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 20px rgba(66, 165, 245, 0.3)",
                  },
                },
              }}
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setPasswordTouched(true)}
              error={passwordTouched && password.trim() === ""}
              helperText={
                passwordTouched && password.trim() === ""
                  ? "Password is required"
                  : ""
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#64748b" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      sx={{
                        transition: "all 0.2s ease",
                        "&:hover": {
                          backgroundColor: "rgba(66, 165, 245, 0.1)",
                        },
                      }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  },
                  "&.Mui-focused": {
                    boxShadow: "0 4px 20px rgba(66, 165, 245, 0.3)",
                  },
                },
              }}
            />

            <Button
              variant="contained"
              fullWidth
              onClick={handleLogin}
              sx={{
                mt: 3,
                mb: 3,
                py: 1.5,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #42a5f5 0%, #ab47bc 100%)",
                fontWeight: "600",
                textTransform: "none",
                fontSize: "16px",
                boxShadow: "0 6px 20px rgba(66, 165, 245, 0.4)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 25px rgba(66, 165, 245, 0.5)",
                  background:
                    "linear-gradient(135deg, #1e88e5 0%, #8e24aa 100%)",
                },
              }}
            >
              Sign In
            </Button>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Link
                href="/forgot-password"
                underline="hover"
                sx={{
                  color: "#42a5f5",
                  fontWeight: "500",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    color: "#1e88e5",
                    textDecoration: "none",
                  },
                }}
              >
                Forgot password?
              </Link>
              <Link
                href="/register"
                underline="hover"
                sx={{
                  color: "#42a5f5",
                  fontWeight: "500",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    color: "#1e88e5",
                    textDecoration: "none",
                  },
                }}
              >
                Sign up here
              </Link>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;
