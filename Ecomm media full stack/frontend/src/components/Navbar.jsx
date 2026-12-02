import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice.js";

const Navbar = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">e<span>.</span>store</Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        {user ? (
          <>
            <span className="welcome">Hi, {user.username}</span>
            <button className="nav-button" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <Link className="nav-cta" to="/register">Get started</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
