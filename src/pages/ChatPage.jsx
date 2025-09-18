import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import ChatMessages from "../components/ChatMessages";
import ChatInput from "../components/ChatInput";
import { createSession, sendMessage, resetSession } from "../api/api";

export default function ChatPage() {
    const [sessionId, setSessionId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        initSession();
    }, []);

    const initSession = async () => {
        const id = await createSession();
        setSessionId(id);
        setMessages([]);
    };

    const handleSend = async () => {
        if (!input.trim() || !sessionId) return;
        const userMessage = input.trim();
        setMessages((prev) => [...prev, { user: userMessage, bot: "" }]);
        setInput("");
        setLoading(true);

        try {
            const reply = await sendMessage(sessionId, userMessage);

            // Typed-out effect
            let botText = "";
            const interval = setInterval(() => {
                botText += reply[botText.length] || "";
                setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1].bot = botText;
                    return updated;
                });
                if (botText.length === reply.length) clearInterval(interval);
            }, 20);
        } catch (err) {
            console.error(err);
            alert("Failed to get response");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = async () => {
        if (!sessionId) return;
        await resetSession(sessionId);
        initSession();
    };

    return (
        <div className="chat-container">
            <Header onReset={handleReset} />
            <ChatMessages messages={messages} loading={loading} />
            <ChatInput value={input} onChange={setInput} onSend={handleSend} disabled={loading} />
        </div>
    );
}
