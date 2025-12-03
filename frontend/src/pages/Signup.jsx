// import React from "react";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { signupUser } from "../api/authApi";

// const Signup = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     teamId: "",
//     skills: "",
//     experience: "",
//   });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const dataToSend = { 
//         ...form, 
//         skills: form.skills ? form.skills.split(",").map((s) => s.trim()) : [] 
//       };
//       const res = await signupUser(dataToSend);
//       localStorage.setItem("memberId", res.data._id);
//       localStorage.setItem("role", res.data.role);
//       navigate("/");
//     } catch (err) {
//       setError(err.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <form onSubmit={handleSubmit} className="bg-white p-8 shadow-lg rounded-2xl w-96">
//         <h2 className="text-2xl font-semibold mb-4 text-center text-blue-600">Create Account</h2>

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           className="w-full mb-3 p-2 border rounded-lg"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           className="w-full mb-3 p-2 border rounded-lg"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="w-full mb-3 p-2 border rounded-lg"
//           onChange={handleChange}
//           required
//         />

        

     

//         <input
//           type="text"
//           name="skills"
//           placeholder="Skills (comma separated)"
//           className="w-full mb-3 p-2 border rounded-lg"
//           onChange={handleChange}
//         />

//         <input
//           type="number"
//           name="experience"
//           placeholder="Experience (in years)"
//           className="w-full mb-3 p-2 border rounded-lg"
//           onChange={handleChange}
//         />

//         {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           Sign Up
//         </button>

//         <p className="text-center text-sm mt-3">
//           Already have an account?{" "}
//           <span
//             onClick={() => navigate("/login")}
//             className="text-blue-600 hover:underline cursor-pointer"
//           >
//             Login
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Signup;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { signupUser } from "../api/authApi";

// const InputIcon = ({ children }) => (
//   <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//     {children}
//   </div>
// );

// const Signup = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     teamId: "",
//     skills: "",
//     experience: "",
//   });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const dataToSend = {
//         ...form,
//         skills: form.skills ? form.skills.split(",").map((s) => s.trim()) : [],
//       };
//       const res = await signupUser(dataToSend);
//       localStorage.setItem("memberId", res.data._id);
//       localStorage.setItem("role", res.data.role);
//       navigate("/");
//     } catch (err) {
//       setError(err.response?.data?.message || "Signup failed");
//     }
//   };

//   const inputClass =
//     "w-full pl-10 pr-4 py-3 bg-gray-100 text-[#2F4F4F] font-medium border-2 border-gray-200 rounded-lg focus:border-[#008080] focus:bg-white focus:outline-none focus:ring-0 transition-colors";

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#F9F9F9] p-6">
//       <div className="bg-white p-8 sm:p-10 shadow-xl rounded-2xl w-full max-w-md">
//         <h2 className="text-3xl font-bold mb-2 text-center text-[#008080]">
//           Create Account
//         </h2>
//         <p className="text-center text-gray-600 mb-8">
//           Join GroupMind and get started
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Full Name */}
//           <div className="relative">
//             <InputIcon>
//               <svg
//                 className="w-5 h-5 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.779.607 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
//                 />
//               </svg>
//             </InputIcon>
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               className={inputClass}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Email */}
//           <div className="relative">
//             <InputIcon>
//               <svg
//                 className="w-5 h-5 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9"
//                 />
//               </svg>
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

//           {/* Password */}
//           <div className="relative">
//             <InputIcon>
//               <svg
//                 className="w-5 h-5 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
//                 />
//               </svg>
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

//           {/* Skills */}
//           <div className="relative">
//             <InputIcon>
//               <svg
//                 className="w-5 h-5 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 12h6m2 8H7a2 2 0 01-2-2V6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v8a2 2 0 01-2 2z"
//                 />
//               </svg>
//             </InputIcon>
//             <input
//               type="text"
//               name="skills"
//               placeholder="Skills (comma separated)"
//               className={inputClass}
//               onChange={handleChange}
//             />
//           </div>

