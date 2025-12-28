import React, { useState } from "react";
import axios from "axios";
import "./Chatbot.css";
import Header from "../Header";



const Chatbot = () => {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMessage = { role: "user", content: input };
        setMessages([...messages, userMessage]);

        try {
            console.log("Sending message:", input);
            const response = await axios.post("http://127.0.0.1:8000/chat", { message: input });

            console.log("Response received:", response.data);
            if (response.data.reply) {
                const botMessage = { role: "assistant", content: response.data.reply };
                setMessages([...messages, userMessage, botMessage]);
            } else {
                console.error("Unexpected response format:", response);
            }
        } catch (error) {
            console.error("Error fetching response:", error);
        }

        setInput("");
    };


    const handleEnterbutton = (event)=>{
        if(event.key === "Enter")
        {
            sendMessage();
        }
    }
    return (
    <div>
        <img src={require('./images/AI.png')} className="AI-text" ></img>
        <Header />
        <div className="chatbot-container">
            
            <div className="chatbox">
                {messages.map((msg, index) => (
                    <p key={index} className={msg.role}>{msg.content}</p>
                ))}
            </div>
            
        </div>
        
        <div className="chatbot-input-main" >
        <div className="input-container">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about jewelry..."
                    onKeyDown={handleEnterbutton}
                    className="chatbot-input"
                />
                <button onClick={sendMessage}>Send</button>
            </div>
        </div>
        
        
    </div>
        
    );
};

export default Chatbot;
