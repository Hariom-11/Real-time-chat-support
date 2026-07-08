import "./ChatMessage.css";

function ChatMessage({
  sender,
  message,
  time,
  isOwnMessage,
}) {
  return (
    <div
      className={`message ${isOwnMessage ? "own-message" : ""
        }`}
    >
      <h4>{sender}</h4>

      <p>{message}</p>

      <span>{time}</span>
    </div>
  );
}

export default ChatMessage;