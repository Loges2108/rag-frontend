import React, { useEffect, useRef } from "react";

export default function ChatMessages({ messages, loading }) {
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="chat-messages">
            {messages.map((msg, idx) => (
                <React.Fragment key={idx}>
                    {msg.user && <div className="chat-message user-message">{msg.user}</div>}
                    {msg.bot && <div className="chat-message bot-message">{msg.bot}</div>}
                </React.Fragment>
            ))}
            {loading && <div className="chat-message bot-message">Typing...</div>}
            <div ref={messagesEndRef} />
        </div>
    );
}
