import React, { useState, useEffect } from "react";
import "./App.css"
import SearchBar from "./components/SearchBar";
import AddNote from "./components/AAAA";
import NotesList from "./components/NotesList";
import Login from "./components/Login";

function App() {
  const [notes, setNotes] = useState([]);
  const [val, setVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token"));

  // récupérer les notes du backend
 const load_notes = async () => {
  if (!token) return; 

  setLoading(true);

  try {
    const response = await fetch("http://localhost:5000/get_notes", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error("Unauthorized");
    }

    const data = await response.json();

    setNotes(data.notes); 
  } catch (err) {
    console.log(err);
    setNotes([]); // éviter écran vide
    setToken(null); // logout auto si token invalide
  } finally {
    setLoading(false);
  }
};

  

  // recharge au démarrage
  useEffect(() => {
  if (token) {
    load_notes();
  }
}, [token]);
  // rechercher une note
  const filteredNotes = val
    ? notes.filter((note) =>
        note.titre.toLowerCase().includes(val.toLowerCase())
      )
    : notes;


  // ajouter une note
 const add_note = async (obj) => {
  const response = await fetch("http://localhost:5000/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(obj)
  });

  await response.json();
  load_notes();
};

    
  const layout = ()=>{
    localStorage.removeItem("token")
    setToken(null)
  };

  //supprimer une note a patir de son id
  const delete_note = async (id) => {
  const response = await fetch("http://localhost:5000/del_note", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ id })
  });

  await response.json();
  load_notes();
};
  if (!token) {
  return (
    <div className="app-container">
      <Login token={token} setToken={setToken} />
    </div>
  );
}

  return (
    <div className="app-container">
      <button onClick={layout}>Layout</button>
      <SearchBar val={val} setVal={setVal} />
      {loading? 
      <p className="loading">Chargement...</p>:
      <NotesList delete_note={delete_note} filteredNotes={filteredNotes} />
}
      <AddNote add_note={add_note} />
   </div>
);
  
}

export default App;