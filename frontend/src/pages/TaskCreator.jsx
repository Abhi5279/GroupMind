// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const TaskCreator = () => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [deadline, setDeadline] = useState("");
//   const [teamMembers, setTeamMembers] = useState([]);
//   const [selectedMembers, setSelectedMembers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [aiResult, setAiResult] = useState(null);

//   const createdBy = localStorage.getItem("memberId"); // Leader ID

//   // ✅ Fetch all users (members)
//   useEffect(() => {
//     const fetchMembers = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/auth");
//         setTeamMembers(res.data.filter((u) => u.role === "member"));
//       } catch (err) {
//         console.error("Error fetching members:", err);
//       }
//     };
//     fetchMembers();
//   }, []);

//   // ✅ Select / Unselect members
//   const toggleMember = (id) => {
//     setSelectedMembers((prev) =>
//       prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
//     );
//   };

//   // ✅ Submit task to AI backend
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!title || !description || !deadline || selectedMembers.length === 0) {
//       alert("Please fill all fields and select at least one team member.");
//       return;
//     }

//     setLoading(true);
//     try {
//       const payload = {
//         title,
//         description,
//         deadline,
//         createdBy,
//         teamMemberIds: selectedMembers,
//       };

//       const res = await axios.post(
//         "http://localhost:5000/api/tasks/ai-assign",
//         payload
//       );

//       setAiResult(res.data);
//       alert("✅ Task created and assigned by AI!");
//     } catch (err) {
//       console.error("Error creating AI task:", err);
//       alert("❌ Failed to create AI-assigned task.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Group subtasks by member
//   const groupByMember = (subtasks = []) => {
//     const grouped = {};
//     subtasks.forEach((s) => {
//       const memberName = s.assignedTo?.name || "Unassigned";
//       if (!grouped[memberName]) grouped[memberName] = [];
//       grouped[memberName].push(s);
//     });
//     return grouped;
//   };

//   const groupedSubtasks = aiResult ? groupByMember(aiResult.subtasks) : {};

//   return (
//     <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
//       <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-3xl">
//         <h2 className="text-2xl font-bold mb-6 text-blue-600">
//           Create a New Task (AI Assignment)
//         </h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Project Title"
//             className="border p-2 w-full rounded mb-4"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />

//           <textarea
//             placeholder="Project Description"
//             className="border p-2 w-full rounded mb-4"
//             rows="4"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />

//           <input
//             type="date"
//             className="border p-2 w-full rounded mb-6"
//             value={deadline}
//             onChange={(e) => setDeadline(e.target.value)}
//             required
//           />

//           <h3 className="text-lg font-semibold mb-2">Select Team Members:</h3>
//           <div className="grid grid-cols-2 gap-4 mb-6">
//             {teamMembers.map((m) => (
//               <div
//                 key={m._id}
//                 onClick={() => toggleMember(m._id)}
//                 className={`relative border rounded-lg p-3 cursor-pointer shadow-sm transition-all ${
//                   selectedMembers.includes(m._id)
//                     ? "border-green-500 bg-green-50"
//                     : "border-gray-300 hover:shadow-md"
//                 }`}
//               >
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <h4 className="font-semibold">{m.name}</h4>
//                     <p className="text-sm text-gray-600">
//                       {m.skills?.join(", ") || "No skills listed"}
//                     </p>
//                   </div>
//                   {selectedMembers.includes(m._id) && (
//                     <div className="w-5 h-5 bg-green-500 text-white flex items-center justify-center rounded-full text-sm font-bold absolute top-2 right-2">
//                       ✓
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-2 rounded text-white font-semibold ${
//               loading
//                 ? "bg-gray-400"
//                 : "bg-blue-600 hover:bg-blue-700 transition"
//             }`}
//           >
//             {loading ? "Assigning via AI..." : "Create & Assign Task"}
//           </button>
//         </form>
//       </div>

//       {/* ✅ Show AI-assigned subtasks grouped by member */}
//       {aiResult && (
//         <div className="mt-10 bg-white p-8 rounded-xl shadow-md w-full max-w-3xl">
//           <h3 className="text-xl font-bold text-green-600 mb-4">
//             AI Assigned Subtasks
//           </h3>
//           {Object.entries(groupedSubtasks).map(([memberName, subs]) => (
//             <div key={memberName} className="mb-6">
//               <h4 className="text-lg font-semibold text-blue-600">
//                 👤 {memberName}
//               </h4>
//               <ul className="list-disc ml-6 mt-2 text-gray-700">
//                 {subs.map((s) => (
//                   <li key={s._id} className="mb-1">
//                     <strong>{s.title}</strong> – {s.description}
//                     {s.reason && (
//                       <p className="text-sm text-gray-500">
//                         Reason: {s.reason}
//                       </p>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default TaskCreator;


import React, { useEffect, useState } from "react";
import axios from "axios";


const Modal = ({ isOpen, onClose, title, message, isError }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
     
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex items-start">
          <div className={`shrink-0 flex items-center justify-center h-12 w-12 rounded-full ${isError ? 'bg-red-100' : 'bg-green-100'} sm:h-10 sm:w-10`}>
            {isError ? (
              <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <div className="ml-4 text-left">
            <h3 className="text-lg leading-6 font-semibold text-[#2F4F4F]">
              {title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {message}
            </p>
          </div>
        </div>
        
        <div className="mt-5 sm:mt-6">
          <button
            type="button"
            onClick={onClose}
            className={`w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-semibold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-sm ${isError ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' : 'bg-[#008080] hover:bg-opacity-90 focus:ring-[#008080]'}`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};


const AiIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1m-1.636 6.364l-.707-.707M12 21v-1m-6.364-1.636l.707-.707M3 12h1m1.636-6.364l.707.707" />
  </svg>
);


const SpinnerIcon = () => (
  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);


const TaskCreator = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  
  
  const [modalInfo, setModalInfo] = useState({ isOpen: false, title: '', message: '', isError: false });

  const createdBy = localStorage.getItem("memberId");

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth");
        setTeamMembers(res.data.filter((u) => u.role === "member"));
      } catch (err) {
        console.error("Error fetching members:", err);
      }
    };
    fetchMembers();
  }, []);

  const toggleMember = (id) => {
    setSelectedMembers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !deadline || selectedMembers.length === 0) {
      setModalInfo({
        isOpen: true,
        title: "Incomplete Form",
        message: "Please fill all fields and select at least one team member.",
        isError: true
      });
      return;
    }

    setLoading(true);
    setAiResult(null); 
    try {
      const payload = {
        title,
        description,
        deadline,
        createdBy,
        teamMemberIds: selectedMembers,
      };

      const res = await axios.post(
        "http://localhost:5000/api/tasks/ai-assign",
        payload
      );

      setAiResult(res.data);
      setModalInfo({
        isOpen: true,
        title: "Success!",
        message: "Task created and assigned by AI!",
        isError: false
      });
    } catch (err) {
      console.error("Error creating AI task:", err);
      setModalInfo({
        isOpen: true,
        title: "Error",
        message: "Failed to create AI-assigned task. Please try again.",
        isError: true
      });
    } finally {
      setLoading(false);
    }
  };

  const groupByMember = (subtasks = []) => {
    const grouped = {};
    subtasks.forEach((s) => {
      const memberName = s.assignedTo?.name || "Unassigned";
      if (!grouped[memberName]) grouped[memberName] = [];
      grouped[memberName].push(s);
    });
    return grouped;
  };

  const groupedSubtasks = aiResult ? groupByMember(aiResult.subtasks) : {};

  const inputClass = "w-full px-4 py-3 bg-gray-100 text-[#2F4F4F] font-medium border-b-2 border-gray-300 focus:border-[#008080] focus:bg-white focus:outline-none focus:ring-0 transition-colors";
  const labelClass = "block text-sm font-semibold text-[#2F4F4F] mb-1";
  
  return (
    <div className="min-h-screen bg-[#F9F9F9] p-4 md:p-8 flex flex-col items-center font-sans">
      
      
      <div className="bg-white p-6 md:p-10 rounded-xl shadow-xl w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-[#008080]">
          Create New Project
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          
          <div>
            <label htmlFor="title" className={labelClass}>Project Title</label>
            <input
              type="text"
              id="title"
              placeholder="e.g., 'Develop new e-commerce website'"
              className={inputClass}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>Project Description</label>
            <textarea
              id="description"
              placeholder="Give a clear description of the project, its goals, and key features..."
              className={`${inputClass} min-h-[120px]`}
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="deadline" className={labelClass}>Project Deadline</label>
            <input
              type="date"
              id="deadline"
              className={`${inputClass} text-gray-700`}
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
            />
          </div>

        
          <div>
            <label className={labelClass}>Select Team Members</label>
            <p className="text-sm text-gray-600 mb-4">Select all members who will be part of this project.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teamMembers.map((m) => (
                <div
                  key={m._id}
                  onClick={() => toggleMember(m._id)}
                  className={`relative border-2 rounded-lg p-4 cursor-pointer shadow-sm transition-all ${
                    selectedMembers.includes(m._id)
                      ? "border-[#008080] bg-teal-50 ring-1 ring-[#008080]"
                      : "border-gray-300 hover:shadow-md hover:border-gray-400"
                  }`}
                >
                  <div className="flex flex-col">
                    <h4 className="font-semibold text-lg text-[#2F4F4F]">{m.name}</h4>
                    <p className="text-sm text-gray-600">
                      {m.skills?.join(", ") || "No skills listed"}
                    </p>
                  </div>
                  {selectedMembers.includes(m._id) && (
                    <div className="w-6 h-6 bg-[#008080] text-white flex items-center justify-center rounded-full text-sm font-bold absolute top-3 right-3">
                      ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        
          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-3 py-3 px-6 rounded-lg text-white font-semibold text-lg transition-all shadow-md
              ${loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#FF7F50] hover:bg-opacity-90 transform hover:scale-[1.01]"
            }`}
          >
            {loading ? (
              <>
                <SpinnerIcon />
                Analyzing & Assigning...
              </>
            ) : (
              <>
                <AiIcon />
                Create & Assign Task
              </>
            )}
          </button>
        </form>
      </div>

     
      {aiResult && (
        <div className="mt-12 bg-white p-6 md:p-10 rounded-xl shadow-xl w-full max-w-4xl">
          <h3 className="text-3xl font-bold text-[#008080] mb-8">
            AI Assignment Results
          </h3>
          <div className="space-y-6">
            {Object.entries(groupedSubtasks).map(([memberName, subs]) => (
              <div key={memberName} className="border-b border-gray-200 pb-6">
                <h4 className="text-xl font-semibold text-[#2F4F4F] mb-3">
                  👤 {memberName}
                </h4>
                <ul className="list-disc ml-6 mt-2 text-gray-700 space-y-2">
                  {subs.map((s) => (
                    <li key={s._id} className="ml-2">
                      <strong className="text-[#2F4F4F]">{s.title}</strong>
                      <p className="text-gray-600">{s.description}</p>
                      {s.reason && (
                        <p className="text-sm text-gray-500 mt-1 italic">
                          <strong>AI Reason:</strong> {s.reason}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
      
    
      <Modal 
        isOpen={modalInfo.isOpen}
        title={modalInfo.title}
        message={modalInfo.message}
        isError={modalInfo.isError}
        onClose={() => setModalInfo({ ...modalInfo, isOpen: false })}
      />
    </div>
  );
};

export default TaskCreator;
