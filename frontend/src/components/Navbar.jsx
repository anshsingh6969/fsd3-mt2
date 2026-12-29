import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-badge">LF</span>
          <div>
            <span className="brand-title">Campus Lost &amp; Found</span>
            <span className="brand-subtitle">Student Utility Portal</span>
          </div>
        </NavLink>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/report"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Report Item
          </NavLink>
          <NavLink
            to="/browse"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Browse Items
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
