// // import React from "react";
// // import {
// //   LineChart,
// //   Line,
// //   PieChart,
// //   Pie,
// //   Cell,
// //   Tooltip,
// //   Legend,
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   AreaChart,
// //   Area,
// //   ResponsiveContainer,
// // } from "recharts";

// // // --- Color Palette ---
// // const PALETTE = {
// //   background: "#F9F9F9", // Soft Off-White
// //   text: "#2F4F4F",       // Dark Teal-Gray
// //   primary: "#008080",    // Modern Teal
// //   accent: "#FF7F50",     // Warm Coral
// //   neutral: "#A9A9A9",    // Dark Gray for pending/neutral items
// //   gridStroke: "#E0E0E0",  // Lighter gray for grid lines
// // };

// // // --- "Heavier" Fake Data ---

// // // 1. Group Progress (Multi-Line)
// // const groupProgressData = [
// //   { week: "Week 1", yourGroup: 15, platformAverage: 10 },
// //   { week: "Week 2", yourGroup: 35, platformAverage: 25 },
// //   { week: "Week 3", yourGroup: 50, platformAverage: 45 },
// //   { week: "Week 4", yourGroup: 75, platformAverage: 60 },
// //   { week: "Week 5", yourGroup: 90, platformAverage: 85 },
// // ];

// // // 2. Task Distribution (Pie Chart)
// // const taskDistributionData = [
// //   { name: "Completed", value: 120 },
// //   { name: "In Progress", value: 45 },
// //   { name: "Pending", value: 20 },
// // ];
// // const PIE_COLORS = [PALETTE.primary, PALETTE.accent, PALETTE.neutral]; // Using palette colors

// // // 3. Member Contribution (Stacked Bar)
// // const memberContributionData = [
// //   { name: "Abhishek", completed: 12, inProgress: 3 },
// //   { name: "Jay", completed: 15, inProgress: 3 },
// //   { name: "Badri", completed: 8, inProgress: 2 },
// //   { name: "Kiran", completed: 5, inProgress: 2 },
// // ];

// // // 4. Task-Type Workload (Stacked Area)
// // const taskTypeData = [
// //   { week: "Week 1", frontend: 10, backend: 5, design: 3 },
// //   { week: "Week 2", frontend: 12, backend: 8, design: 4 },
// //   { week: "Week 3", frontend: 8, backend: 15, design: 5 },
// //   { week: "Week 4", frontend: 14, backend: 10, design: 6 },
// //   { week: "Week 5", frontend: 10, backend: 18, design: 8 },
// // ];

// // // --- Helper for Pie Chart Labels ---
// // const RADIAN = Math.PI / 180;
// // const renderCustomizedLabel = ({
// //   cx,
// //   cy,
// //   midAngle,
// //   innerRadius,
// //   outerRadius,
// //   percent,
// // }) => {
// //   const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
// //   const x = cx + radius * Math.cos(-midAngle * RADIAN);
// //   const y = cy + radius * Math.sin(-midAngle * RADIAN);

// //   return (
// //     <text
// //       x={x}
// //       y={y}
// //       fill="white"
// //       textAnchor={x > cx ? "start" : "end"}
// //       dominantBaseline="central"
// //       className="font-bold"
// //     >
// //       {`${(percent * 100).toFixed(0)}%`}
// //     </text>
// //   );
// // };

// // // --- The Dashboard Component ---
// // const Dashboard = () => {
// //   return (
// //     <div
// //       className="p-8 min-h-screen"
// //       style={{ backgroundColor: PALETTE.background }}
// //     >
// //       <h1
// //         className="text-3xl font-bold mb-8 text-center"
// //         style={{ color: PALETTE.text }}
// //       >
// //         Group Performance Dashboard
// //       </h1>

// //       {/* --- Row 1 --- */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
// //         {/* Group Progress vs. Average */}
// //         <div className="bg-white p-6 rounded-2xl shadow-lg">
// //           <h2
// //             className="text-xl font-bold mb-4"
// //             style={{ color: PALETTE.text }}
// //           >
// //             📈 Group Progress vs. Platform Average
// //           </h2>
// //           <ResponsiveContainer width="100%" height={300}>
// //             <LineChart data={groupProgressData}>
// //               <CartesianGrid strokeDasharray="3 3" stroke={PALETTE.gridStroke} /> {/* Changed grid color */}
// //               <XAxis dataKey="week" stroke={PALETTE.text} />
// //               <YAxis stroke={PALETTE.text} />
// //               <Tooltip />
// //               <Legend />
// //               <Line
// //                 type="monotone"
// //                 dataKey="yourGroup"
// //                 stroke={PALETTE.primary}
// //                 strokeWidth={3}
// //                 name="Your Group"
// //               />
// //               <Line
// //                 type="monotone"
// //                 dataKey="platformAverage"
// //                 stroke={PALETTE.accent}
// //                 strokeWidth={3}
// //                 strokeDasharray="5 5"
// //                 name="Platform Average"
// //               />
// //             </LineChart>
// //           </ResponsiveContainer>
// //         </div>

