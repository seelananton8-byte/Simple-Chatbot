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
    <div className="container d-flex gap-2 p-2 ">
        <input
            value={inputText}
            onChange={saveInputText}
            onKeyDown={handleKeyDown}
            type="text"
            className="form-control form-control-lg flex-grow-1 rounded-3"
            placeholder="Send a message to Chatbot"
            style={{ minWidth: 0 }}
        />
        <button
            onClick={sendMessage}
            className="btn btn-outline-success px-3 ms-3"
        >
            Send
        </button>
    </div>
    )
}
export default ChatInput
