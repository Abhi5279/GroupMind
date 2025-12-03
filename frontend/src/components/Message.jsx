// function Message({ msg, currentUser }) {
//   const isMine = msg.user === currentUser;

//   return (
//     <div
//       className={`flex ${
//         isMine ? "justify-end" : "justify-start"
//       } mb-3 px-2`}
//     >
//       <div
//         className={`p-3 rounded-2xl shadow-sm max-w-[70%] break-words ${
//           isMine
//             ? "bg-blue-600 text-white rounded-br-none"
//             : "bg-gray-100 text-gray-900 border border-gray-200 rounded-bl-none"
//         }`}
//       >
//         <strong className="block text-sm mb-1 opacity-90">{msg.user}</strong>
//         <p className="text-base mb-1 leading-snug">{msg.text}</p>
//         <small
//           className={`text-xs ${
//             isMine ? "text-blue-100" : "text-gray-500"
//           } block text-right`}
//         >
//           {msg.time}
//         </small>
//       </div>
//     </div>
//   );
// }

// export default Message;


import React from "react";

function Message({ msg, currentUser }) {
  // Determine if this message belongs to the current user
  const isMine = msg.username === currentUser;

  return (
    <div
      className={`flex ${
        isMine ? "justify-end" : "justify-start"
      } mb-3 px-2`}
    >
      <div
        className={`p-3 rounded-2xl shadow-sm max-w-[70%] break-words ${
          isMine
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-gray-100 text-gray-900 border border-gray-200 rounded-bl-none"
        }`}
      >
        {/* Sender name */}
        <strong className="block text-sm mb-1 opacity-90">
          {msg.username}
        </strong>

        {/* Message text */}
        <p className="text-base mb-1 leading-snug">{msg.text}</p>

        {/* Message time */}
        <small
          className={`text-xs ${
            isMine ? "text-blue-100" : "text-gray-500"
          } block text-right`}
        >
          {msg.time}
        </small>
      </div>
    </div>
  );
}

export default Message;