// //         {/* Task Status Distribution */}
// //         <div className="bg-white p-6 rounded-2xl shadow-lg">
// //           <h2
// //             className="text-xl font-bold mb-4"
// //             style={{ color: PALETTE.text }}
// //           >
// //             🧩 Task Status Distribution
// //           </h2>
// //           <ResponsiveContainer width="100%" height={300}>
// //             <PieChart>
// //               <Pie
// //                 data={taskDistributionData}
// //                 cx="50%"
// //                 cy="50%"
// //                 labelLine={false}
// //                 label={renderCustomizedLabel}
// //                 outerRadius={110}
// //                 dataKey="value"
// //                 nameKey="name"
// //               >
// //                 {taskDistributionData.map((entry, index) => (
// //                   <Cell
// //                     key={`cell-${index}`}
// //                     fill={PIE_COLORS[index % PIE_COLORS.length]}
// //                   />
// //                 ))}
// //               </Pie>
// //               <Tooltip />
// //               <Legend />
// //             </PieChart>
// //           </ResponsiveContainer>
// //         </div>
// //       </div>

// //       {/* --- Row 2 --- */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
// //         {/* Member Contribution */}
// //         <div className="bg-white p-6 rounded-2xl shadow-lg">
// //           <h2
// //             className="text-xl font-bold mb-4"
// //             style={{ color: PALETTE.text }}
// //           >
// //             👥 Member Contribution (Completed vs. In-Progress)
// //           </h2>
// //           <ResponsiveContainer width="100%" height={300}>
// //             <BarChart data={memberContributionData}>
// //               <CartesianGrid strokeDasharray="3 3" stroke={PALETTE.gridStroke} /> {/* Changed grid color */}
// //               <XAxis dataKey="name" stroke={PALETTE.text} />
// //               <YAxis stroke={PALETTE.text} />
// //               <Tooltip />
// //               <Legend />
// //               <Bar
// //                 dataKey="completed"
// //                 stackId="a"
// //                 fill={PALETTE.primary}
// //                 name="Completed"
// //               />
// //               <Bar
// //                 dataKey="inProgress"
// //                 stackId="a"
// //                 fill={PALETTE.accent}
// //                 name="In Progress"
// //               />
// //             </BarChart>
// //           </ResponsiveContainer>
// //         </div>

// //         {/* Task-Type Workload */}
// //         <div className="bg-white p-6 rounded-2xl shadow-lg">
// //           <h2
// //             className="text-xl font-bold mb-4"
// //             style={{ color: PALETTE.text }}
// //           >
// //             📊 Task-Type Workload Over Time
// //           </h2>
// //           <ResponsiveContainer width="100%" height={300}>
// //             <AreaChart data={taskTypeData}>
// //               <defs>
// //                 <linearGradient id="colorFrontend" x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="5%" stopColor={PALETTE.primary} stopOpacity={0.8} />
// //                   <stop offset="95%" stopColor={PALETTE.primary} stopOpacity={0} />
// //                 </linearGradient>
// //                 <linearGradient id="colorBackend" x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="5%" stopColor={PALETTE.accent} stopOpacity={0.8} />
// //                   <stop offset="95%" stopColor={PALETTE.accent} stopOpacity={0} />
// //                 </linearGradient>
// //                 <linearGradient id="colorDesign" x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="5%" stopColor={PALETTE.text} stopOpacity={0.8} /> {/* Using PALETTE.text */}
// //                   <stop offset="95%" stopColor={PALETTE.text} stopOpacity={0} /> {/* Using PALETTE.text */}
// //                 </linearGradient>
// //               </defs>
// //               <CartesianGrid strokeDasharray="3 3" stroke={PALETTE.gridStroke} /> {/* Changed grid color */}
// //               <XAxis dataKey="week" stroke={PALETTE.text} />
// //               <YAxis stroke={PALETTE.text} />
// //               <Tooltip />
// //               <Legend />
// //               <Area
// //                 type="monotone"
// //                 dataKey="frontend"
// //                 stackId="1"
// //                 stroke={PALETTE.primary}
// //                 fill="url(#colorFrontend)"
// //                 name="Frontend"
// //               />
// //               <Area
// //                 type="monotone"
// //                 dataKey="backend"
// //                 stackId="1"
// //                 stroke={PALETTE.accent}
// //                 fill="url(#colorBackend)"
// //                 name="Backend"
// //               />
// //               <Area
// //                 type="monotone"
// //                 dataKey="design"
// //                 stackId="1"
// //                 stroke={PALETTE.text}
// //                 fill="url(#colorDesign)"
// //                 name="Design"
// //               />
// //             </AreaChart>
// //           </ResponsiveContainer>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Dashboard;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   ResponsiveContainer,
//   LineChart,
//   Line,
// } from "recharts";
// import { motion } from "framer-motion";

