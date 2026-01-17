import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../constants";

const NavBar = () => {
  return (
    <header>
      <nav>
        <Link to="/">
          <img src="/logo.svg" alt="Apple logo" />
        </Link>

        <ul>
          {navLinks.map(({ label, path }) => (
            <li key={label}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  isActive ? "text-white" : "text-gray"
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex-center gap-3">
          <button>
            <img src="/search.svg" alt="Search" />
          </button>
          <button>
            <img src="/cart.svg" alt="Cart" />
          </button>
        </div>
      </nav>
    </header>
  );
};
export default NavBar;
