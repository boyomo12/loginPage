import React, { useState } from "react";

function AddNote({ add_note }) {
  const [titre, setTitre] = useState("");
  const [contenu, setContenu] = useState("");

  const envoyer = (e) => {
    e.preventDefault();

    const note = {
      "titre": titre,
      "contenu":contenu
    };

    add_note(note);

    setTitre("");
    setContenu("");
  };

  return (
    <div>
      <form onSubmit={envoyer}>
        <label htmlFor="titre">Titre :</label>
        <input
          type="text"
          name="titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />

        <label htmlFor="contenu">Contenu :</label>
        <textarea
          rows="5"
          placeholder="contenu..."
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
        />

        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
};

export default AddNote;