// const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#0088FE", "#FF6384"];

// export default function Dashboard() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchAIData = async () => {
//       try {
//         const res = await axios.post("http://localhost:5000/api/tasks/analyze");
//         setData(res.data.data);
//         setLoading(false);
//       } catch (err) {
//         console.error("Error fetching AI analysis:", err);
//         setLoading(false);
//       }
//     };
//     fetchAIData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="h-screen flex items-center justify-center text-xl font-semibold">
//         Loading Dashboard...
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="h-screen flex items-center justify-center text-red-500 text-lg">
//         No data available
//       </div>
//     );
//   }

//   const { teamProgress, individualProgress, summaryInsights } = data;

//   // Pie chart data for team progress
//   const pieData = [
//     { name: "Completed", value: teamProgress.completed },
//     { name: "Pending", value: teamProgress.pending },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-950 text-white p-6">
//       <motion.h1
//         className="text-4xl font-bold mb-8 text-center text-cyan-400"
//         initial={{ y: -20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//       >
//         Project Progress Dashboard
//       </motion.h1>

//       {/* Team Progress Section */}
//       <motion.div
//         className="grid md:grid-cols-2 gap-8 mb-12"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.2 }}
//       >
//         {/* Pie Chart for Team */}
//         <div className="bg-gray-900 rounded-2xl shadow-xl p-6">
//           <h2 className="text-2xl font-semibold mb-4 text-cyan-300">
//             Team Progress Overview
//           </h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 nameKey="name"
//                 outerRadius={120}
//                 label
//               >
//                 {pieData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip
//                 contentStyle={{ backgroundColor: "#222", borderRadius: "8px" }}
//               />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//           <p className="text-center mt-4 text-gray-400">
//             Total Tasks: <span className="text-white">{teamProgress.totalTasks}</span> | 
//             Completion Rate: <span className="text-green-400">{teamProgress.completionRate}%</span>
//           </p>
//         </div>

//         {/* Line Chart for Team Trend */}
//         <div className="bg-gray-900 rounded-2xl shadow-xl p-6">
//           <h2 className="text-2xl font-semibold mb-4 text-cyan-300">
//             Completion Trend (Simulated)
//           </h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart
//               data={[
//                 { day: "Mon", rate: 10 },
//                 { day: "Tue", rate: 20 },
//                 { day: "Wed", rate: 30 },
//                 { day: "Thu", rate: 40 },
//                 { day: "Fri", rate: 60 },
//                 { day: "Sat", rate: 75 },
//               ]}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#444" />
//               <XAxis dataKey="day" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip contentStyle={{ backgroundColor: "#222", borderRadius: "8px" }} />
//               <Line type="monotone" dataKey="rate" stroke="#00C49F" strokeWidth={3} />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </motion.div>

//       {/* Individual Progress Section */}
//       <motion.div
//         className="bg-gray-900 rounded-2xl shadow-xl p-6 mb-12"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.4 }}
//       >
//         <h2 className="text-2xl font-semibold mb-6 text-cyan-300">
//           Individual Member Contributions
//         </h2>

//         <ResponsiveContainer width="100%" height={400}>
//           <BarChart data={individualProgress}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#444" />
//             <XAxis dataKey="member" stroke="#ccc" />
//             <YAxis stroke="#ccc" />
//             <Tooltip
//               contentStyle={{ backgroundColor: "#222", borderRadius: "8px" }}
//               formatter={(value, name) =>
//                 name === "completionRate"
//                   ? `${value}%`
//                   : value
//               }
//             />
//             <Legend />
//             <Bar dataKey="totalTasks" fill="#0088FE" name="Total Tasks" />
//             <Bar dataKey="completed" fill="#00C49F" name="Completed" />
//             <Bar dataKey="pending" fill="#FF8042" name="Pending" />
//           </BarChart>
//         </ResponsiveContainer>
//       </motion.div>

//       {/* Summary Section */}
//       <motion.div
//         className="bg-gray-900 rounded-2xl shadow-xl p-6"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.6 }}
//       >
//         <h2 className="text-2xl font-semibold mb-4 text-cyan-300">
//           AI Summary Insights
//         </h2>
//         <ul className="list-disc pl-6 space-y-2 text-gray-300">
//           {summaryInsights.map((insight, i) => (
//             <li key={i}>{insight}</li>
//           ))}
//         </ul>
//       </motion.div>
//     </div>
//   );
// }


