import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice.js";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleInput = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(loginUser(formData));
    if (loginUser.fulfilled.match(result)) navigate("/");
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome back</h1>
        <label>Email<input name="email" type="email" value={formData.email} onChange={handleInput} autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" value={formData.password} onChange={handleInput} autoComplete="current-password" required /></label>
        {error && <p className="message error">{error}</p>}
        <button disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
        <p>New here? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
};

export default Login;
