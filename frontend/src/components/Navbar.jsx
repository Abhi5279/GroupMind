// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaUserCircle } from "react-icons/fa";

// // Custom hook to detect clicks outside an element
// const useClickAway = (ref, callback) => {
//   useEffect(() => {
//     const handleClick = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) {
//         callback();
//       }
//     };

//     document.addEventListener("mousedown", handleClick);
//     return () => {
//       document.removeEventListener("mousedown", handleClick);
//     };
//   }, [ref, callback]);
// };

// const Navbar = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [isLeader, setIsLeader] = useState(false);

//   // State for controlling the profile dropdown
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   // Ref for the dropdown to detect outside clicks
//   const dropdownRef = useRef(null);

//   // Use the custom hook to close the dropdown when clicking outside
//   useClickAway(dropdownRef, () => setIsDropdownOpen(false));

//   useEffect(() => {
//     const storedUser = localStorage.getItem("memberId");
//     const storedName = localStorage.getItem("name");
//     const storedRole = localStorage.getItem("role");

//     if (storedUser) {
//       setUser({ id: storedUser, name: storedName || "User" });
//       if (storedRole && storedRole.toLowerCase() === "leader") {
//         setIsLeader(true);
//       }
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.clear();
//     setUser(null);
//     setIsLeader(false);
//     setIsDropdownOpen(false); // Close dropdown on logout
//     navigate("/login");
//   };

//   const handleDropdownToggle = () => {
//     setIsDropdownOpen(!isDropdownOpen);
//   };

//   const handleLinkClick = () => {
//     setIsDropdownOpen(false); // Close dropdown when a link is clicked
//   };

//   return (
//     // Added font-sans for a cleaner font. See note above on how to import "Inter" font.
//     <nav className="flex justify-between items-center px-6 py-4 bg-indigo-600 text-white shadow-lg font-sans">

//       {/* Logo / Home */}
//       <Link to="/" className="text-2xl font-bold tracking-tight">
//         GroupMind
//       </Link>

//       {/* Main navigation and auth group */}
//       <div className="flex items-center gap-5">
//         {user ? (
//           <>
//             {/* Logged-in navigation links */}
//             <Link
//               to="/dashboard"
//               className="text-sm font-medium text-indigo-100 hover:text-white transition-colors"
//             >
//               Dashboard
//             </Link>
//             <Link
//               to="/tasks"
//               className="text-sm font-medium text-indigo-100 hover:text-white transition-colors"
//             >
//               Tasks
//             </Link>

//             {/* Create Task (leader only) */}
//             {isLeader && (
//               <Link
//                 to="/create-task"
//                 className="bg-white text-indigo-700 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-indigo-50 transition-all shadow-sm"
//               >
//                 Create Task
//               </Link>
//             )}

//             {/* Vertical Divider */}
//             <div className="w-px h-6 bg-indigo-400 opacity-50"></div>

//             {/* Profile Dropdown */}
//             <div className="relative" ref={dropdownRef}>

//               {/* Icon Button: Toggles the dropdown */}
//               <button
//                 onClick={handleDropdownToggle}
//                 className="flex items-center text-white rounded-full focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
//               >
//                 <FaUserCircle className="text-3xl hover:text-indigo-100" />
//               </button>

//               {/* Dropdown Menu: Shows when isDropdownOpen is true */}
//               {isDropdownOpen && (
//                 <div 
//                   className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg overflow-hidden z-50 text-black"
//                 >
//                   <div className="px-4 py-3 border-b border-gray-200">
//                     <span className="block text-xs text-gray-500">
//                       Signed in as
//                     </span>
//                     <span className="block text-sm font-medium text-gray-900 truncate">
//                       {user.name}
//                     </span>
//                   </div>

//                   {/* You can add more links here, like "Profile" or "Settings" */}
//                   {/* <Link 
//                     to="/profile" 
//                     onClick={handleLinkClick}
//                     className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                   >
//                     My Profile
//                   </Link>
//                   */}

