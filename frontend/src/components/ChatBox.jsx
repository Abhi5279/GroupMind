// import React from "react";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { socket } from "../utils/socket";
// import Message from "./Message";

// function ChatBox() {
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");
//   const [username, setUsername] = useState("");
//   const [joined, setJoined] = useState(false);
//   const [loading, setLoading] = useState(false); // ⬅ Loading state for send button

//   // 🔹 Listen for messages & alerts
//   useEffect(() => {
//     socket.on("receiveMessage", (msg) => {
//       setMessages((prev) => [...prev, msg]);
//     });

//     socket.on("alert", (data) => {
//       alert(data.msg);
//     });

//     return () => {
//       socket.off("receiveMessage");
//       socket.off("alert");
//     };
//   }, []);

//   // 🔹 Join the chat (loads old messages too)
//   const joinChat = async () => {
//     if (username.trim() === "") {
//       alert("Enter your name first!");
//       return;
//     }

//     try {
//       const res = await axios.get("http://localhost:5000/api/messages");
//       setMessages(res.data);
//       setJoined(true);
//     } catch (err) {
//       console.error("Failed to load messages:", err);
//     }
//   };

//   // 🔹 Send a message
//   const sendMessage = async () => {
//     if (!text.trim() || loading) return;

//     setLoading(true); // Start loading
//     const msg = { user: username, text };

//     try {
//       const res = await axios.post("http://localhost:5000/api/messages", msg);

//       if (res.data.safe === false) {
//         alert("⚠ " + res.data.reason);
//         setText("");
//         setLoading(false);
//         return;
//       }

//       setText("");
//     } catch (err) {
//       console.error("Message send failed:", err);
//     } finally {
//       setLoading(false); // Stop loading
//     }
//   };

//   // 🔹 Join screen
//   if (!joined) {
//     return (
//       <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
//         <div className="card shadow-lg p-4" style={{ width: "24rem" }}>
//           <h3 className="text-center mb-3">Join the Chat Room</h3>
//           <input
//             type="text"
//             className="form-control mb-3"
//             placeholder="Enter your name..."
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && joinChat()}
//           />
//           <button onClick={joinChat} className="btn btn-primary w-100">
//             Join Chat
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // 🔹 Chat screen
//   return (
//     <div className="container py-4">
//       <div className="card shadow-lg mx-auto" style={{ maxWidth: "600px" }}>
//         <div className="card-header bg-primary text-white d-flex justify-content-between">
//           <h5 className="mb-0">👋 Welcome, {username}</h5>
//         </div>

//         <div className="card-body bg-light overflow-auto" style={{ height: "400px" }}>
//           {messages.map((msg, idx) => (
//             <Message key={idx} msg={msg} currentUser={username} />
//           ))}
//         </div>

//         <div className="card-footer d-flex">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Type a message..."
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//             disabled={loading} // Disable typing when sending
//           />
//           <button
//             onClick={sendMessage}
//             className="btn btn-success ms-2 px-4 d-flex align-items-center justify-content-center"
//             disabled={loading}
//           >
//             {loading ? (
//               <>
//                 <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                 Sending...
//               </>
//             ) : (
//               "Send"
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ChatBox;



// // ChatBox.jsx
// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import { socket } from "../utils/socket"; // ensure this actually exports `socket`
// import Message from "./Message";

// function ChatBox() {
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");
//   const [username, setUsername] = useState("");
//   const [joined, setJoined] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const scrollRef = useRef(null);

//   const storedName = localStorage.getItem("name");

//   useEffect(() => {
//     // debug connection
//     console.log("Socket connected?", socket && socket.connected);

//     const onReceive = (msg) => {
//       console.log("Socket receiveMessage:", msg);
//       setMessages((prev) => [...prev, msg]);
//     };
//     const onAlert = (data) => {
//       console.log("Socket alert:", data);
//       alert(data.msg);
//     };

//     socket.on("receiveMessage", onReceive);
//     socket.on("alert", onAlert);

//     return () => {
//       socket.off("receiveMessage", onReceive);
//       socket.off("alert", onAlert);
//     };
//   }, []);

//   useEffect(() => {
//     // auto-scroll to bottom when messages change
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [messages]);

//   const joinChat = async () => {
//     if (username.trim() === "") {
//       alert("Enter your name first!");
//       return;
//     }

//     try {
//       const res = await axios.get("http://localhost:5000/api/messages");
//       // expecting res.data to be an array of messages; adapt if different
//       setMessages(res.data || []);
//       setJoined(true);

//       // optionally notify server via socket that this user joined (useful server-side)
//       if (socket && socket.connected) {
//         socket.emit("join", { user: username });
//       }
//     } catch (err) {
//       console.error("Failed to load messages:", err);
//       alert("Failed to load messages from server. Check server / CORS / network.");
//     }
//   };

//   const sendMessage = async () => {
//     if (!text.trim() || loading) return;

