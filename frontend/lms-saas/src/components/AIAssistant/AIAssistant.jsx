import { useEffect, useRef, useState } from "react";
import { Bot, Loader2, Minimize2, Send, X } from "lucide-react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import "./AIAssistant.css";

function AIAssistant() {
  const { user, loading: authLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "ai",
      text: "Hi! I'm your LearnSmart AI Tutor. Ask me about your enrolled courses, lessons, or a learning topic.",
    },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (customMessage) => {
    const trimmedMessage = (customMessage ?? message).trim();
    if (!trimmedMessage || loading) return;

    setMessages((previous) => [
      ...previous,
      { id: `user-${Date.now()}`, sender: "user", text: trimmedMessage },
    ]);
    setMessage("");
    setLoading(true);

    try {
      // The shared Axios client attaches the JWT from the current login session.
      const response = await api.post("/ai/chat", { message: trimmedMessage });
      setMessages((previous) => [
        ...previous,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: response.data?.message || "I couldn't generate an answer. Please try again.",
        },
      ]);
    } catch (error) {
      console.error("AI Tutor request failed:", error);
      const status = error.response?.status;
      const errorText = status === 401
        ? "Your session has expired. Please sign in again."
        : error.response?.data?.message || "I couldn't reach the AI service. Please try again.";

      setMessages((previous) => [
        ...previous,
        { id: `error-${Date.now()}`, sender: "ai", text: errorText },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  if (authLoading || !user) return null;

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="ai-floating-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open LearnSmart AI Tutor"
          aria-expanded={isOpen}
          aria-controls="learnsmart-ai-panel"
        >
          <Bot size={27} />
          <span className="ai-online-dot" />
        </button>
      )}

      {isOpen && (
        <section
          className="ai-assistant-container"
          id="learnsmart-ai-panel"
          role="dialog"
          aria-label="LearnSmart AI Tutor"
          aria-modal="false"
        >
          <header className="ai-header">
            <div className="ai-header-info">
              <div className="ai-icon"><Bot size={22} /></div>
              <div>
                <h3>LearnSmart AI Tutor</h3>
                <span><span className="status-dot" />Course-aware learning assistant</span>
              </div>
            </div>
            <div className="ai-header-actions">
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Minimize AI Tutor">
                <Minimize2 size={18} />
              </button>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close AI Tutor">
                <X size={19} />
              </button>
            </div>
          </header>

          <div className="ai-messages" aria-live="polite" aria-relevant="additions">
            {messages.map((item) => (
              <div
                key={item.id}
                className={`ai-message-row ${item.sender === "user" ? "user-row" : "ai-row"}`}
              >
                {item.sender === "ai" && (
                  <div className="message-avatar"><Bot size={16} /></div>
                )}
                <div className={`ai-message ${item.sender === "user" ? "user-message" : "assistant-message"}`}>
                  {item.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="ai-message-row ai-row">
                <div className="message-avatar"><Bot size={16} /></div>
                <div className="ai-message assistant-message ai-loading">
                  <Loader2 size={16} className="ai-loading-icon" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="ai-suggestions">
            <button type="button" disabled={loading} onClick={() => handleSend("Explain the lessons in my enrolled courses.")}>
              Explain my lessons
            </button>
            <button type="button" disabled={loading} onClick={() => handleSend("What courses am I enrolled in?")}>
              My courses
            </button>
            <button type="button" disabled={loading} onClick={() => handleSend("Explain JavaScript promises with a simple example.")}>
              Explain a topic
            </button>
          </div>

          <form
            className="ai-input-area"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your course or a learning topic..."
              rows={1}
              maxLength={2000}
              disabled={loading}
              aria-label="Message the AI Tutor"
            />
            <button
              type="submit"
              className="ai-send-button"
              disabled={!message.trim() || loading}
              aria-label="Send message"
            >
              {loading ? <Loader2 size={18} className="ai-loading-icon" /> : <Send size={18} />}
            </button>
          </form>

          <footer className="ai-footer">
            AI can make mistakes. Verify important course information with your instructor.
          </footer>
        </section>
      )}
    </>
  );
}

export default AIAssistant;
