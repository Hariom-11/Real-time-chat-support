import { useEffect, useRef } from "react";
import "./ChatBox.css";
import ChatMessage from "../ChatMessage/ChatMessage";

function ChatBox({ messages }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <section
      className="chat-box"
      aria-label="Chat Messages"
    >
      {messages.length === 0 ? (
        <div className="empty-state">
          <h3>No Messages Found</h3>
          <p>Start a conversation by sending your first message.</p>
        </div>
      ) : (
        messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            sender={msg.sender}
            message={msg.message}
            time={msg.time}
            isOwnMessage={msg.isOwnMessage}
          />
        ))
      )}

      <div ref={bottomRef}></div>
    </section>
  );
}

export default ChatBox;