import { useState } from "react";
import DOMPurify from "dompurify";
import socket from "../../services/socket";
import { logAnalytics } from "../../utils/analytics";
import "./ChatInput.css";

function ChatInput({ username }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function handleSend() {
    // Validation
    if (!input.trim()) {
      setError("Message cannot be empty.");
      return;
    }

    // Create Message Object
    const newMessage = {
      id: crypto.randomUUID(),
      sender: username,
      message: DOMPurify.sanitize(input),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Send message to server
    socket.emit("send-message", newMessage);

    // Analytics
    logAnalytics("User interacted with Real-Time Chat Support");

    // Reset input
    setInput("");
    setError("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSend();
    }
  }

  return (
    <div className="chat-input">
      <input
        type="text"
        placeholder="Type your message..."
        value={input}
        aria-label="Chat Message"
        aria-invalid={error ? "true" : "false"}
        onChange={(e) => {
          setInput(e.target.value);

          // Remove error while typing
          if (error) {
            setError("");
          }
        }}
        onKeyDown={handleKeyDown}
        style={{
          border: error ? "2px solid red" : "1px solid #ccc",
        }}
      />

      {error && (
        <p
          role="alert"
          style={{
            color: "red",
            fontSize: "13px",
            marginTop: "6px",
          }}
        >
          {error}
        </p>
      )}

      <button
        onClick={handleSend}
        aria-label="Send Message"
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;