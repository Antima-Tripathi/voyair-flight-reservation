import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("userdata");


    // Redirect to login page
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        
        <div className="logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">VoyAir</span>
        </div>

        <ul className="nav-menu">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/book-flight">Book Flight</NavLink></li>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/my-bookings">My Bookings</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