//                   <button
//                     onClick={handleLogout}
//                     className="block w-full text-left px-4 py-2 text-sm text-red-600 font-medium hover:bg-gray-100"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           </>
//         ) : (
//           <>
//             {/* Logged-out links */}
//             <Link
//               to="/login"
//               className="text-sm font-medium text-indigo-100 hover:text-white transition-colors px-3 py-2"
//             >
//               Login
//             </Link>
//             <Link
//               to="/signup"
//               className="bg-white text-indigo-700 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-indigo-50 transition-all shadow-sm"
//             >
//               Signup
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/logo.png";

// Custom hook to detect clicks outside an element
const useClickAway = (ref, callback) => {
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [ref, callback]);
};

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLeader, setIsLeader] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useClickAway(dropdownRef, () => setIsDropdownOpen(false));


  useEffect(() => {
    const storedUser = localStorage.getItem("memberId");
    const storedName = localStorage.getItem("name");
    const storedRole = localStorage.getItem("role");
    console.log(storedName);

    if (storedUser) {
      setUser({ id: storedUser, name: storedName || "User" });
      if (storedRole && storedRole.toLowerCase() === "leader") {
        setIsLeader(true);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setIsLeader(false);
    setIsDropdownOpen(false);
    navigate("/login");
  };

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    // Applied new palette:
    // - Navbar background is Modern Teal (#008080)
    // - Text on navbar is Soft Off-White (#F9F9F9) or white
    // - Using 'font-sans' (you can import a custom font like 'Inter' for even better results)
    <nav className="flex justify-between items-center px-6 py-4 bg-[#008080] text-white shadow-lg font-sans">

      {/* Logo / Home: Kept bold, text white for max contrast */}
      {/* <Link to="/" className="text-2xl font-bold tracking-tight text-white">
        GroupMind
      </Link> */}

      <Link to="/" className="flex items-center gap-2">
        <img
          src={logo}
          alt="GroupMind Logo"
          className="w-10 h-10 object-contain"
        />
        <span className="text-2xl font-bold tracking-tight text-white">
          GroupMind
        </span>
      </Link>

      {/* Main navigation and auth group */}
      <div className="flex items-center gap-5">
        {user ? (
          <>
            {/* Logged-in links: Made font-semibold (bolder) and use Off-White color */}
            <Link
              to="/dashboard"
              className="text-sm font-semibold text-[#F9F9F9] hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/tasks"
              className="text-sm font-semibold text-[#F9F9F9] hover:text-white transition-colors"
            >
              Tasks
            </Link>

            <Link
              to="/about-us"
              className="text-sm font-semibold text-[#F9F9F9] hover:text-white transition-colors"
            >
              About Us
            </Link>

            {/* Create Task (leader only): Uses Warm Coral (#FF7F50) accent */}
            {isLeader && (
              <Link
                to="/create-task"
                className="bg-[#FF7F50] text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-all shadow-sm"
              >
                Create Task
              </Link>
            )}

            {/* Vertical Divider: Uses white with opacity */}
            <div className="w-px h-6 bg-white opacity-30"></div>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={handleDropdownToggle}
                className="flex items-center text-white rounded-full focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#008080]"
              >
                <FaUserCircle className="text-3xl hover:text-[#F9F9F9]" />
              </button>

              {isDropdownOpen && (
                // Dropdown panel
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg overflow-hidden z-50 text-black"
                >
                  <div className="px-4 py-3 border-b border-gray-200">
                    <span className="block text-xs text-gray-500">
                      Signed in as
                    </span>
                    {/* User name uses Dark Slate Gray (#2F4F4F) */}
                    <span className="block text-sm font-medium text-[#2F4F4F] truncate">
                      {user.name}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 font-semibold hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Logged-out links */}
            <Link
              to="/login"
              className="text-sm font-semibold text-[#F9F9F9] hover:text-white transition-colors px-3 py-2"
            >
              Login
            </Link>
            {/* Signup: Uses Warm Coral (#FF7F50) accent */}
            <Link
              to="/signup"
              className="bg-[#FF7F50] text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-all shadow-sm"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;