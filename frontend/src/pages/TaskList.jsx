// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const TaskList = () => {
//   const [tasks, setTasks] = useState([]);
//   const [error, setError] = useState("");
//   const [complaintTaskId, setComplaintTaskId] = useState(null);
//   const [complaintText, setComplaintText] = useState("");

//   const leaderEmail = "jayakrishnavamsinamburu143@gmail.com"; // ✅ Default leader email

//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const id = localStorage.getItem("memberId");
//         console.log("🟦 [DEBUG] Member ID from localStorage:", id);

//         if (!id) {
//           setError("Member ID not found. Please log in again.");
//           return;
//         }

//         console.log("📡 [DEBUG] Fetching tasks for:", id);
//         const res = await axios.get(`http://localhost:5000/api/tasks/member/${id}`);
//         console.log("✅ [DEBUG] Tasks response:", res.data);

//         setTasks(res.data.tasks || []);
//       } catch (err) {
//         console.error("❌ [ERROR] Fetch tasks failed:", err);
//         setError("Failed to load tasks. Please try again later.");
//       }
//     };

//     fetchTasks();
//   }, []);

//   // ✅ Mark a task as complete
//   const handleComplete = async (taskId) => {
//     try {
//       console.log("🟨 [DEBUG] Marking task complete:", taskId);
//       await axios.patch(`http://localhost:5000/api/tasks/${taskId}/complete`);
//       setTasks((prevTasks) =>
//         prevTasks.map((task) =>
//           task._id === taskId ? { ...task, status: "completed" } : task
//         )
//       );
//       console.log("✅ [DEBUG] Task marked complete:", taskId);
//     } catch (err) {
//       console.error("❌ [ERROR] Mark complete failed:", err);
//       alert("Failed to mark task as complete.");
//     }
//   };

//   // ✅ Toggle complaint box
//   const toggleComplaint = (taskId) => {
//     console.log("🟩 [DEBUG] Toggle complaint for:", taskId);
//     setComplaintTaskId(complaintTaskId === taskId ? null : taskId);
//     setComplaintText("");
//   };

//   // ✅ Submit complaint via backend mail route
//   const submitComplaint = async (taskId) => {
//     const memberId = localStorage.getItem("memberId");

//     if (!complaintText.trim()) {
//       alert("Please enter your complaint.");
//       return;
//     }

//     // ✅ Find task title from tasks list
//     const selectedTask = tasks.find((t) => t._id === taskId);

//     const data = {
//       taskId,
//       userId: memberId, // backend expects this name
//       memberName: localStorage.getItem("name") || "Unknown Member",
//       memberEmail: localStorage.getItem("email") || "unknown@example.com",
//       leaderEmail: "jayakrishnavamsinamburu143@gmail.com",
//       taskTitle: selectedTask?.title || "Untitled Task",
//       message: complaintText, // backend expects "message"
//     };

//     console.log("📤 [DEBUG] Submitting complaint with data:", data);

//     try {
//       const res = await axios.post("http://localhost:5000/api/complaints", data);
//       console.log("✅ [DEBUG] Backend response:", res.data);
//       alert("Complaint email sent successfully to leader!");
//       setComplaintTaskId(null);
//       setComplaintText("");
//     } catch (err) {
//       console.error("❌ [DEBUG] Complaint mail failed:", err);
//       if (err.response) console.log("📥 [DEBUG] Backend response:", err.response.data);
//       alert("Failed to send complaint. Check console for details.");
//     }
//   };


//   return (
//     <div className="p-8 max-w-6xl mx-auto">
//       <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">
//         Tasks Assigned to You
//       </h1>

//       {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

