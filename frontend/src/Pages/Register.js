import {
  Box,
  Button,
  Container,
  Link,
  TextField,
  Typography,
  MenuItem,
  IconButton,
  InputAdornment,
  Grid,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// ✅ Replace with your assets
import brain from "../assets/brain.png";
import logo from "../assets/LogoAdmin4.png";

const Register = () => {
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [role] = useState("Patient");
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

  const navigate = useNavigate();

  const handleRegister = async () => {
    // Reset backend errors before new request
    setEmailError("");
    setContactError("");

    // Frontend validations
    if (!name.trim()) {
      alert("Name is required");
      return;
    }
    if (!/^[a-zA-Z\s]*$/.test(name)) {
      alert("Name must only contain letters and spaces");
      return;
    }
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

    if (!age.trim()) {
      alert("Age is required");
      return;
    }
    if (isNaN(age) || age < 0 || age > 120) {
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
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
        age,
        gender,
        contact,
        address,
      });

      alert("Registration successful");
      navigate("/");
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

  return (
    <Container
      maxWidth="1g"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          width: "85%",
          boxShadow: 3,
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        {/* Left Side - Image & Text */}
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
                <Typography variant="body2">Early Stroke Detection</Typography>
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

        {/* Right Side - Register Form */}
        <Box
          sx={{
            flex: 1,
            backgroundColor: "#fff",
            p: 5,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <img
            src={logo}
            alt="Logo"
            style={{ maxWidth: "40%", borderRadius: "16px", margin: "0 auto" }}
          />
          <Typography
            variant="body2"
            textAlign="center"
            mb={3}
            color="text.secondary"
          >
            Create your account to access the stroke care dashboard
          </Typography>

          <Grid container spacing={2}>
            {/* NAME */}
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

            {/* EMAIL */}
            <Grid item xs={12} sm={6}>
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
                    : emailTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                    ? "Enter a valid email address"
                    : emailError
                }
              />
            </Grid>

            {/* PASSWORD */}
            <Grid item xs={12} sm={6}>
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
            </Grid>

            {/* AGE */}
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
                  ageTouched && (age.trim() === "" || age < 0 || age > 120)
                }
                helperText={
                  ageTouched
                    ? age.trim() === ""
                      ? "Age is required"
                      : age < 0 || age > 120
                      ? "Age must be between 0 and 120"
                      : ""
                    : ""
                }
              />
            </Grid>

            {/* GENDER */}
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

            {/* CONTACT */}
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
                  (!/^\d{10}$/.test(contact) || !!contactError)
                }
                helperText={
                  contactTouched && !/^\d{10}$/.test(contact)
                    ? "Contact number must be exactly 10 digits"
                    : contactError
                }
              />
            </Grid>

            {/* ADDRESS */}

            <TextField
              variant="outlined"
              label="Address"
              multiline
              rows={3}
              size="small"
              sx={{ minWidth: "532px" }}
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
            ></TextField>

            {/* REGISTER BUTTON */}
            <Button
              variant="contained"
              fullWidth
              onClick={handleRegister}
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
              Register
            </Button>
          </Grid>

          {/* ALREADY REGISTERED */}
          <Box
            mt={2}
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Typography variant="body2">
              Already Registered?{" "}
              <Link href="/" underline="hover">
                Click Here
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Register;
