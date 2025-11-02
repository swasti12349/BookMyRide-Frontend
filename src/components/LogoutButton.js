// LogoutButton.jsx
import React from "react";
import { Button, message } from "antd";

const LogoutButton = () => {
  const handleLogout = () => {
    
    localStorage.removeItem("userRole");
    localStorage.removeItem("userToken");
    sessionStorage.clear();

    message.success("Logged out successfully");

    
    window.location.href = "/login";
  };

  return (
    <Button danger type="primary" onClick={handleLogout}>
      Logout
    </Button>
  );
};

export default LogoutButton;
