// import Task from "../models/Task.js";
// import User from "../models/User.js";
// import { getGeminiResponse } from "../utils/gemini.js";

// // 🧠 AI-Based Task Creation and Assignment
// export const aiAssignTask = async (req, res) => {
//   try {
//     const { title, description, deadline, createdBy, teamMemberIds } = req.body;

//     if (!teamMemberIds || teamMemberIds.length === 0) {
//       return res.status(400).json({ error: "No team members selected." });
//     }

//     // 🧩 Fetch team members and their skills
//     const members = await User.find({ _id: { $in: teamMemberIds } });

//     if (members.length === 0) {
//       return res.status(400).json({ error: "No valid members found." });
//     }

//     // 🧠 Build dynamic AI prompt
//     const prompt = `
// You are an expert project manager AI.
// Your task is to break the following project into smaller, logical subtasks and assign them intelligently.

// Project: ${title}
// Description: ${description}
// Deadline: ${deadline}

// Here is the team:
// ${members
//   .map(
//     (m) =>
//       `${m.name} — Skills: ${m.skills?.join(", ") || "N/A"} | Experience: ${
//         m.experience || "Not mentioned"
//       }`
//   )
//   .join("\n")}

// Rules:
// - Assign each subtask to the best-fit member based on skill and experience.
// - Output strictly valid JSON, no markdown or text.
// - Example format:
// [
//   {
//     "title": "Subtask name",
//     "description": "Details of the subtask",
//     "assignedTo": "Member Name",
//     "reason": "Why assigned to this member"
//   }
// ]
// `;

//     // 🧠 Call Gemini API
//     const geminiResponse = await getGeminiResponse(prompt);

//     // 🧹 Clean JSON
//     let subtasks = [];
//     try {
//       const cleanResponse = geminiResponse.replace(/```json|```/g, "").trim();
//       subtasks = JSON.parse(cleanResponse);
//     } catch (err) {
//       console.error("❌ Invalid JSON from Gemini:", geminiResponse);
//       throw new Error("Gemini response was not valid JSON");
//     }

//     // 🧾 Create main task in DB
//     const mainTask = await Task.create({
//       title,
//       description,
//       deadline,
//       createdBy,
//       isMainTask: true,
//     });

//     // 🧩 Save all subtasks in DB
//     const savedSubtasks = [];
//     for (const s of subtasks) {
//       const member = members.find(
//         (m) => m.name.toLowerCase() === s.assignedTo.toLowerCase()
//       );

//       const subtask = await Task.create({
//         title: s.title,
//         description: s.description,
//         deadline,
//         createdBy,
//         parentTask: mainTask._id,
//         assignedTo: member ? member._id : null,
//         reason: s.reason || "",
//       });

//       savedSubtasks.push({
//         _id: subtask._id,
//         title: subtask.title,
//         description: subtask.description,
//         deadline,
//         assignedTo: member
//           ? { _id: member._id, name: member.name }
//           : { _id: null, name: "Unassigned" },
//         reason: s.reason || "",
//       });
//     }

//     // ✅ Response
//     res.status(201).json({
//       message: "Main task created and AI assigned successfully",
//       mainTask: {
//         _id: mainTask._id,
//         title: mainTask.title,
//         description: mainTask.description,
//         deadline: mainTask.deadline,
//       },
//       subtasks: savedSubtasks,
//     });
//   } catch (error) {
//     console.error("❌ Error in aiAssignTask:", error.message);
//     res.status(500).json({ error: "Failed to assign tasks using AI" });
//   }
// };

// // 🟢 Manual Task Creation
// export const createTask = async (req, res) => {
//   try {
//     const { title, description, assignedTo, deadline, createdBy } = req.body;

//     const task = await Task.create({
//       title,
//       description,
//       assignedTo,
//       deadline,
//       createdBy,
//     });

//     res.status(201).json({ message: "Task created successfully", task });
//   } catch (error) {
//     console.error("❌ Error creating task:", error.message);
//     res.status(500).json({ error: "Failed to create task" });
//   }
// };

// // 🟢 Get all tasks for a specific member

// export const getMemberTasks = async (req, res) => {
//   try {
//     const { memberId } = req.params;

//     console.log("🟢 Fetching tasks for member:", memberId);

