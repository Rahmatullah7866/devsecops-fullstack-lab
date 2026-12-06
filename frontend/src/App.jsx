import { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL || "/api";
export default function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const load = () => fetch(`${API}/items/`).then(r => r.json()).then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);
  const add = async (e) => {
    e.preventDefault();
    await fetch(`${API}/items/`, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ title }) });
    setTitle(""); load();
  };
  return (
    <div style={{fontFamily:"sans-serif",maxWidth:600,margin:"2rem auto"}}>
      <h2>DevSecOps Full-Stack Lab</h2>
      <form onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New item..." required /><button>Add</button></form>
      <ul>{items.map(i => <li key={i.id}>{i.title}</li>)}</ul>
    </div>
  );
}
