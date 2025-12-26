import React, {useState} from "react";

type Message = { role: string; text: string };

const ChatWindow: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { role: "user", text: "What is the annual leave policy?" },
        { role: "assistant", text: "Our annual leave policy entitles employees to 20 days of paid leave per year." },
        { role: "user", text: "How can I apply for leave?" },
        { role: "assistant", text: "You can apply for leave by submitting the request through our HR portal." }
    ]);

    const [inputValue, setInputValue] = useState('');

    const inputMessageHandler = () => {
        if(!inputValue.trim()) return;
        setMessages([...messages, {role: 'user', text: inputValue}]);
        setInputValue('');
    }
    return (
        <div className="card">
            <h2>Let's Chat</h2>
            <div className="chat-window">
                {messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.role}`}>
                        {msg.text}
                    </div>
                ))}
            </div>
            <div className="chat-input">
              <input
              type="text"
              placeholder="Type your message..."
              value = {inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              />
              <button onClick={inputMessageHandler}>Send Message</button>
            </div>
        </div>
    );
}

export default ChatWindow;