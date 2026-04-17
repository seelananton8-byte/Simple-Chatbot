import ChatInput from "./components/ChatInput"
import ChatMessage from "./components/ChatMessage"
import { useState } from "react"

function App() {
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric"
  })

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
  {
    id: 3,
    message: 'Can you get me todays date?',
    sender: 'user'
  },
  {
    id: 4,
    message: `Today is ${today}`,
    sender: 'robot'
  },
])

  return(
    <>
    <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
    {chatMessages.map((msg) => (
          <ChatMessage
            key={msg.id}
            msg={msg}
          />
        ))}
    </>
  )
}
export default App