//     // ✅ Convert to ObjectId
//     const memberObjectId = new mongoose.Types.ObjectId(memberId);

//     const tasks = await Task.find({ assignedTo: memberObjectId })
//       .populate("createdBy", "name email")
//       .populate("assignedTo", "name email");

//     console.log("✅ Tasks fetched:", tasks);

//     if (!tasks || tasks.length === 0) {
//       return res.status(404).json({ message: "No tasks found for this member" });
//     }

//     res.status(200).json({
//       message: "Tasks fetched successfully",
//       memberId,
//       totalTasks: tasks.length,
//       tasks,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching member tasks:", error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };




// // 🟢 Mark a task as complete
// export const markComplete = async (req, res) => {
//   try {
//     const { taskId } = req.params;

//     const updatedTask = await Task.findByIdAndUpdate(
//       taskId,
//       { status: "completed" },
//       { new: true }
//     );

//     if (!updatedTask) {
//       return res.status(404).json({ error: "Task not found" });
//     }

//     res.status(200).json({
//       message: "Task marked as complete",
//       updatedTask,
//     });
//   } catch (error) {
//     console.error("❌ Error marking complete:", error.message);
//     res.status(500).json({ error: "Failed to mark task complete" });
//   }
// };



// import mongoose from "mongoose";
// import Task from "../models/Task.js";
// import User from "../models/User.js";
// import { getGeminiResponse } from "../utils/gemini.js";


// export const aiAssignTask = async (req, res) => {
//   try {
//     const { title, description, deadline, createdBy, teamMemberIds } = req.body;

//     if (!teamMemberIds || teamMemberIds.length === 0) {
//       return res.status(400).json({ error: "No team members selected." });
//     }

    
//     const members = await User.find({ _id: { $in: teamMemberIds } });

//     if (members.length === 0) {
//       return res.status(400).json({ error: "No valid members found." });
//     }

    
//     const prompt = `
// You are an expert project manager AI.
// Your task is to break the following project into smaller, logical subtasks and assign them intelligently.

// Project: ${title}
// Description: ${description}
// Deadline: ${deadline}

// Here is the team:
// ${members
//   .map(
//     (m) =>
//       `${m.name} — Skills: ${m.skills?.join(", ") || "N/A"} | Experience: ${
//         m.experience || "Not mentioned"
//       }`
//   )
//   .join("\n")}

// Rules:
// - Assign each subtask to the best-fit member based on skill and experience.
// - Output strictly valid JSON, no markdown or text.
// - Example format:
// [
//   {
//     "title": "Subtask name",
//     "description": "Details of the subtask",
//     "assignedTo": "Member Name",
//     "reason": "Why assigned to this member"
//   }
// ]
// `;

   
//     const geminiResponse = await getGeminiResponse(prompt);

    
//     let subtasks = [];
//     try {
//       const cleanResponse = geminiResponse.replace(/```json|```/g, "").trim();
//       subtasks = JSON.parse(cleanResponse);
//     } catch (err) {
//       console.error("❌ Invalid JSON from Gemini:", geminiResponse);
//       throw new Error("Gemini response was not valid JSON");
//     }

    
//     const mainTask = await Task.create({
//       title,
//       description,
//       deadline,
//       createdBy,
//       isMainTask: true,
//     });

   
//     const savedSubtasks = [];
//     for (const s of subtasks) {
//       const member = members.find(
//         (m) => m.name.toLowerCase() === s.assignedTo.toLowerCase()
//       );

//       const subtask = await Task.create({
//         title: s.title,
//         description: s.description,
//         deadline,
//         createdBy,
//         parentTask: mainTask._id,
//         assignedTo: member ? member._id : null,
//         assignedToName: member ? member.name : "Unassigned",
//         reason: s.reason || "",
//       });

//       savedSubtasks.push({
//         _id: subtask._id,
//         title: subtask.title,
//         description: subtask.description,
//         deadline: subtask.deadline,
//         assignedTo: member
//           ? { _id: member._id, name: member.name }
//           : { _id: null, name: "Unassigned" },
//         reason: s.reason || "",
//       });
//     }

   
//     res.status(201).json({
//       message: "Main task created and AI assigned successfully",
//       mainTask: {
//         _id: mainTask._id,
//         title: mainTask.title,
//         description: mainTask.description,
//         deadline: mainTask.deadline,
//       },
//       subtasks: savedSubtasks,
//     });
//   } catch (error) {
//     console.error("❌ Error in aiAssignTask:", error.message);
//     res.status(500).json({ error: "Failed to assign tasks using AI" });
//   }
// };




