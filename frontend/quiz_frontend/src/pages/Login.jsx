import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Clear fields on mount to bypass browser injection
  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = { email, password };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        
        
        localStorage.setItem("first_name", data.user.first_name);
        localStorage.setItem("last_name", data.user.last_name);
        localStorage.setItem("email", data.user.email);
        localStorage.setItem("mobile", data.user.mobile);
        localStorage.setItem("technology", data.user.technology);
        localStorage.setItem("score", data.user.score);

    
        localStorage.setItem("token", data.token);

        alert("Login Successful");
        navigate("/home");

      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server not responding. Try again later.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit} autoComplete="off">
       
        <input type="text" name="email" style={{ display: 'none' }} tabIndex="-1" aria-hidden="true" />
        <input type="password" name="password" style={{ display: 'none' }} tabIndex="-1" aria-hidden="true" />

        <input
          type="text"
          name="user_email_login"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="new-password"
        />

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            name="user_pass_login"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit">Login</button>
      </form>

      <p>
        Forgot password?{" "}
        <span onClick={() => navigate("/forgot-password")}>Reset here</span>
      </p>

      <p>
        Don’t have an account?{" "}
        <span onClick={() => navigate("/register")}>Register</span>
      </p>
    </div>
  );
}

export default Login;