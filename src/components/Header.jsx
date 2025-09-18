import React from "react";

export default function Header({ onReset }) {
    return (
        <div className="chat-header">
            <h2>RAG Chat</h2>
            <button onClick={onReset}>Reset Session</button>
        </div>
    );
}
        