import ChatInput from "./components/ChatInput"
import ChatMessage from "./components/ChatMessage"
import { useEffect, useRef, useState } from "react"
import './index.css'

function App() {
  const [chatMessages, setChatMessages] = useState([
  {
    id: 1,
    message: 'Hello Chatbot',
    sender: 'user'
  },
  {
    id: 2,
    message: 'Hello! How can I help you?',
    sender: 'robot'
  },
])

 const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);


  return(
    <div className="container d-flex flex-column vh-100">
      <div className="flex-grow-1 overflow-auto p-3 hide-scrollbar">
        {chatMessages.map((msg) => (
          <ChatMessage
            key={msg.id}
            msg={msg}
          />
         ))}
          <div ref={bottomRef}></div>
      </div>
      <div className="p-3 mb-5">
        <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
      </div>
    </div>
  )
}
export default App