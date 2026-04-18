// function ChatMessage({ msg }) {
//   const isRobot = msg?.sender === "robot";

//   return (
//     <div className="container w-100 mt-2 px-2">
//       <div className={`d-flex ${isRobot ? "justify-content-start" : "justify-content-end"}`}>
        
//         <div className="d-flex align-items-center gap-2 p-2 rounded bg-light"  style={{ maxWidth: "70%" }}>
//           {isRobot && (
//             <img
//               src="/robot.png"
//               alt="robot"
//               className="rounded-circle"
//               width="40"
//               height="40"
//             />
//           )}
//           <p className={`mb-0 ${isRobot ? "ms-2" : "me-2"}`}>{msg.message}</p>
//           {!isRobot && (
//             <img
//               src="/user.png"
//               alt="user"
//               className="rounded-circle"
//               width="40"
//               height="40"
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
// export default ChatMessage
function ChatMessage({ msg }) {
  const isRobot = msg?.sender === "robot";

  return (
    <div className="container w-100 mt-2 px-2">
      <div className={`d-flex align-items-end ${ isRobot ? "justify-content-start" : "justify-content-end" }`}
      >
        {isRobot && (
          <img
            src="/robot.png"
            alt="robot"
            className="rounded-circle"
            width="45"
            height="45"
          />
        )}
        <div className="mx-2 p-3 rounded bg-light" style={{ maxWidth: "70%" }}>
          <p className="mb-0">{msg.message}</p>
        </div>
        {!isRobot && (
          <img
            src="/user.png"
            alt="user"
            className="rounded-circle"
            width="45"
            height="45"
          />
        )}

      </div>
    </div>
  )
}
export default ChatMessage