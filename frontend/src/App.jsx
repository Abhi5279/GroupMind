import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TaskCreator from "./pages/TaskCreator";
import TaskList from "./pages/TaskList";
import ChatBox from "./components/Chatbox.jsx";
import AboutUs from "./pages/AboutUs.jsx";


const App = () => {
  return (
    <Router>
      <>
        <Navbar />
        <ChatBox/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-task" element={<TaskCreator />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/about-us" element={<AboutUs />} />

        </Routes>

      </>
    </Router>
  );
};

export default App;