import mongoose from "mongoose";
import Task from "../models/Task.js";
import User from "../models/User.js";
import { getGeminiResponse } from "../utils/gemini.js";
import { transporter } from "../config/mailer.js"; // ✅ import your mailer
  

export const aiAssignTask = async (req, res) => {
  try {
    const { title, description, deadline, createdBy, teamMemberIds } = req.body;

    if (!teamMemberIds || teamMemberIds.length === 0) {
      return res.status(400).json({ error: "No team members selected." });
    }

    const members = await User.find({ _id: { $in: teamMemberIds } });

    if (members.length === 0) {
      return res.status(400).json({ error: "No valid members found." });
    }

    const prompt = `
You are an expert project manager AI.
Your task is to break the following project into smaller, logical subtasks and assign them intelligently.

Project: ${title}
Description: ${description}
Deadline: ${deadline}

Here is the team:
${members
  .map(
    (m) =>
      `${m.name} — Skills: ${m.skills?.join(", ") || "N/A"} | Experience: ${
        m.experience || "Not mentioned"
      }`
  )
  .join("\n")}

Rules:
- Assign each subtask to the best-fit member based on skill and experience.
- Output strictly valid JSON, no markdown or text.
- Example format:
[
  {
    "title": "Subtask name",
    "description": "Details of the subtask",
    "assignedTo": "Member Name",
    "reason": "Why assigned to this member"
  }
]
`;

    const geminiResponse = await getGeminiResponse(prompt);

    let subtasks = [];
    try {
      const cleanResponse = geminiResponse.replace(/```json|```/g, "").trim();
      subtasks = JSON.parse(cleanResponse);
    } catch (err) {
      console.error("❌ Invalid JSON from Gemini:", geminiResponse);
      throw new Error("Gemini response was not valid JSON");
    }

    // 🧾 Create the main task
    const mainTask = await Task.create({
      title,
      description,
      deadline,
      createdBy,
      isMainTask: true,
    });

    const savedSubtasks = [];

    // 🧠 Loop through AI-generated subtasks
    for (const s of subtasks) {
      const member = members.find(
        (m) => m.name.toLowerCase() === s.assignedTo.toLowerCase()
      );

      const subtask = await Task.create({
        title: s.title,
        description: s.description,
        deadline,
        createdBy,
        parentTask: mainTask._id,
        assignedTo: member ? member._id : null,
        assignedToName: member ? member.name : "Unassigned",
        reason: s.reason || "",
      });

      // 📧 Send email notification (ONLY for AI-assigned subtasks)
      if (member && member.email) {
        const mailOptions = {
          from: `"AI Task Manager" <jayakrishnavamsinamburu143@gmail.com>`,
          to: member.email,
          subject: "New AI-Assigned Task",
          text: `Hello ${member.name},

The AI project manager has assigned you a new subtask.

🧾 Subtask: ${s.title}
📝 Description: ${s.description}
📅 Deadline: ${deadline}

Reason: ${s.reason || "Automatically assigned based on your skills."}

Please log in to your dashboard to view details.

– AI Task Management System`,
        };

        try {
          await transporter.sendMail(mailOptions);
          console.log(`📩 AI task notification sent to ${member.email}`);
        } catch (mailErr) {
          console.error("❌ Error sending AI task email:", mailErr.message);
        }
      }

      savedSubtasks.push({
        _id: subtask._id,
        title: subtask.title,
        description: subtask.description,
        deadline: subtask.deadline,
        assignedTo: member
          ? { _id: member._id, name: member.name }
          : { _id: null, name: "Unassigned" },
        reason: s.reason || "",
      });
    }

    res.status(201).json({
      message: "Main task created and AI assigned successfully",
      mainTask: {
        _id: mainTask._id,
        title: mainTask.title,
        description: mainTask.description,
        deadline: mainTask.deadline,
      },
      subtasks: savedSubtasks,
    });
  } catch (error) {
    console.error("❌ Error in aiAssignTask:", error.message);
    res.status(500).json({ error: "Failed to assign tasks using AI" });
  }
};




















