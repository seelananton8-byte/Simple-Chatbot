function ChatMessage({ msg }) {
  const isRobot = msg.sender === "robot";

  return (
    <div className="container mt-3">
      <div className={`d-flex ${isRobot ? "justify-content-start" : "justify-content-end"}`}>
        
        <div className="d-flex align-items-center gap-2 p-2 rounded bg-light">
          {isRobot && (
            <img
              src="/robot.png"
              alt="robot"
              className="rounded-circle"
              width="40"
              height="40"
            />
          )}
       <p className="mb-0">{msg.message}</p>
          {!isRobot && (
            <img
              src="/user.png"
              alt="user"
              className="rounded-circle"
              width="40"
              height="40"
            />
          )}
        </div>
      </div>
    </div>
  )
}
export default ChatMessage