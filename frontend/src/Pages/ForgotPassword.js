import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import brain from "../assets/brain.png";
import logo from "../assets/LogoAdmin4.png";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (value && !/^\d$/.test(value)) return;

    const otpArray = [...otp];
    otpArray[index] = value;
    setOtp(otpArray);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const sendOTP = async () => {
    if (!email) {
      alert("Email is required");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Invalid email format");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/otp/forgot-password", {
        email,
      });
      alert("OTP sent to your email");
      setStep(2);
    } catch (error) {
      alert("Error sending OTP");
    }
  };

  const resetPassword = async () => {
    if (!newPassword) {
      alert("New password is required");
      return;
    }
    if (otp.some((digit) => digit === "")) {
      alert("Please enter the complete OTP");
      return;
    }

    try {
      const otpCode = otp.join("");
      await axios.post("http://localhost:5000/api/otp/reset-password", {
        email,
        otp: otpCode,
        newPassword,
      });
      navigate("/");
      alert("Password reset successful");
    } catch (error) {
      alert("Invalid OTP");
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
          {/* Left side (same as Login) */}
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
                  style={{ maxWidth: "160px", borderRadius: "12px" }}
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
                <br /> & Analysis System
              </Typography>
            </Box>
          </Box>

          {/* Right side (Forgot Password form) */}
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
              <img
                src={logo}
                alt="Logo"
                style={{ maxWidth: "180px", borderRadius: "8px", marginBottom: "10px" }}
              />
              <Typography variant="h5" fontWeight="600" color="#1a202c" mb={1}>
                Forgot Password
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                {step === 1
                  ? "Enter your email to receive a verification code"
                  : "Enter the verification code and new password"}
              </Typography>
            </Box>

            {step === 1 ? (
              <>
                <TextField
                  label="Email Address"
                  type="email"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                    },
                  }}
                />
                <Button
                  variant="contained"
                  fullWidth
                  onClick={sendOTP}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #42a5f5 0%, #ab47bc 100%)",
                    fontWeight: "600",
                  }}
                >
                  Send Verification Code
                </Button>
              </>
            ) : (
              <>
                <Box sx={{ display: "flex", gap: 1, justifyContent: "center", mb: 3 }}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(e, index)}
                      style={{
                        width: "45px",
                        height: "45px",
                        textAlign: "center",
                        fontSize: "18px",
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                      }}
                    />
                  ))}
                </Box>
                <TextField
                  label="New Password"
                  type="password"
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  onChange={(e) => setNewPassword(e.target.value)}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                    },
                  }}
                />
                <Button
                  variant="contained"
                  fullWidth
                  onClick={resetPassword}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #42a5f5 0%, #ab47bc 100%)",
                    fontWeight: "600",
                  }}
                >
                  Reset Password
                </Button>
              </>
            )}

            <Box sx={{ textAlign: "center", mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Remember your password?{" "}
                <Link to="/" style={{ color: "#42a5f5", fontWeight: "500" }}>
                  Sign In
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ForgotPassword;