export const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, deadline, createdBy } = req.body;

  
    const assignedToId = assignedTo
      ? new mongoose.Types.ObjectId(assignedTo)
      : null;

    const task = await Task.create({
      title,
      description,
      assignedTo: assignedToId,
      deadline,
      createdBy,
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    console.error("❌ Error creating task:", error.message);
    res.status(500).json({ error: "Failed to create task" });
  }
};


export const getMemberTasks = async (req, res) => {
  try {
    const { memberId } = req.params;
    console.log("🟢 Fetching tasks for member:", memberId);

    
    const tasks = await Task.find({
      $or: [
        { assignedTo: memberId },
        { assignedTo: new mongoose.Types.ObjectId(memberId) },
      ],
    })
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

   

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No tasks found for this member" });
    }

    res.status(200).json({
      message: "Tasks fetched successfully",
      memberId,
      totalTasks: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error("❌ Error fetching member tasks:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const markComplete = async (req, res) => {
  try {
    const { taskId } = req.params;

    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { status: "completed" },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json({
      message: "Task marked as complete",
      updatedTask,
    });
  } catch (error) {
    console.error("❌ Error marking complete:", error.message);
    res.status(500).json({ error: "Failed to mark task complete" });
  }
};


// 🧠 Analyze all tasks using Gemini and generate progress JSON
export const analyzeTasksWithAI = async (req, res) => {
  try {
    // Fetch all tasks with user details
    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ error: "No tasks found in database." });
    }

    
    const formattedTasks = tasks.map(t => ({
      title: t.title,
      assignedTo: t.assignedTo ? t.assignedTo.name : "Unassigned",
      createdBy: t.createdBy ? t.createdBy.name : "Unknown",
      status: t.status || "pending",
      deadline: t.deadline,
    }));

    // 🧠 Gemini prompt
    const prompt = `
You are a data analyst AI for a project management dashboard.
You are given task data for all team members.

Tasks:
${JSON.stringify(formattedTasks, null, 2)}

Generate clean valid JSON only (no markdown or code blocks) with the following format:

{
  "teamProgress": {
    "totalTasks": number,
    "completed": number,
    "pending": number,
    "completionRate": number
  },
  "individualProgress": [
    {
      "member": "Name",
      "totalTasks": number,
      "completed": number,
      "pending": number,
      "completionRate": number
    }
  ],
  "summaryInsights": [
    "short one-line insight 1",
    "short one-line insight 2"
  ]
}

Respond strictly in that JSON format.
`;

    
    const geminiResponse = await getGeminiResponse(prompt);

   
    let analysisJSON = {};
    try {
      const cleanResponse = geminiResponse.replace(/```json|```/g, "").trim();
      analysisJSON = JSON.parse(cleanResponse);
    } catch (err) {
      console.error("❌ Invalid JSON from Gemini:", geminiResponse);
      throw new Error("Gemini response was not valid JSON");
    }

    res.status(200).json({
      message: "AI Analysis generated successfully",
      data: analysisJSON,
    });
  } catch (error) {
    console.error("❌ Error in analyzeTasksWithAI:", error.message);
    res.status(500).json({ error: "Failed to analyze tasks with AI" });
  }
};





// 🗂️ Get all tasks with assigned member and status (for leader dashboard)
export const getAllTasksWithStatus = async (req, res) => {
  try {
    // Fetch all tasks and populate user details
    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 }); // latest first

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ message: "No tasks found in database." });
    }

    // Format clean JSON output
    const formattedTasks = tasks.map((t) => ({
      id: t._id,
      title: t.title,
      description: t.description,
      assignedTo: t.assignedTo ? t.assignedTo.name : "Unassigned",
      createdBy: t.createdBy ? t.createdBy.name : "Unknown",
      status: t.status || "pending",
      deadline: t.deadline,
      createdAt: t.createdAt,
    }));

    res.status(200).json({
      message: "All tasks fetched successfully",
      totalTasks: formattedTasks.length,
      tasks: formattedTasks,
    });
  } catch (error) {
    console.error("❌ Error fetching all tasks with status:", error.message);
    res.status(500).json({ error: "Failed to fetch all tasks" });
  }
};