//     setLoading(true);
//     const msg = { user: username, text };

//     try {
//       // 1) POST to REST API (your server might save & broadcast)
//       const res = await axios.post("http://localhost:5000/api/messages", msg);

//       // If server returns a saved message object (with id/timestamp) prefer that
//       const saved = res.data && res.data.message ? res.data.message : null;

//       // If server flagged unsafe, show alert and do not append
//       if (res.data && res.data.safe === false) {
//         alert("⚠ " + res.data.reason);
//         setText("");
//         setLoading(false);
//         return;
//       }

//       // 2) Optimistic local update: append either the server-returned message or the sent msg
//       const toAppend = saved || { ...msg, _optimistic: true, createdAt: new Date().toISOString() };
//       setMessages((prev) => [...prev, toAppend]);

//       // 3) Emit via socket in case server relies on socket input (idempotent if server ignores)
//       if (socket && socket.connected) {
//         try {
//           socket.emit("sendMessage", toAppend);
//         } catch (emitErr) {
//           console.warn("Socket emit failed:", emitErr);
//         }
//       } else {
//         console.warn("Socket not connected - server may not push message to other clients");
//       }

//       setText("");
//     } catch (err) {
//       console.error("Message send failed:", err);
//       alert("Failed to send message. Check network/server.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* Floating Chat Button */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="fixed bottom-6 right-6 bg-[#008080] text-white text-2xl w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 z-50"
//       >
//         💬
//       </button>

//       {/* Popup Chat Window */}
//       {open && (
//         <div className="fixed bottom-24 right-6 w-80 md:w-96 bg-[#F9F9F9] rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 animate-fadeIn">
//           {/* Header */}
//           <div className="bg-[#008080] text-white px-4 py-3 flex justify-between items-center">
//             <h5 className="font-semibold text-lg">{joined ? `👋 ${username}` : "💬 Chat Room"}</h5>
//             <button onClick={() => setOpen(false)} className="text-white text-lg font-bold hover:opacity-80">
//               ✖
//             </button>
//           </div>

//           {/* Join Screen */}
//           {!joined ? (
//             <div className="flex flex-col items-center p-4 space-y-3">
//               <input
//                 type="text"
//                 className="w-full border border-gray-300 rounded-lg px-3 py-2 text-[#2F4F4F] focus:outline-none focus:ring-2 focus:ring-[#008080]"
//                 placeholder="Enter your name..."
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && joinChat()}
//               />
//               <button
//                 onClick={joinChat}
//                 className="w-full bg-[#FF7F50] text-white rounded-lg py-2 font-semibold hover:bg-[#ff9770] transition-colors duration-200"
//               >
//                 Join Chat
//               </button>
//             </div>
//           ) : (
//             <>
//               {/* Messages */}
//               <div ref={scrollRef} className="flex-1 overflow-y-auto bg-[#F9F9F9] p-4 space-y-3">
//                 {messages.map((msg, idx) => (
//                   <div
//                     key={idx}
//                     className={`max-w-[75%] px-4 py-2 rounded-xl text-white text-sm break-words ${
//                       msg.user === username ? "bg-[#FF7F50] self-end ml-auto" : "bg-[#008080] self-start mr-auto"
//                     }`}
//                   >
//                     <strong className="block text-xs opacity-90">{msg.user}</strong>
//                     {msg.text}
//                   </div>
//                 ))}
//               </div>

//               {/* Input */}
//               <div className="flex items-center border-t border-gray-200 bg-white px-3 py-2">
//                 <input
//                   type="text"
//                   className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm text-[#2F4F4F] focus:outline-none focus:ring-2 focus:ring-[#008080]"
//                   placeholder="Type a message..."
//                   value={text}
//                   onChange={(e) => setText(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                   disabled={loading}
//                 />
//                 <button
//                   onClick={sendMessage}
//                   disabled={loading}
//                   className={`ml-2 px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center ${
//                     loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#FF7F50] hover:bg-[#ff9770]"
//                   } transition-colors duration-200`}
//                 >
//                   {loading ? (
//                     <>
//                       <span className="animate-spin border-2 border-t-transparent border-white rounded-full w-4 h-4 mr-2"></span>
//                       Sending...
//                     </>
//                   ) : (
//                     "Send"
//                   )}
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       )}
//     </>
//   );
// }

// export default ChatBox;




import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import  socket  from "../utils/socket.js"; 
import Message from "./Message.jsx";

