
import { Link } from "react-router-dom";
import "./../styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg assessment-navbar">
      <div className="container">

        <Link className="navbar-brand" to="/">
          <span className="brand-icon">
            <i className="bi bi-mortarboard-fill"></i>
          </span>
          Lavanya's Assessment Portal
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="mainNavbar"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>

            <li className="nav-item">
              <Link
                className="btn btn-outline-primary teacher-btn"
                to="/teacher/login"
              >
                <i className="bi bi-person-workspace me-2"></i>
                Teacher Login
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="btn btn-primary student-btn"
                to="/student/login"
              >
                Student Portal
                <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
