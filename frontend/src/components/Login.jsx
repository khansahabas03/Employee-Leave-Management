import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Swal from "sweetalert2";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/auth/login", {
        username,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("employeeId", res.data.employeeId);
      localStorage.setItem("role", res.data.role);

      Swal.fire("Success", "Login successful", "success");

      res.data.role === "MANAGER"
        ? navigate("/manager")
        : navigate("/employee");

    } catch (err) {

      if (err.response.status === 404) {
        Swal.fire("Not Registered", "User not registered", "warning");
      } else {
        Swal.fire("Error", "Invalid credentials", "error");
      }
    }
  };


  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow p-4 col-md-4">

        <h2 className="text-center mb-1">
          Employee Leave Management System
        </h2>

        <p className="text-center text-muted mb-4">
          Secure Login Portal
        </p>

        <input
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={login}
        >
          Login
        </button>

        <p className="text-center mt-3 mb-0">
          New employee?
          <a href="/register" className="ms-1">Register here</a>
        </p>

      </div>
    </div>
  );

}
