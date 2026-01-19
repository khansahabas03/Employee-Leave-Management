import { useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const [id, setId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      await api.post("/auth/register", {
        id,
        username,
        password
      });

      Swal.fire("Success", "Registration successful", "success");
      navigate("/");

    } catch (err) {
      Swal.fire("Error", err.response.data, "error");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="text-center">Employee Registration</h3>

      <input
        className="form-control mt-3"
        placeholder="Employee ID (EMP001)"
        value={id}
        onChange={e => setId(e.target.value)}
      />

      <input
        className="form-control mt-2"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />

      <input
        type="password"
        className="form-control mt-2"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button className="btn btn-success w-100 mt-3" onClick={register}>
        Register
      </button>
    </div>
  );
}
