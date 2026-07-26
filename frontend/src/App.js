import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import EmployeeDirectory from "./pages/EmployeeDirectory";
import Login from "./pages/Login";

function App() {
  const admin = localStorage.getItem("admin");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            admin ? (
              <Navigate to="/employees" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/login"
          element={
            admin ? (
              <Navigate to="/employees" />
            ) : (
              <Login />
            )
          }
        />

        <Route
          path="/employees"
          element={
            admin ? (
              <EmployeeDirectory />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;