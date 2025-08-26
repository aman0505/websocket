import { useEffect, useState } from "react";
import { io } from "socket.io-client";

function App() {
  const [text, setText] = useState("");
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io("http://localhost:8090");
    setSocket(newSocket);

    newSocket.on("connect", () => {
      console.log("✅ Connected:", newSocket.id);
    });

    newSocket.on("disconnect", () => {
      console.log("❌ Disconnected");
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    if (socket) {
      socket.emit("keyPressed", { text: value, clientId: socket.id });
    }
  };

  return (
    <div>
      <h2>Live Typing Demo</h2>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Start typing..."
      />
    </div>
  );
}

export default App;
