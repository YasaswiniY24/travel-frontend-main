import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    // Validation
    if (!form.username || !form.email || !form.password) {
      setError("All fields are required!");
      setLoading(false);
      return;
    }
    
    if (form.password.length < 4) {
      setError("Password must be at least 4 characters long!");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:8081/auth/signup", form, {
        headers: { "Content-Type": "application/json" }
      });
      alert(res.data);
      navigate("/");
    } catch (err) {
      console.error("Signup error:", err);
      if (err.response?.status === 400) {
        setError("Invalid input - please check your details!");
      } else if (err.response?.status === 409) {
        setError("Username or email already exists!");
      } else if (err.response?.data) {
        setError(err.response.data);
      } else if (err.message === "Network Error") {
        setError("Cannot connect to server. Make sure backend is running on port 8081!");
      } else {
        setError("Registration failed. Please try again.");
      }
      alert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container travel-theme">
      <div className="auth-box">
        <h2>Create TravelEase Account</h2>
        {error && <div className="error-message" style={{ color: "red", marginBottom: "10px", padding: "10px", backgroundColor: "#ffe0e0", borderRadius: "4px" }}>{error}</div>}
        <form onSubmit={handleSignup}>
          <input 
            type="text" 
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })} 
            required 
            disabled={loading}
          />
          <input 
            type="email" 
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} 
            required 
            disabled={loading}
          />
          <input 
            type="password" 
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} 
            required 
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>
        <p>Already registered? <Link to="/">Login</Link></p>
      </div>
    </div>
  );
}
