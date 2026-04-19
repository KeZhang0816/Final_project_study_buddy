import { useState, useRef, useEffect } from "react";
import { sendMessage } from "./api";
import "./App.css";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);
  const [mode, setMode] = useState("explain");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, loading]);

  const handleSend = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setError("");

    try {
      console.log("🚀 Starting message send...");
      const res = await sendMessage(message, history, mode);

      console.log("✅ Response received:", res);

      if (res.response) {
        const newHistory = [
          ...history,
          { user: message, ai: res.response },
        ];
        setHistory(newHistory);
        setMessage("");
      } else {
        console.error("⚠️ No response field in data:", res);
        setError("Failed to get response from AI - no response field");
      }
    } catch (err) {
      console.error("❌ Error in handleSend:", err);
      const errorMsg = err.message || "Network error";
      setError("Error: " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    setHistory([]);
    setMessage("");
    setError("");
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-content">
          <h1>📚 Study Buddy AI</h1>
          <p>Learn smarter with AI-powered explanations and quizzes</p>
        </div>
        <button className="clear-btn" onClick={handleClear}>Clear Chat</button>
      </div>

      <div className="mode-selector">
        <label>Learning Mode:</label>
        <select
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setHistory([]);
            setMessage("");
          }}
          disabled={loading}
        >
          <option value="explain">💡 Explain Mode</option>
          <option value="quiz">❓ Quiz Mode</option>
        </select>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      <div className="chat-messages">
        {history.length === 0 && (
          <div className="welcome-message">
            <h2>Welcome to Study Buddy! 👋</h2>
            <p>Choose a mode above and start asking questions or begin a quiz.</p>
            <p className="mode-hint">
              {mode === "explain"
                ? "📖 I'll explain concepts clearly with examples"
                : "📝 I'll ask you questions to test your knowledge"}
            </p>
          </div>
        )}

        {history.map((h, i) => (
          <div key={i} className="message-group">
            <div className="message user-message">
              <div className="message-content">
                {h.user}
              </div>
            </div>

            <div className="message ai-message">
              <div className="message-content">
                {h.ai}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-group">
            <div className="message ai-message">
              <div className="message-content loading">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      <div className="input-area">
        <textarea
          className="message-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message here... (Press Enter to send)"
          disabled={loading}
          rows="3"
        />
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={loading || !message.trim()}
        >
          {loading ? "⏳ Thinking..." : "Send ➤"}
        </button>
      </div>
    </div>
  );
}