function ChatBox() {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [username, setUsername] = useState("");
    const [joined, setJoined] = useState(false);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const scrollRef = useRef(null);

    // ✅ Auto join if name is stored in localStorage
    useEffect(() => {
        const storedName = localStorage.getItem("name");
        if (storedName) {
            setUsername(storedName);
            autoJoinChat(storedName);
        }
    }, []);

    // Socket listeners
    useEffect(() => {
        console.log("Socket connected?", socket && socket.connected);

        const onReceive = (msg) => {
            console.log("Socket receiveMessage:", msg);
            setMessages((prev) => [...prev, msg]);
        };
        const onAlert = (data) => {
            console.log("Socket alert:", data);
            alert(data.msg);
        };

        socket.on("receiveMessage", onReceive);
        socket.on("alert", onAlert);

        return () => {
            socket.off("receiveMessage", onReceive);
            socket.off("alert", onAlert);
        };
    }, []);

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    // ✅ Regular join (manual)
    const joinChat = async () => {
        if (username.trim() === "") {
            alert("Enter your name first!");
            return;
        }
        localStorage.setItem("name", username);
        await fetchMessagesAndJoin(username);
    };

    // ✅ Auto join (if localstorage has name)
    const autoJoinChat = async (name) => {
        await fetchMessagesAndJoin(name);
    };

    const fetchMessagesAndJoin = async (name) => {
        try {
            const res = await axios.get("http://localhost:5000/api/messages");
            setMessages(res.data || []);
            setJoined(true);

            if (socket && socket.connected) {
                socket.emit("join", { user: name });
            }
        } catch (err) {
            console.error("Failed to load messages:", err);
            alert("Failed to load messages from server. Check server / CORS / network.");
        }
    };

    const sendMessage = async () => {
        if (!text.trim() || loading) return;

        setLoading(true);
        const msg = { user: username, text };

        try {
            const res = await axios.post("http://localhost:5000/api/messages", msg);
            const saved = res.data?.message || null;

            if (res.data && res.data.safe === false) {
                alert("⚠ " + res.data.reason);
                setText("");
                setLoading(false);
                return;
            }

            const toAppend = saved || { ...msg, _optimistic: true, createdAt: new Date().toISOString() };
            setMessages((prev) => [...prev, toAppend]);

            if (socket && socket.connected) {
                socket.emit("sendMessage", toAppend);
            }

            setText("");
        } catch (err) {
            console.error("Message send failed:", err);
            alert("Failed to send message. Check network/server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Floating Chat Button */}
            <button
                onClick={() => setOpen(!open)}
                className="fixed bottom-6 right-6 bg-[#008080] text-white text-2xl w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 z-50"
            >
                💬
            </button>

            {/* Popup Chat Window */}
            {open && (
                <div className="fixed bottom-24 right-6 w-80 md:w-96 h-[480px] bg-[#F9F9F9] rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 animate-fadeIn">
                    {/* Header */}
                    <div className="bg-[#008080] text-white px-4 py-3 flex justify-between items-center">
                        <h5 className="font-semibold text-lg">{joined ? `👋 ${username}` : "💬 Chat Room"}</h5>
                        <button onClick={() => setOpen(false)} className="text-white text-lg font-bold hover:opacity-80">
                            ✖
                        </button>
                    </div>

                    {/* Join Screen */}
                    {!joined ? (
                        <div className="flex flex-col items-center justify-center p-4 space-y-3 flex-1">
                            <input
                                type="text"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-[#2F4F4F] focus:outline-none focus:ring-2 focus:ring-[#008080]"
                                placeholder="Enter your name..."
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && joinChat()}
                            />
                            <button
                                onClick={joinChat}
                                className="w-full bg-[#FF7F50] text-white rounded-lg py-2 font-semibold hover:bg-[#ff9770] transition-colors duration-200"
                            >
                                Join Chat
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Messages */}
                            <div
                                ref={scrollRef}
                                className="flex-1 overflow-y-auto bg-[#F9F9F9] p-4 space-y-3 h-[360px]"
                            >
                                {messages.map((msg, idx) => (
                                    <div
                                        key={idx}
                                        className={`max-w-[75%] px-4 py-2 rounded-xl text-white text-sm wrap-break-word ${msg.user === username
                                                ? "bg-[#FF7F50] self-end ml-auto"
                                                : "bg-[#008080] self-start mr-auto"
                                            }`}
                                    >
                                        <strong className="block text-xs opacity-90">{msg.user}</strong>
                                        {msg.text}
                                    </div>
                                ))}
                            </div>

                            {/* Input */}
                            <div className="flex items-center border-t border-gray-200 bg-white px-3 py-2">
                                <input
                                    type="text"
                                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm text-[#2F4F4F] focus:outline-none focus:ring-2 focus:ring-[#008080]"
                                    placeholder="Type a message..."
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                    disabled={loading}
                                />
                                <button
                                    onClick={sendMessage}
                                    disabled={loading}
                                    className={`ml-2 px-4 py-2 rounded-lg text-white font-medium flex items-center justify-center ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#FF7F50] hover:bg-[#ff9770]"
                                        } transition-colors duration-200`}
                                >
                                    {loading ? (
                                        <>
                                            <span className="animate-spin border-2 border-t-transparent border-white rounded-full w-4 h-4 mr-2"></span>
                                            Sending...
                                        </>
                                    ) : (
                                        "Send"
                                    )}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </>
    );
}

export default ChatBox;



