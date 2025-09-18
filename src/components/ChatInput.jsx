import React from "react";

export default function ChatInput({ value, onChange, onSend, disabled }) {
    const handleKeyDown = (e) => {
        if (e.key === "Enter") onSend();
    };

    return (
        <div className="chat-input">
            <input
                type="text"
                placeholder="Type your message..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={disabled}
            />
            <button onClick={onSend} disabled={disabled}>
                Send
            </button>
        </div>
    );
}
