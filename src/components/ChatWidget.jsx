
import { useState } from "react";
import { Link } from "react-router-dom";
const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content:
                "Hey! 👋 I'm Alpha AI, your personal PG-finding assistant. Tell me your budget, preferred location and what you're looking for. Let's find your perfect stay!",
            recommendations: []
        }
    ]);

    async function sendMessage() {
        const userMessage = message.trim();

        if (!userMessage || loading) return;

        setMessages((previous) => [
            ...previous,
            {
                role: "user",
                content: userMessage,
                recommendations: []
            }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/api/ai/chat`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        message: userMessage
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Something went wrong."
                );
            }

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: data.reply,
                    recommendations: Array.isArray(data.recommendations)
                        ? data.recommendations
                        : []
                }
            ]);

        } catch (error) {
            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        "Sorry, I couldn't connect right now. Please check whether the Alpha AI server is running and try again.",
                    recommendations: []
                }
            ]);

            console.error("Chat error:", error);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="chat-widget">

            {isOpen && (
                <div className="chat-window">

                    {/* Header */}
                    <div className="chat-header">
                        <div>
                            <h3>Alpha AI</h3>
                            <span>● Your personal PG assistant</span>
                        </div>

                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="chat-messages">

                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`chat-message-group ${msg.role}`}
                            >
                                <div
                                    className={`chat-message ${msg.role}`}
                                >
                                    {msg.content}
                                </div>

                                {/* PG recommendation cards */}
                                {msg.role === "assistant" &&
                                    msg.recommendations?.length > 0 && (

                                        <div className="ai-recommendations">

                                            {msg.recommendations.map((pg) => (
                                                <article
                                                    className="ai-pg-card"
                                                    key={pg.id}
                                                >
                                                    <Link
                                                        to={`/pg/${pg.id}`}
                                                        className="ai-pg-image-link"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        <img
                                                            src={pg.images?.[0]}
                                                            alt={pg.name}
                                                            loading="lazy"
                                                        />
                                                    </Link>

                                                    <div className="ai-pg-content">

                                                        <div className="ai-pg-top">
                                                            <div>
                                                                <h4>{pg.name}</h4>
                                                                <p>
                                                                    📍 {pg.location}
                                                                </p>
                                                            </div>

                                                            <span className="ai-pg-rating">
                                                                ★ {pg.rating}
                                                            </span>
                                                        </div>

                                                        <div className="ai-pg-tags">
                                                            <span>{pg.type}</span>
                                                            <span>{pg.sharing}</span>
                                                        </div>

                                                        <div className="ai-pg-amenities">
                                                            {pg.amenities?.slice(0, 4).map(
                                                                (amenity) => (
                                                                    <span key={amenity}>
                                                                        {amenity}
                                                                    </span>
                                                                )
                                                            )}
                                                        </div>

                                                        <div className="ai-pg-footer">
                                                            <div>
                                                                <strong>
                                                                    ₹{Number(pg.price).toLocaleString("en-IN")}
                                                                </strong>
                                                                <small>/ month</small>
                                                            </div>

                                                            <Link
                                                                to={`/pg/${pg.id}`}
                                                                className="ai-pg-view-btn"
                                                                onClick={() => setIsOpen(false)}
                                                            >
                                                                View Details →
                                                            </Link>
                                                        </div>

                                                    </div>
                                                </article>
                                            ))}

                                        </div>
                                    )}
                            </div>
                        ))}

                        {loading && (
                            <div className="chat-message assistant">
                                Thinking...
                            </div>
                        )}

                    </div>

                    {/* Input */}
                    <div className="chat-input-area">

                        <input
                            type="text"
                            placeholder="Ask Alpha AI anything..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage();
                            }}
                            disabled={loading}
                        />

                        <button
                            onClick={sendMessage}
                            disabled={loading || !message.trim()}
                            aria-label="Send message"
                        >
                            ➤
                        </button>

                    </div>

                </div>
            )}

            {/* Floating button */}
            <button
                className="chat-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "✕" : "✦ Ask Alpha AI"}
            </button>

        </div>
    );
}

export default ChatWidget;
