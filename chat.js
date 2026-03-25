import { db } from "./firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
      setMessages(snapshot.docs.map(doc => doc.data()));
    });
    return () => unsub();
  }, []);

  const send = async () => {
    if (!text) return;
    await addDoc(collection(db, "messages"), {
      text,
      createdAt: new Date()
    });
    setText("");
  };

  return (
    <div>

      <h1>Chat</h1>

      <div style={chatBox}>
        {messages.map((m, i) => (
          <div key={i} style={message}>
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", marginTop: 10 }}>
        <input
          value={text}
          onChange={(e)=>setText(e.target.value)}
          style={input}
          placeholder="Type message..."
        />
        <button onClick={send} style={btn}>Send</button>
      </div>

    </div>
  );
}

const chatBox = {
  background: "white",
  height: 300,
  overflowY: "scroll",
  padding: 10,
  borderRadius: 10
};

const message = {
  background: "#2563EB",
  color: "white",
  padding: 8,
  marginBottom: 5,
  borderRadius: 5,
  width: "fit-content"
};

const input = {
  flex: 1,
  padding: 10,
  borderRadius: 5,
  border: "1px solid #ccc"
};

const btn = {
  marginLeft: 10,
  padding: "10px 15px",
  background: "#2563EB",
  color: "white",
  border: "none",
  borderRadius: 5
};