//       {tasks.length === 0 ? (
//         <p className="text-gray-500 text-center">No tasks assigned yet.</p>
//       ) : (
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {tasks.map((task) => (
//             <div
//               key={task._id}
//               className={`border border-gray-200 rounded-2xl p-5 shadow-md bg-white hover:shadow-xl transition-all ${task.status === "completed" ? "opacity-75" : ""
//                 }`}
//             >
//               <h2 className="text-xl font-semibold mb-2 text-gray-800">
//                 {task.title}
//               </h2>
//               <p className="text-sm text-gray-600 mb-2">{task.description}</p>
//               <p className="text-sm text-gray-500 mb-1">
//                 <strong>Deadline:</strong>{" "}
//                 {new Date(task.deadline).toLocaleDateString()}
//               </p>
//               <p className="text-sm text-gray-500 mb-1">
//                 <strong>Reason:</strong> {task.reason}
//               </p>
//               <p className="text-sm text-gray-500 mb-4">
//                 <strong>Status:</strong>{" "}
//                 <span
//                   className={`font-medium ${task.status === "completed"
//                       ? "text-green-600"
//                       : "text-yellow-600"
//                     }`}
//                 >
//                   {task.status}
//                 </span>
//               </p>

//               <div className="flex flex-wrap gap-3">
//                 {task.status !== "completed" && (
//                   <button
//                     onClick={() => handleComplete(task._id)}
//                     className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
//                   >
//                     Mark Complete
//                   </button>
//                 )}

//                 <button
//                   onClick={() => toggleComplaint(task._id)}
//                   className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
//                 >
//                   {complaintTaskId === task._id ? "Cancel" : "Raise Complaint"}
//                 </button>
//               </div>

//               {/* ✅ Complaint box only when clicked */}
//               {complaintTaskId === task._id && (
//                 <div className="mt-4 border-t pt-4">
//                   <textarea
//                     className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-red-400"
//                     placeholder="Describe your issue here..."
//                     rows="3"
//                     value={complaintText}
//                     onChange={(e) => setComplaintText(e.target.value)}
//                   />
//                   <button
//                     onClick={() => submitComplaint(task._id)}
//                     className="mt-3 w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition"
//                   >
//                     Submit Complaint
//                   </button>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default TaskList;



// import React, { useEffect, useState } from "react";
// import axios from "axios";


// const CheckIcon = () => (
//   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//   </svg>
// );
// const AlertIcon = () => (
//   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//   </svg>
// );
// const CloseIcon = () => (
//   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );


// const NotificationModal = ({ isOpen, onClose, title, message, isError }) => {
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
//       <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-6 text-center">
//         <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${isError ? 'bg-red-100' : 'bg-green-100'}`}>
//           {isError ? (
//             <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
//           ) : (
//             <CheckIcon />
//           )}
//         </div>
//         <h3 className="text-lg font-semibold text-[#2F4F4F] mt-4">{title}</h3>
//         <p className="text-sm text-gray-600 mt-2">{message}</p>
//         <button
//           onClick={onClose}
//           className={`mt-6 w-full py-2 px-4 rounded-md font-semibold text-white ${isError ? 'bg-red-600 hover:bg-red-700' : 'bg-[#008080] hover:bg-opacity-90'}`}
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };


// const ComplaintModal = ({ isOpen, onClose, onSubmit, complaintText, setComplaintText, error }) => {
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
//       <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-xl font-bold text-[#FF7F50]">Raise a Complaint</h3>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon /></button>
//         </div>
//         <p className="text-sm text-gray-600 mb-4">Please describe your issue with this task. This will be sent directly to your team leader.</p>
//         <textarea
//           className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#FF7F50] focus:outline-none"
//           placeholder="Describe your issue here..."
//           rows="4"
//           value={complaintText}
//           onChange={(e) => setComplaintText(e.target.value)}
//         />
//         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//         <div className="flex gap-3 mt-4">
//           <button
//             onClick={onClose}
//             className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-md font-semibold hover:bg-gray-300"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onSubmit}
//             className="w-full bg-[#FF7F50] text-white py-2 px-4 rounded-md font-semibold hover:bg-opacity-90"
//           >
//             Submit Complaint
//           </button>


          


//         </div>
//       </div>
//     </div>
//   );
// };



// const TaskList = () => {
//   const [tasks, setTasks] = useState([]);
//   const [error, setError] = useState("");
//   const [complaintText, setComplaintText] = useState("");
//   const leaderEmail = "jayakrishnavamsinamburu143@gmail.com";


//   const [notifyModal, setNotifyModal] = useState({ isOpen: false, title: '', message: '', isError: false });
//   const [complaintModal, setComplaintModal] = useState({ isOpen: false, taskId: null });
//   const [complaintError, setComplaintError] = useState("");

//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const id = localStorage.getItem("memberId");
//         if (!id) {
//           setError("Member ID not found. Please log in again.");
//           return;
//         }
//         const res = await axios.get(`http://localhost:5000/api/tasks/member/${id}`);
//         setTasks(res.data.tasks || []);
//       } catch (err) {
//         console.error("❌ [ERROR] Fetch tasks failed:", err);
//         setError("Failed to load tasks. Please try again later.");
//       }
//     };
//     fetchTasks();
//   }, []);

//   const handleComplete = async (taskId) => {
//     try {
//       await axios.patch(`http://localhost:5000/api/tasks/${taskId}/complete`);
//       setTasks((prevTasks) =>
//         prevTasks.map((task) =>
//           task._id === taskId ? { ...task, status: "completed" } : task
//         )
//       );
//     } catch (err) {
//       console.error("❌ [ERROR] Mark complete failed:", err);
//       setNotifyModal({ isOpen: true, title: 'Error', message: 'Failed to mark task as complete.', isError: true });
//     }
//   };


//   const handleOpenComplaintModal = (taskId) => {
//     setComplaintModal({ isOpen: true, taskId: taskId });
//     setComplaintText("");
//     setComplaintError("");
//   };


//   const handleCloseModals = () => {
//     setNotifyModal({ isOpen: false, title: '', message: '', isError: false });
//     setComplaintModal({ isOpen: false, taskId: null });
//   };

//   const submitComplaint = async () => {
//     const memberId = localStorage.getItem("memberId");
//     const taskId = complaintModal.taskId;

//     if (!complaintText.trim()) {
//       setComplaintError("Please enter your complaint.");
//       return;
//     }

//     const selectedTask = tasks.find((t) => t._id === taskId);
//     const data = {
//       taskId,
//       userId: memberId,
//       memberName: localStorage.getItem("name") || "Unknown Member",
//       memberEmail: localStorage.getItem("email") || "unknown@example.com",
//       leaderEmail: "jayakrishnavamsinamburu143@gmail.com",
//       taskTitle: selectedTask?.title || "Untitled Task",
//       message: complaintText,
//     };

//     try {
//       const res = await axios.post("http://localhost:5000/api/complaints", data);
//       console.log("✅ [DEBUG] Backend response:", res.data);
//       handleCloseModals();
//       setNotifyModal({ isOpen: true, title: 'Success!', message: 'Complaint email sent successfully!', isError: false });
//     } catch (err) {
//       console.error("❌ [DEBUG] Complaint mail failed:", err);
//       if (err.response) console.log("📥 [DEBUG] Backend response:", err.response.data);
//       handleCloseModals();
//       setNotifyModal({ isOpen: true, title: 'Error', message: 'Failed to send complaint. Please try again.', isError: true });
//     }
//   };

//   return (

//     <div className="min-h-screen bg-[#F9F9F9] p-4 md:p-8 font-sans">


//       <h1 className="text-3xl font-bold mb-8 text-center text-[#008080]">
//         Tasks Assigned to You
//       </h1>

//       {error && (
//         <p className="text-gray-500 text-center text-lg">No tasks assigned yet. Good job!</p>
//       )}


//       {tasks.length === 0 && !error ? (
//         <p className="text-gray-500 text-center text-lg">No tasks assigned yet. Good job!</p>
//       ) : (
//         <div className="flex flex-col items-center gap-6">
//           {tasks.map((task) => {
//             const isCompleted = task.status === "completed";
//             return (
//               <div
//                 key={task._id}

//                 className={`bg-white rounded-xl shadow-lg w-full max-w-4xl overflow-hidden transition-all ${isCompleted ? "opacity-70 bg-gray-50" : "hover:shadow-xl"}
//                   border-l-8 ${isCompleted ? "border-gray-400" : "border-[#008080]"
//                   }`}
//               >
//                 <div className="p-6">

//                   <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-3">
//                     <h2 className="text-2xl font-bold text-[#2F4F4F]">
//                       {task.title}
//                     </h2>
//                     <span
//                       className={`text-xs font-semibold px-3 py-1 rounded-full ${isCompleted
//                         ? "bg-green-100 text-green-800"
//                         : "bg-yellow-100 text-yellow-800"
//                         }`}
//                     >
//                       {task.status}
//                     </span>
//                   </div>


//                   <p className="text-gray-600 mb-4">{task.description}</p>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-200 pt-4">
//                     <div>
//                       <p className="text-sm font-semibold text-[#2F4F4F]">Deadline</p>
//                       <p className="text-gray-600">{new Date(task.deadline).toLocaleDateString()}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm font-semibold text-[#2F4F4F]">Reason</p>
//                       <p className="text-gray-600">{task.reason}</p>
//                     </div>
//                   </div>


//                   <div className="flex flex-wrap gap-3 mt-6">
//                     {!isCompleted && (
//                       <button
//                         onClick={() => handleComplete(task._id)}
//                         className="flex items-center gap-2 bg-[#008080] text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition"
//                       >
//                         <CheckIcon />
//                         Mark Complete
//                       </button>
//                     )}
//                     <button
//                       onClick={() => handleOpenComplaintModal(task._id)}
//                       disabled={isCompleted}
//                       className="flex items-center gap-2 bg-[#FF7F50] text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
//                     >
//                       <AlertIcon />
//                       Raise Complaint
//                     </button>
//                   </div>

//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}


//       <NotificationModal
//         isOpen={notifyModal.isOpen}
//         onClose={handleCloseModals}
//         title={notifyModal.title}
//         message={notifyModal.message}
//         isError={notifyModal.isError}
//       />
//       <ComplaintModal
//         isOpen={complaintModal.isOpen}
//         onClose={handleCloseModals}
//         onSubmit={submitComplaint}
//         complaintText={complaintText}
//         setComplaintText={setComplaintText}
//         error={complaintError}
//       />
//     </div>
//   );
// };

// export default TaskList;






import React, { useEffect, useState } from "react";
import axios from "axios";

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);
const AlertIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);
const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const NotificationModal = ({ isOpen, onClose, title, message, isError }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-6 text-center">
        <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${isError ? 'bg-red-100' : 'bg-green-100'}`}>
          {isError ? (
            <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <CheckIcon />
          )}
        </div>
        <h3 className="text-lg font-semibold text-[#2F4F4F] mt-4">{title}</h3>
        <p className="text-sm text-gray-600 mt-2">{message}</p>
        <button
          onClick={onClose}
          className={`mt-6 w-full py-2 px-4 rounded-md font-semibold text-white ${isError ? 'bg-red-600 hover:bg-red-700' : 'bg-[#008080] hover:bg-opacity-90'}`}
        >
          Close
        </button>
      </div>
    </div>
  );
};

const ComplaintModal = ({ isOpen, onClose, onSubmit, complaintText, setComplaintText, error, loading }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-[#FF7F50]">Raise a Complaint</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon /></button>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Please describe your issue with this task. This will be sent directly to your team leader.
        </p>
        <textarea
          className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#FF7F50] focus:outline-none"
          placeholder="Describe your issue here..."
          rows="4"
          value={complaintText}
          onChange={(e) => setComplaintText(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        <div className="flex gap-3 mt-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-md font-semibold hover:bg-gray-300 disabled:opacity-70"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={loading}
            className={`w-full bg-[#FF7F50] text-white py-2 px-4 rounded-md font-semibold transition-all ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-opacity-90"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Submitting...
              </div>
            ) : (
              "Submit Complaint"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [complaintText, setComplaintText] = useState("");
  const [loading, setLoading] = useState(false);
  const leaderEmail = "jayakrishnavamsinamburu143@gmail.com";

  const [notifyModal, setNotifyModal] = useState({ isOpen: false, title: '', message: '', isError: false });
  const [complaintModal, setComplaintModal] = useState({ isOpen: false, taskId: null });
  const [complaintError, setComplaintError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const id = localStorage.getItem("memberId");
        if (!id) {
          setError("Member ID not found. Please log in again.");
          return;
        }
        const res = await axios.get(`http://localhost:5000/api/tasks/member/${id}`);
        setTasks(res.data.tasks || []);
      } catch (err) {
        console.error("❌ [ERROR] Fetch tasks failed:", err);
        setError("Failed to load tasks. Please try again later.");
      }
    };
    fetchTasks();
  }, []);

  const handleComplete = async (taskId) => {
    try {
      await axios.patch(`http://localhost:5000/api/tasks/${taskId}/complete`);
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, status: "completed" } : task
        )
      );
    } catch (err) {
      console.error("❌ [ERROR] Mark complete failed:", err);
      setNotifyModal({ isOpen: true, title: 'Error', message: 'Failed to mark task as complete.', isError: true });
    }
  };

  const handleOpenComplaintModal = (taskId) => {
    setComplaintModal({ isOpen: true, taskId: taskId });
    setComplaintText("");
    setComplaintError("");
  };

  const handleCloseModals = () => {
    setNotifyModal({ isOpen: false, title: '', message: '', isError: false });
    setComplaintModal({ isOpen: false, taskId: null });
  };

  const submitComplaint = async () => {
    const memberId = localStorage.getItem("memberId");
    const taskId = complaintModal.taskId;

    if (!complaintText.trim()) {
      setComplaintError("Please enter your complaint.");
      return;
    }

    const selectedTask = tasks.find((t) => t._id === taskId);
    const data = {
      taskId,
      userId: memberId,
      memberName: localStorage.getItem("name") || "Unknown Member",
      memberEmail: localStorage.getItem("email") || "unknown@example.com",
      leaderEmail,
      taskTitle: selectedTask?.title || "Untitled Task",
      message: complaintText,
    };

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/complaints", data);
      console.log("✅ [DEBUG] Backend response:", res.data);
      handleCloseModals();
      setNotifyModal({ isOpen: true, title: 'Success!', message: 'Complaint email sent successfully!', isError: false });
    } catch (err) {
      console.error("❌ [DEBUG] Complaint mail failed:", err);
      if (err.response) console.log("📥 [DEBUG] Backend response:", err.response.data);
      handleCloseModals();
      setNotifyModal({ isOpen: true, title: 'Error', message: 'Failed to send complaint. Please try again.', isError: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] p-4 md:p-8 font-sans">
      <h1 className="text-3xl font-bold mb-8 text-center text-[#008080]">
        Tasks Assigned to You
      </h1>

      {error && (
        <p className="text-gray-500 text-center text-lg">No tasks assigned yet. Good job!</p>
      )}

      {tasks.length === 0 && !error ? (
        <p className="text-gray-500 text-center text-lg">No tasks assigned yet. Good job!</p>
      ) : (
        <div className="flex flex-col items-center gap-6">
          {tasks.map((task) => {
            const isCompleted = task.status === "completed";
            return (
              <div
                key={task._id}
                className={`bg-white rounded-xl shadow-lg w-full max-w-4xl overflow-hidden transition-all ${
                  isCompleted ? "opacity-70 bg-gray-50" : "hover:shadow-xl"
                } border-l-8 ${
                  isCompleted ? "border-gray-400" : "border-[#008080]"
                }`}
              >
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-3">
                    <h2 className="text-2xl font-bold text-[#2F4F4F]">
                      {task.title}
                    </h2>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        isCompleted
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">{task.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-200 pt-4">
                    <div>
                      <p className="text-sm font-semibold text-[#2F4F4F]">Deadline</p>
                      <p className="text-gray-600">
                        {new Date(task.deadline).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2F4F4F]">Reason</p>
                      <p className="text-gray-600">{task.reason}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-6">
                    {!isCompleted && (
                      <button
                        onClick={() => handleComplete(task._id)}
                        className="flex items-center gap-2 bg-[#008080] text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition"
                      >
                        <CheckIcon />
                        Mark Complete
                      </button>
                    )}
                    <button
                      onClick={() => handleOpenComplaintModal(task._id)}
                      disabled={isCompleted}
                      className="flex items-center gap-2 bg-[#FF7F50] text-white px-4 py-2 rounded-md font-semibold hover:bg-opacity-90 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      <AlertIcon />
                      Raise Complaint
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <NotificationModal
        isOpen={notifyModal.isOpen}
        onClose={handleCloseModals}
        title={notifyModal.title}
        message={notifyModal.message}
        isError={notifyModal.isError}
      />
      <ComplaintModal
        isOpen={complaintModal.isOpen}
        onClose={handleCloseModals}
        onSubmit={submitComplaint}
        complaintText={complaintText}
        setComplaintText={setComplaintText}
        error={complaintError}
        loading={loading}
      />
    </div>
  );
};

export default TaskList;
