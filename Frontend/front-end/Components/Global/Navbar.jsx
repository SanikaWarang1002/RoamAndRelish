
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  HiOutlineMenu,
  HiOutlineX,
  HiOutlineUserCircle,
  HiOutlineLogout,
} from "react-icons/hi";
import logo from "../../src/assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [menuOpen, setMenuOpen] = useState(false);

  const profileUsername = user?.username;

  const handleLogout = () => {
    localStorage.clear();
    setMenuOpen(false);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `transition-colors duration-200 hover:text-orange-300 ${
      isActive ? "font-semibold text-orange-300" : "text-white"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="relative z-50 bg-gray-800 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo and brand */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
          aria-label="Go to homepage"
        >
          <img
            src={logo}
            alt="Roam & Relish logo"
            className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
          />

          <span className="text-base font-extrabold tracking-tight sm:text-xl md:text-2xl">
            Roam <span className="text-orange-400">&</span> Relish
            <span className="ml-1">✨</span>
          </span>
        </button>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/feed" className={linkClass}>
            Feed
          </NavLink>

          <NavLink to="/create" className={linkClass}>
            Create
          </NavLink>

          <NavLink to="/myposts" className={linkClass}>
            My Posts
          </NavLink>

          {/* {profileUsername && (
            <NavLink
              to={`/profile/${encodeURIComponent(profileUsername)}`}
              className={linkClass}
            >
              <span className="flex items-center gap-1">
                <HiOutlineUserCircle size={19} />
                My Profile
              </span>
            </NavLink>
          )} */}

          {user?.role === "admin" && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 hover:shadow-md"
          >
            <HiOutlineLogout size={17} />
            Logout
          </button>
        </div>

        {/* Mobile/tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 text-2xl transition hover:bg-gray-700 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {/* Mobile/tablet dropdown */}
      {menuOpen && (
        <div className="absolute left-0 right-0 top-full border-t border-gray-700 bg-gray-800 px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <NavLink to="/" end onClick={closeMenu} className={mobileLinkClass(linkClass)}>
              Home
            </NavLink>

            <NavLink to="/feed" onClick={closeMenu} className={mobileLinkClass(linkClass)}>
              Feed
            </NavLink>

            <NavLink to="/create" onClick={closeMenu} className={mobileLinkClass(linkClass)}>
              Create
            </NavLink>

            <NavLink to="/myposts" onClick={closeMenu} className={mobileLinkClass(linkClass)}>
              My Posts
            </NavLink>

            {profileUsername && (
              <NavLink
                to={`/profile/${encodeURIComponent(profileUsername)}`}
                onClick={closeMenu}
                className={mobileLinkClass(linkClass)}
              >
                My Profile
              </NavLink>
            )}

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                onClick={closeMenu}
                className={mobileLinkClass(linkClass)}
              >
                Admin
              </NavLink>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 font-semibold text-white transition hover:bg-red-600"
            >
              <HiOutlineLogout size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const mobileLinkClass = (linkClass) => (props) =>
  `${linkClass(props)} block rounded-lg px-4 py-3 hover:bg-gray-700`;

export default Navbar;
