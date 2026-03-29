import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    mobile: "",
    email: "",
    password: "",
  });

  // Clear form on mount to stop browser injection
  useEffect(() => {
    setFormData({
      first_name: "",
      last_name: "",
      mobile: "",
      email: "",
      password: "",
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Map non-standard names back to formData keys if needed
    const fieldName = name === "user_email_reg" ? "email" : 
                      name === "user_pass_reg" ? "password" : name;
    
    setFormData(prev => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  
  const registerUser = async (e) => {
    if (e) e.preventDefault();
    try {
      const response = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.status === "success") {
        alert("Registration Successful! Redirecting to login...");
        navigate("/login");
      } else {
        alert(data.message || "Registration failed!");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong! Please try again.");
    }
  };

  return (
    <div className="register">
      <h2>Register</h2>
      <form onSubmit={registerUser} autoComplete="off">
        
        <input type="text" name="email" style={{ display: 'none' }} tabIndex="-1" aria-hidden="true" />
        <input type="password" name="password" style={{ display: 'none' }} tabIndex="-1" aria-hidden="true" />

      <input
        name="first_name"
        placeholder="First Name"
        value={formData.first_name}
        onChange={handleChange}
        autoComplete="new-password"
      />
      <input
        name="last_name"
        placeholder="Last Name"
        value={formData.last_name}
        onChange={handleChange}
        autoComplete="new-password"
      />
      <input
        name="mobile"
        placeholder="Mobile Number"
        value={formData.mobile}
        onChange={handleChange}
        autoComplete="new-password"
      />
      <input
        type="text"
        name="user_email_reg"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        autoComplete="new-password"
      />

      <div className="password-field">
        <input
          type={showPassword ? "text" : "password"}
          name="user_pass_reg"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="new-password"
        />
        <span
          className="eye-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      <button type="submit">Register</button>
      </form>

      <p className="login-link">
        Already have an account?{" "}
        <span onClick={() => navigate("/login")}>Login</span>
      </p>
    </div>
  );
}

export default Register;