//           {/* Experience */}
//           <div className="relative">
//             <InputIcon>
//               <svg
//                 className="w-5 h-5 text-gray-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                 />
//               </svg>
//             </InputIcon>
//             <input
//               type="number"
//               name="experience"
//               placeholder="Experience (in years)"
//               className={inputClass}
//               onChange={handleChange}
//             />
//           </div>

//           {/* Error Message */}
//           {error && (
//             <p className="text-red-600 text-sm font-medium text-center">
//               {error}
//             </p>
//           )}

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="w-full bg-[#FF7F50] text-white py-3 px-6 rounded-lg font-semibold text-lg shadow-md hover:bg-opacity-90 transition-all transform hover:scale-[1.01]"
//           >
//             Sign Up
//           </button>

//           {/* Login Redirect */}
//           <div className="text-center pt-4">
//             <p className="text-sm text-gray-600 mb-3">
//               Already have an account?
//             </p>
//             <button
//               type="button"
//               onClick={() => navigate("/login")}
//               className="w-full py-3 px-6 rounded-lg font-semibold border-2 border-[#008080] text-[#008080] hover:bg-[#008080] hover:text-white transition-all duration-300"
//             >
//               Login
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Signup;









import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const InputIcon = ({ children }) => (
  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
    {children}
  </div>
);

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    skills: "",
    experience: "",
  });
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/auth/send-otp", {
        email: form.email,
        name: form.name,
      });
      setOtpSent(true);
      setError("");
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndSignup = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const dataToSend = {
        ...form,
        otp,
        skills: form.skills ? form.skills.split(",").map((s) => s.trim()) : [],
      };
      const res = await axios.post("http://localhost:5000/api/auth/register", dataToSend);
      localStorage.setItem("memberId", res.data.user._id);
      localStorage.setItem("role", res.data.user.role);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-10 pr-4 py-3 bg-gray-100 text-[#2F4F4F] font-medium border-2 border-gray-200 rounded-lg focus:border-[#008080] focus:bg-white focus:outline-none transition-colors";

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#F9F9F9] p-6">
      <div className="bg-white p-8 sm:p-10 shadow-xl rounded-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-2 text-center text-[#008080]">
          Create Account
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Join GroupMind and get started
        </p>

        <form
          onSubmit={otpSent ? handleVerifyAndSignup : handleSendOtp}
          className="space-y-6"
        >
          {/* Name */}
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
                  d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.779.607 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </InputIcon>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className={inputClass}
              onChange={handleChange}
              required
              disabled={otpSent}
            />
          </div>

          {/* Email */}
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
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9"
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
              disabled={otpSent}
            />
          </div>

          {/* Password */}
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
              disabled={otpSent}
            />
          </div>

          {/* Skills */}
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            className={inputClass}
            onChange={handleChange}
            disabled={otpSent}
          />

          {/* Experience */}
          <input
            type="number"
            name="experience"
            placeholder="Experience (in years)"
            className={inputClass}
            onChange={handleChange}
            disabled={otpSent}
          />

          {/* OTP Field (after email sent) */}
          {otpSent && (
            <input
              type="text"
              placeholder="Enter OTP"
              className={inputClass}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
          )}

          {/* Error Message */}
          {error && (
            <p className="text-red-600 text-sm font-medium text-center">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FF7F50] text-white py-3 px-6 rounded-lg font-semibold text-lg shadow-md hover:bg-opacity-90 transition-all"
          >
            {loading
              ? "Processing..."
              : otpSent
              ? "Verify & Sign Up"
              : "Send OTP"}
          </button>

          {/* Login Redirect */}
          <div className="text-center pt-4">
            <p className="text-sm text-gray-600 mb-3">
              Already have an account?
            </p>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full py-3 px-6 rounded-lg font-semibold border-2 border-[#008080] text-[#008080] hover:bg-[#008080] hover:text-white transition-all"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;

