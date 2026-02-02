import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, onSnapshot, setDoc } from "firebase/firestore";

// 1. PASTE YOUR UNIQUE FIREBASE CONFIG HERE
const firebaseConfig = { 
  apiKey: "YOUR_API_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:12345:web:6789"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Sync with Cloud Database
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "routines", "daily-list"), (docSnap) => {
      if (docSnap.exists()) {
        setTasks(docSnap.data().items);
      }
    });
    return unsub;
  }, []);

  const saveToCloud = async (newList) => {
    await setDoc(doc(db, "routines", "daily-list"), { items: newList });
  };

  const addTask = () => {
    if (!input.trim()) return;
    const newList = [...tasks, { text: input, done: false, id: Date.now() }];
    setTasks(newList);
    saveToCloud(newList);
    setInput("");
  };

  const toggleTask = (id) => {
    const newList = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    setTasks(newList);
    saveToCloud(newList);
  };

  const deleteTask = (id) => {
    const newList = tasks.filter(t => t.id !== id);
    setTasks(newList);
    saveToCloud(newList);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "400px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", color: "#333" }}>My Daily Routine</h2>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input 
          style={{ padding: "12px", flex: 1, borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px" }}
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="What's the plan?"
        />
        <button 
          onClick={addTask} 
          style={{ padding: "12px", backgroundColor: "#252729", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}
        >
          Addm 
        </button>
      </div>
      
      <div style={{ background: "#596531", borderRadius: "12px", padding: "10px" }}>
        {tasks.map(t => (
          <div key={t.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px", borderBottom: "1px solid #eee" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <input 
                type="checkbox" 
                style={{ width: "20px", height: "20px", cursor: "pointer" }}
                checked={t.done} 
                onChange={() => toggleTask(t.id)} 
              />
              <span style={{ fontSize: "18px", textDecoration: t.done ? "line-through" : "none", color: t.done ? "#999" : "#333" }}>
                {t.text}
              </span>
            </div>
            <button 
              onClick={() => deleteTask(t.id)} 
              style={{ background: "none", border: "none", color: "#100e0e", cursor: "pointer", fontSize: "14px" }}
            >
              udaa do
            </button>
          </div>
        ))}
      </div>
      
      {tasks.length === 0 && <p style={{ textAlign: "center", color: "#aaa", marginTop: "20px" }}>No tasks yet. Add one above!</p>}
    </div>
  );
}

export default App;