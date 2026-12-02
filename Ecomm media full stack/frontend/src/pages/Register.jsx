import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/authSlice.js";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, message } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const handleInput = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(registerUser(formData));
    if (registerUser.fulfilled.match(result)) navigate("/login");
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <label>Username<input name="username" value={formData.username} onChange={handleInput} autoComplete="username" required /></label>
        <label>Email<input name="email" type="email" value={formData.email} onChange={handleInput} autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" value={formData.password} onChange={handleInput} autoComplete="new-password" minLength="6" required /></label>
        {error && <p className="message error">{error}</p>}
        {message && <p className="message success">{message}</p>}
        <button disabled={loading}>{loading ? "Creating account..." : "Register"}</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
};

export default Register;
