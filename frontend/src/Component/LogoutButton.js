import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };
  return (
    <Button
      variant="contained"
      color="primary"
      onClick={handleLogout}
      fullWidth
    >
      Logout
    </Button>
  );
};

export default LogoutButton;
