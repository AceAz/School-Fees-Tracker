import {Link} from "react-router-dom";
function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">Loginpage</Link>
      </div>
      <div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/FeeTracker">Fee Tracker</Link></li>
          <li><Link to="/Loginpage">Login</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default NavBar;