import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaGoogle } from "react-icons/fa";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "admin") navigate("/admin");
      else navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <label>Email</label>
          <div className="input-group">
            <input
              type="email"
              placeholder="Type your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <label>Password</label>
          <div className="input-group">
            <input
              type="password"
              placeholder="Type your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Forgot password */}
          <p
            className="forgot"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot password?
          </p>

          {/* Login button */}
          <button type="submit" className="login-btn">
            LOGIN
          </button>

          <p className="or">Or Sign Up Using</p>

          {/* Social login icons */}
          <div className="social-icons">
            <span className="fb"><FaFacebookF /></span>
            <span className="tw"><FaTwitter /></span>
            <span className="gg"><FaGoogle /></span>
          </div>

          <p className="or">Or Sign Up Using</p>
          <p className="signup">SIGN UP</p>
        </form>
      </div>
    </div>
  );
};

export default Login;