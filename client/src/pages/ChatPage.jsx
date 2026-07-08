
import Loader from "../components/Loader/Loader";
import ConnectionStatus from "../components/ConnectionStatus/ConnectionStatus";
import socket from "../services/socket";
import Navbar from "../components/Navbar/Navbar";
import ChatBox from "../components/ChatBox/ChatBox";
import ChatInput from "../components/ChatInput/ChatInput";
import { useState, useEffect } from "react";

function ChatPage() {
  const [loading, setLoading] = useState(true);
  const [nameInput, setNameInput] = useState("");
  const [username, setUsername] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    console.log("🔥 ChatPage Mounted");

    console.log("Socket Connected:", socket.connected);
    console.log("Socket ID:", socket.id);

    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);
    });

    socket.on("receive-message", (message) => {
      const updatedMessage = {
        ...message,
        isOwnMessage: message.senderId === socket.id,
      };

      setMessages((prevMessages) => [...prevMessages, updatedMessage]);
    });


    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => {
      socket.off("connect");
      socket.off("receive-message");
      clearTimeout(timer);
    };
  }, []);
  if (loading) {
    return <Loader />;
  }

  if (!username) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "320px",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            padding: "25px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "#fff",
          }}
        >
          <h2 style={{ textAlign: "center" }}>Join Chat</h2>

          <input
            type="text"
            placeholder="Enter Your Name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />

          <button
            onClick={() => {
              if (!nameInput.trim()) return;

              setUsername(nameInput.trim());
            }}
          >
            Join
          </button>
        </div>
      </div>
    );
  }


  return (

    <div

      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />
      <ConnectionStatus />
      <ChatBox messages={messages} />

      <ChatInput username={username} />
    </div>
  );
}

export default ChatPage;