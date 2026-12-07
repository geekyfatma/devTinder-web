
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import { toggleTheme } from "../utils/themeSlice";
import axiosClient from "../utils/axiosClient";
import { removeUser } from "../utils/userSlice";
import Profile from "../pages/Profile";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const theme = useSelector((store) => store.theme.mode);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await axiosClient.post("/logout", {});

      dispatch(removeUser());
      return  navigate("/login");

    } catch(err) {
      console.log("Logout Error:", err.response?.data?.message || err.message);
  } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="navbar bg-base-200 shadow-lg px-4 sticky top-0 z-50">

      {/* Logo */}
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-2xl font-bold text-primary">
          DevTinder <span className="text-secondary">♥</span>
        </Link>
      </div>

      {/* If User is Logged In */}
      {user && (
        <>
          {/* Navigation Links */}
          <div className="hidden md:flex flex-none">
            <ul className="menu menu-horizontal px-1 gap-2">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/connections">Connections</Link></li>
              <li><Link to="/requests">Requests</Link></li>
            </ul>
          </div>

          {/* User Profile Dropdown */}
          {/* Dark / Light Mode Toggle */}
          <div className="flex-none mx-2">
            <button
              onClick={() => dispatch(toggleTheme())}
              className="btn btn-ghost btn-circle text-xl"
              title="Toggle Theme"
            >
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </button>
          </div>
          <div className="flex-none">
            <div className="dropdown dropdown-end mx-3">

              <div className="flex items-center gap-2">
                <p>
                  Welcome, {user.firstName}
                </p>

                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img
                      alt="User photo"
                      src={user.photoUrl}
                    />
                  </div>
                </div>
              </div>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-200 rounded-box z-50 mt-4 w-52 p-3 shadow-xl"
              >
                <li><Link to="/profile">My Profile</Link></li>
                <li><Link to="/connections">My Connections</Link></li>
                <li><Link to="/requests">Requests</Link></li>

                <div className="divider my-1"></div>

                <li>
                  <button
                    className="text-error"
                    onClick={handleLogout}
                    disabled={isLoading}
                  >
                    {isLoading ? "Logging out..." : "Logout"}
                  </button>
                </li>
              </ul>

            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default Navbar;
