import { useState } from "react";
import Auth from "./Auth";
import Clients from "./Clients";
import Dashboard from "./Dashboard";
import Billing from "./Billing";
import Chat from "./chat";


function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  // IF NOT LOGGED IN
  if (!user) {
    return <Auth setUser={setUser} />;
  }

  return (
    <div style={{ display: "flex", fontFamily: "Arial" }}>
      
      {/* SIDEBAR */}
      <div style={{
        width: 220,
        background: "#0A1F44",
        color: "white",
        height: "100vh",
        padding: 20
      }}>
        <h2>ROLly</h2>
        <h3>Welcome, Accountant 👨‍💼</h3>


        <p style={{cursor:"pointer"}} onClick={() => setPage("dashboard")}>Dashboard</p>
        <p style={{cursor:"pointer"}} onClick={() => setPage("clients")}>Clients</p>
        <p style={{cursor:"pointer"}} onClick={() => setPage("billing")}>Billing</p>
        <p style={{cursor:"pointer"}} onClick={() => setPage("chat")}>Chat</p>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: 20 }}>

        {page === "dashboard" && <Dashboard />}
        {page === "clients" && <Clients />}
        {page === "billing" && <Billing />}
        {page === "chat" && <Chat />}

      </div>

    </div>
  );
}

export default App;