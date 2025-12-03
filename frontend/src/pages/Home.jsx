import React from "react";
import { useNavigate } from "react-router-dom";
import ChatBox from "../components/Chatbox";

const Home = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("memberId");

  const handleGetStarted = () => {
    if (isLoggedIn) {
      // Navigates to the dashboard, a more common landing page
      navigate("/dashboard"); 
    } else {
      navigate("/login");
    }
  };

  return (
    // Main container: Uses Soft Off-White background
    <div className="flex flex-col min-h-screen bg-[#F9F9F9] font-sans">
      
      {/* =====================================================
      Hero Section: Professional, bold, and color-matched
      =====================================================
      */}
      <section className="flex flex-col justify-center items-center text-center grow px-6 py-24 sm:py-32">
        
        {/* Main Heading: Uses Dark Slate Gray for text and Modern Teal for the brand */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-[#2F4F4F] tracking-tight">
          Welcome to <span className="text-[#008080]">GroupMind</span>
        </h1>

        
        <p className="mt-6 text-xl md:text-2xl font-medium text-[#2F4F4F] max-w-3xl">
          The professional way to manage, track, and
          <span className="font-semibold text-[#008080]"> assign projects</span>
          {" "}across your entire team.
        </p>

       
        <button
          onClick={handleGetStarted}
          className="mt-10 bg-[#FF7F50] text-white font-bold px-10 py-4 rounded-lg text-lg shadow-md hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          {isLoggedIn ? "View Your Dashboard" : "Get Started"}
        </button>
      </section>

      {/* <ChatBox /> */}

      
      <footer className="bg-[#008080] text-white text-center py-5">
        <p className="text-sm">
          © {new Date().getFullYear()} <span className="font-semibold">GroupMind</span>. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;