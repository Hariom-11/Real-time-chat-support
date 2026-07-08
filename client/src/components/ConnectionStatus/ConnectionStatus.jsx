import { useEffect, useState } from "react";
import socket from "../../services/socket";
import "./ConnectionStatus.css";

function ConnectionStatus() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    function onConnect() {
      setStatus("🟢 Online");
    }

    function onDisconnect() {
      setStatus("🔴 Offline");
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    if (socket.connected) {
      setStatus("🟢 Online");
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  return (
    <div className="connection-status"
      aria-live="polite"
    >
      {status}
    </div>
  );
}

export default ConnectionStatus;