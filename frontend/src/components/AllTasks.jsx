import React, { useEffect, useState } from "react";
import axios from "axios";

const PALETTE = {
  background: "#F9F9F9",
  text: "#2F4F4F",
  primary: "#008080",
  accent: "#FF7F50",
};

const AllTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/tasks/all");
        setTasks(res.data.tasks);
      } catch (error) {
        console.error("❌ Error fetching all tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40 text-lg" style={{ color: PALETTE.primary }}>
        Loading tasks...
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-6">
        No tasks found in database.
      </div>
    );
  }

  return (
    <div
      className="p-6 rounded-xl shadow-xl"
      style={{
        backgroundColor: "white",
        color: PALETTE.text,
      }}
    >
      <h2
        className="text-2xl font-bold mb-4 text-center"
        style={{ color: PALETTE.primary }}
      >
        📋 All Tasks Overview
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead>
            <tr style={{ backgroundColor: PALETTE.primary, color: "white" }}>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Assigned To</th>
              <th className="px-4 py-2 text-left">Created By</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr
                key={task.id}
                className="border-b hover:bg-gray-50 transition-all"
              >
                <td className="px-4 py-2 font-medium">{task.title}</td>
                <td className="px-4 py-2">
                  {task.assignedTo || "Unassigned"}
                </td>
                <td className="px-4 py-2">
                  {task.createdBy || "Unknown"}
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      task.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {task.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  {task.deadline
                    ? new Date(task.deadline).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTasks;
