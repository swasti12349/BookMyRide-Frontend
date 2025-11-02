import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import SignUp from "./components/Signup";
import RiderPanel from "./components/RiderPanel";
import DriverPanel from "./components/DriverPanel";

const App = () => {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole");
    if (storedRole) setRole(storedRole);
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route
          path="/"
          element={
            role
              ? <Navigate to={role === "RIDER" ? "/rider/dashboard" : "/driver/dashboard"} />
              : <Login onLoginSuccess={(r) => setRole(r)} />
          }
        />

        {/* Sign Up */}
        <Route
          path="/signup"
          element={!role ? <SignUp /> : <Navigate to="/" />}
        />

        {/* Rider Dashboard */}
        <Route
          path="/rider/dashboard"
          element={role === "RIDER" ? <RiderPanel /> : <Navigate to="/" />}
        />

        {/* Driver Dashboard */}
        <Route
          path="/driver/dashboard"
          element={role === "DRIVER" ? <DriverPanel /> : <Navigate to="/" />}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
