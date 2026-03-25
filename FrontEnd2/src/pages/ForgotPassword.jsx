import { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const submit = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email,
      });
      alert("Reset link sent (check console)");
    } catch (err) {
      alert("Email not found");
    }
  };

  return (
    <div className="auth-box">
      <h2>Forgot Password</h2>
      <input
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={submit}>Send Reset Link</button>
    </div>
  );
};

export default ForgotPassword;