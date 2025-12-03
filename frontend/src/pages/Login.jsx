// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   // ✅ handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ✅ handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", form);

//       if (res.data && res.data.user) {
//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("memberId", res.data.user._id);
//         localStorage.setItem("role", res.data.user.role );
//         localStorage.setItem("name", res.data.user.name );
//         localStorage.setItem("email", res.data.user.email );

//         console.log("User role stored:", res.data.user.role);
//         console.log("Member ID stored:", res.data.user._id);
//         console.log("Email stored:", res.data.user.email);

//         navigate("/dashboard");
//       } else {
//         setError("Invalid response from server");
//       }
//     } catch (err) {
//       setError(err.response?.data?.msg || "Login failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 shadow-lg rounded-2xl w-96"
//       >
//         <h2 className="text-2xl font-semibold mb-4 text-center text-blue-600">
//           GroupMind Login
//         </h2>

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           onChange={handleChange}
//           required
//         />

//         {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           Login
//         </button>

//         <p className="text-center text-sm mt-3">
//           Don’t have an account?{" "}
//           <span
//             onClick={() => navigate("/signup")}
//             className="text-blue-600 hover:underline cursor-pointer"
//           >
//             Sign Up
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";


// const InputIcon = ({ children }) => (
//   <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//     {children}
//   </div>
// );

// const Login = () => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", form);

//       if (res.data && res.data.user) {
//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("memberId", res.data.user._id);
//         localStorage.setItem("role", res.data.user.role);
//         localStorage.setItem("name", res.data.user.name);
//         localStorage.setItem("email", res.data.user.email);

//         console.log("User role stored:", res.data.user.role);
//         console.log("Member ID stored:", res.data.user._id);
//         console.log("Email stored:", res.data.user.email);
//         console.log("Name stored:", res.data.user.name);

//         navigate("/");
//       } else {
//         setError("Invalid response from server");
//       }
//     } catch (err) {
//       setError(err.response?.data?.msg || "Login failed");
//     }
//   };

//   const inputClass = "w-full pl-10 pr-4 py-3 bg-gray-100 text-[#2F4F4F] font-medium border-2 border-gray-200 rounded-lg focus:border-[#008080] focus:bg-white focus:outline-none focus:ring-0 transition-colors";

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#F9F9F9] p-6">
//       <div className="bg-white p-8 sm:p-10 shadow-xl rounded-2xl w-full max-w-md">
        
       
//         <h2 className="text-3xl font-bold mb-2 text-center text-[#008080]">
//           Welcome Back
//         </h2>
//         <p className="text-center text-gray-600 mb-8">Login to your GroupMind account</p>

//         <form onSubmit={handleSubmit} className="space-y-6">
          
//           {/* Email Input */}
//           <div className="relative">
//             <InputIcon>
//               <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
//             </InputIcon>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               className={inputClass}
//               onChange={handleChange}
//               required
//             />
//           </div>

          
//           <div className="relative">
//             <InputIcon>
//               <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
//             </InputIcon>
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               className={inputClass}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {error && (
//             <p className="text-red-600 text-sm font-medium text-center">{error}</p>
//           )}

         
//           <button
//             type="submit"
//             className="w-full bg-[#FF7F50] text-white py-3 px-6 rounded-lg font-semibold text-lg shadow-md hover:bg-opacity-90 transition-all transform hover:scale-[1.01]"
//           >
//             Login
//           </button>

       
//           <div className="text-center pt-4">
//             <p className="text-sm text-gray-600 mb-3">Don't have an account?</p>
//             <button
//               type="button" 
//               onClick={() => navigate("/signup")}
//               className="w-full py-3 px-6 rounded-lg font-semibold border-2 border-[#008080] text-[#008080]
//                          hover:bg-[#008080] hover:text-white transition-all duration-300"
//             >
//               Sign Up
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const InputIcon = ({ children }) => (
  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
    {children}
  </div>
);

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // ✅ Loading state added
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // ✅ Start loading
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      if (res.data && res.data.user) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("memberId", res.data.user._id);
        localStorage.setItem("role", res.data.user.role);
        localStorage.setItem("name", res.data.user.name);
        localStorage.setItem("email", res.data.user.email);

        console.log("User role stored:", res.data.user.role);
        console.log("Member ID stored:", res.data.user._id);
        console.log("Email stored:", res.data.user.email);
        console.log("Name stored:", res.data.user.name);

        navigate("/");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    } finally {
      setLoading(false); // ✅ Stop loading
    }
  };

  const inputClass =
    "w-full pl-10 pr-4 py-3 bg-gray-100 text-[#2F4F4F] font-medium border-2 border-gray-200 rounded-lg focus:border-[#008080] focus:bg-white focus:outline-none focus:ring-0 transition-colors";

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#F9F9F9] p-6">
      <div className="bg-white p-8 sm:p-10 shadow-xl rounded-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-2 text-center text-[#008080]">
          Welcome Back
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Login to your GroupMind account
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="relative">
            <InputIcon>
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                />
              </svg>
            </InputIcon>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className={inputClass}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <InputIcon>
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </InputIcon>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className={inputClass}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm font-medium text-center">
              {error}
            </p>
          )}

          {/* ✅ Loading-enhanced Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center items-center bg-[#FF7F50] text-white py-3 px-6 rounded-lg font-semibold text-lg shadow-md hover:bg-opacity-90 transition-all transform hover:scale-[1.01] ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>

          <div className="text-center pt-4">
            <p className="text-sm text-gray-600 mb-3">Don't have an account?</p>
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="w-full py-3 px-6 rounded-lg font-semibold border-2 border-[#008080] text-[#008080]
                         hover:bg-[#008080] hover:text-white transition-all duration-300"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
