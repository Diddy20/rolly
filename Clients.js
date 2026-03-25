import { db } from "./firebase";
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useState, useEffect } from "react";

export default function Clients() {
  const [name, setName] = useState("");
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  const [aiInput, setAiInput] = useState("");
  const [aiReply, setAiReply] = useState("");

  // FETCH CLIENTS
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "clients"), (snapshot) => {
      setClients(snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })));
    });
    return () => unsub();
  }, []);

  // ADD
  const addClient = async () => {
    if (!name.trim()) return;

    await addDoc(collection(db, "clients"), {
      name,
      status: "Active"
    });

    setName("");
  };

  // DELETE
  const deleteClient = async (id) => {
    const confirmDelete = window.confirm("Delete this client?");
    if (!confirmDelete) return;

    await deleteDoc(doc(db, "clients", id));
  };

  // EDIT SAVE
  const saveEdit = async (id) => {
    if (!editingName.trim()) return;

    await updateDoc(doc(db, "clients", id), {
      name: editingName
    });

    setEditingId(null);
    setEditingName("");
  };

  // FILTER
  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🤖 SIMPLE AI (DEMO)
  const askAI = () => {
    if (!aiInput) return;

    if (aiInput.toLowerCase().includes("tax")) {
      setAiReply("Tip: Always track expenses for tax deductions.");
    } else if (aiInput.toLowerCase().includes("income")) {
      setAiReply("Suggestion: Monitor monthly income trends.");
    } else {
      setAiReply("AI: Please consult your accountant for detailed advice.");
    }
  };

  return (
    <div style={{
      padding: 20,
      background: dark ? "#111827" : "#F3F4F6",
      color: dark ? "white" : "black",
      minHeight: "100vh"
    }}>

      <h1>Clients</h1>

      {/* DARK MODE */}
      <button onClick={() => setDark(!dark)} style={btn}>
        Toggle {dark ? "Light" : "Dark"}
      </button>

      {/* ADD + SEARCH */}
      <div style={{ marginTop: 20 }}>
        <input
          placeholder="Client Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={input}
        />

        <button onClick={addClient} style={btn}>Add</button>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          style={{...input, marginLeft: 10}}
        />
      </div>

      {/* TABLE */}
      <div style={table}>
        <div style={rowHeader}>
          <p>Name</p>
          <p>Status</p>
          <p>Actions</p>
        </div>

        {filteredClients.map(client => (
          <div key={client.id} style={row}>

            {/* EDIT MODE */}
            {editingId === client.id ? (
              <>
                <input
                  value={editingName}
                  onChange={(e)=>setEditingName(e.target.value)}
                  style={input}
                />
                <button onClick={() => saveEdit(client.id)} style={btn}>Save</button>
              </>
            ) : (
              <>
                <p>{client.name}</p>
                <p>{client.status}</p>

                <div>
                  <button onClick={() => {
                    setEditingId(client.id);
                    setEditingName(client.name);
                  }} style={btn}>Edit</button>

                  <button 
                    onClick={() => deleteClient(client.id)} 
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}

          </div>
        ))}

      </div>

      {/* 🤖 AI ASSISTANT */}
      <div style={{ marginTop: 30 }}>
        <h3>AI Assistant 🤖</h3>

        <input
          placeholder="Ask about tax, income..."
          value={aiInput}
          onChange={(e)=>setAiInput(e.target.value)}
          style={input}
        />

        <button onClick={askAI} style={btn}>Ask</button>

        <p style={{ marginTop: 10 }}>{aiReply}</p>
      </div>

    </div>
  );
}

// STYLES
const input = {
  padding: 10,
  marginRight: 10,
  borderRadius: 5,
  border: "1px solid #ccc"
};

const btn = {
  padding: "8px 12px",
  background: "#2563EB",
  color: "white",
  border: "none",
  borderRadius: 5,
  marginRight: 5
};

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: 5
};

const table = {
  background: "white",
  borderRadius: 10,
  padding: 10,
  marginTop: 20
};

const rowHeader = {
  display: "flex",
  justifyContent: "space-between",
  fontWeight: "bold",
  padding: 10,
  borderBottom: "1px solid #ccc"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  padding: 10,
  borderBottom: "1px solid #eee",
  flexWrap: "wrap"
};