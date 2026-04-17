import { useState } from "react"

function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState('')

    const sendMessage = () => {
        const newChatMessages = [
            ...chatMessages,{
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID(),
            }
        ]
        setChatMessages(newChatMessages)

        const response = window.chatbot.getResponse(inputText)
        setChatMessages([
        ...newChatMessages,{
            message: response,
            sender: 'robot',
            id: crypto.randomUUID(),
        }
        ])

        setInputText('');
    }

    const saveInputText = (event) => {
       setInputText(event.target.value)
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            sendMessage()
        }
    }

 return(
    <div className="container input-group input-group-lg mt-4">
        <input 
            value={inputText}
            onChange={saveInputText}
            onKeyDown={handleKeyDown}
            type="text" className="form-control rounded" 
            placeholder="Send a message to Chatbot" />       
        <button 
            onClick={sendMessage}
            className="btn btn-outline-success ms-3 rounded"
        >
            Send
        </button>
    </div>
    )
}
export default ChatInput