import AllTasks from "../components/AllTasks";
import React, { useEffect, useState } from "react";
import axios from "axios";


import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { motion } from "framer-motion";

// --- Color Palette ---
const PALETTE = {
  background: "#F9F9F9", 
  text: "#2F4F4F",       
  primary: "#008080",    
  accent: "#FF7F50",     
  neutral: "#A9A9A9",    
  gridStroke: "#E0E0E0",  
};


const PIE_COLORS = [PALETTE.primary, PALETTE.accent]; 


const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="font-bold"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// --- Custom Tooltip ---
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold" style={{ color: PALETTE.text }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={`item-${index}`} style={{ color: entry.color }}>
            {`${entry.name}: ${entry.value}`}
            {entry.name === "completionRate" ? "%" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};


export default function Dashboard() {
  // --- NO LOGIC CHANGED ---
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAIData = async () => {
      try {
        const res = await axios.post("http://localhost:5000/api/tasks/analyze");
        setData(res.data.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching AI analysis:", err);
        setLoading(false);
      }
    };
    fetchAIData();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-xl font-semibold" style={{ color: PALETTE.text, backgroundColor: PALETTE.background }}>
        Loading Dashboard...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500 text-lg" style={{ backgroundColor: PALETTE.background }}>
        No data available
      </div>
    );
  }

  const { teamProgress, individualProgress, summaryInsights } = data;

  const pieData = [
    { name: "Completed", value: teamProgress.completed },
    { name: "Pending", value: teamProgress.pending },
  ];
  // --- END OF LOGIC ---

  return (
    // Main wrapper with new theme
    <div className="min-h-screen p-6" style={{ backgroundColor: PALETTE.background }}>
      <motion.h1
        className="text-4xl font-bold mb-8 text-center"
        style={{ color: PALETTE.primary }} // Use Primary color
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        Project Progress Dashboard
      </motion.h1>

      {/* Team Progress Section */}
      <motion.div
        className="grid md:grid-cols-2 gap-8 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Pie Chart for Team */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-semibold mb-4" style={{ color: PALETTE.text }}>
            Team Progress Overview
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%" // Center pie
                cy="50%" // Center pie
                outerRadius={120}
                innerRadius={80} // Donut chart effect
                labelLine={false}
                label={renderCustomizedLabel} // Use advanced label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-center mt-4 text-gray-600">
            Total Tasks: <span style={{ color: PALETTE.text, fontWeight: '600' }}>{teamProgress.totalTasks}</span> |
            Completion Rate: <span style={{ color: PALETTE.primary, fontWeight: '600' }}>{teamProgress.completionRate}%</span>
          </p>
        </div>

        {/* Line Chart for Team Trend */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-semibold mb-4" style={{ color: PALETTE.text }}>
            Completion Trend (Simulated)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={[
                { day: "Mon", rate: 10 },
                { day: "Tue", rate: 20 },
                { day: "Wed", rate: 30 },
                { day: "Thu", rate: 40 },
                { day: "Fri", rate: 60 },
                { day: "Sat", rate: 75 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={PALETTE.gridStroke} />
              <XAxis dataKey="day" stroke={PALETTE.text} />
              <YAxis stroke={PALETTE.text} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="rate" stroke={PALETTE.primary} strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Individual Progress Section */}
      <motion.div
        className="bg-white rounded-2xl shadow-xl p-6 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-2xl font-semibold mb-6" style={{ color: PALETTE.text }}>
          Individual Member Contributions
        </h2>

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={individualProgress}>
            <CartesianGrid strokeDasharray="3 3" stroke={PALETTE.gridStroke} />
            <XAxis dataKey="member" stroke={PALETTE.text} />
            <YAxis stroke={PALETTE.text} />
            <Tooltip
              content={<CustomTooltip />}
              formatter={(value, name) =>
                name === "completionRate"
                  ? `${value}%`
                  : value
              }
            />
            <Legend />
            <Bar dataKey="totalTasks" fill={PALETTE.neutral} name="Total Tasks" />
            <Bar dataKey="completed" fill={PALETTE.primary} name="Completed" />
            <Bar dataKey="pending" fill={PALETTE.accent} name="Pending" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Summary Section */}
      <motion.div
        className="bg-white rounded-2xl shadow-xl p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-2xl font-semibold mb-4" style={{ color: PALETTE.text }}>
          AI Summary Insights
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          {summaryInsights.map((insight, i) => (
            <li key={i}>{insight}</li>
          ))}
        </ul>
      </motion.div>

      <div className="p-6 space-y-6">
        <AllTasks />
      </div>
    </div>
  );
}