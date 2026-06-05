import { NavLink } from "react-router-dom";
import { useLogout } from "../../Hooks/useLogout";
import { useAuthContext } from "../../Hooks/useAuthContext";
import Button from "../common/Button";
import "../Navbar/NavbarStyle.css";

const Navbar = () => {
  const { user } = useAuthContext();
  const { logout } = useLogout();

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar__brand">WorkBuddy</NavLink>

      {user && (
        <div className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
            Workouts
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
            Dashboard
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => isActive ? "active" : ""}>
            Profile
          </NavLink>
        </div>
      )}

      {user ? (
        <div className="navbar__user">
          <span>{user.email}</span>
          <Button variant="outline" onClick={logout}>Logout</Button>
        </div>
      ) : (
        <div className="navbar__auth">
          <NavLink to="/signup">Sign Up</NavLink>
          <NavLink to="/login">Login</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
