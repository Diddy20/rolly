import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

import Auth from "./Auth";
import Clients from "./Clients";
import Dashboard from "./Dashboard";
import Billing from "./Billing";
import Chat from "./chat";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  // AUTO LOGIN 🔥
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  if (!user) {
    return <Auth setUser={setUser} />;
  }

  return (
    <div style={{ display: "flex", fontFamily: "Arial" }}>
      
      {/* SIDEBAR */}
      <div style={{
        width: 240,
        background: "#111827",
        color: "white",
        height: "100vh",
        padding: 20
      }}>
        <h2 style={{ marginBottom: 30 }}>ROLly</h2>

        <p style={nav} onClick={() => setPage("dashboard")}>📊 Dashboard</p>
        <p style={nav} onClick={() => setPage("clients")}>👥 Clients</p>
        <p style={nav} onClick={() => setPage("billing")}>💳 Billing</p>
        <p style={nav} onClick={() => setPage("chat")}>💬 Chat</p>
      </div>

      {/* MAIN */}
      <div style={{
        flex: 1,
        padding: 30,
        background: "#F3F4F6",
        minHeight: "100vh"
      }}>
        <div style={{
          background: "white",
          padding: 15,
          marginBottom: 20,
          borderRadius: 10
        }}>
          <h3>Welcome, Accountant 👨‍💼</h3>
        </div>

        {page === "dashboard" && <Dashboard />}
        {page === "clients" && <Clients />}
        {page === "billing" && <Billing />}
        {page === "chat" && <Chat />}
      </div>
    </div>
  );
}

const nav = {
  cursor: "pointer",
  padding: "10px 0",
  borderBottom: "1px solid #374151"
};

export default App;