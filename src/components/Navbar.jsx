
const Navbar = () => {
    return (
      <div className="navbar bg-base-200 shadow-lg px-4 sticky top-0 z-50">
  
        {/* Logo */}
        <div className="flex-1">
          <a className="btn btn-ghost text-2xl font-bold text-primary">
            DevTinder <span className="text-secondary">♥</span>
          </a>
        </div>
  
        {/* Navigation Links */}
        <div className="hidden md:flex flex-none">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li><a href="/" className="font-medium">Home</a></li>
            <li><a href="/connections" className="font-medium">Connections</a></li>
            <li><a href="/requests" className="font-medium">Requests</a></li>
          </ul>
        </div>
  
        {/* Profile Dropdown */}
        <div className="flex-none">
          <div className="dropdown dropdown-end mx-3">
  
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img
                  alt="User profile"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
  
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200 rounded-box z-50 mt-4 w-52 p-3 shadow-xl"
            >
              <li><a href="/profile">My Profile</a></li>
              <li><a href="/connections">My Connections</a></li>
              <li><a href="/requests">Requests</a></li>
              <div className="divider my-1"></div>
              <li>
                <a className="text-error">Logout</a>
              </li>
            </ul>
  
          </div>
        </div>
  
      </div>
    );
  };
  
  export default Navbar;
  