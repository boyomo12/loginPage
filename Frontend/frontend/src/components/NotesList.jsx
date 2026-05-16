import React from "react";

function NotesList({ delete_note,filteredNotes }) {
  
  return (
    
      <div class="d-flex justify-content-center">
      {filteredNotes.map((note) => (
        <div key={note.id}>
            <h3>{note.titre}</h3>
            <p>{note.contenu}</p>
            <button type="submit" onClick={()=> delete_note(note.id)}>supprimer</button>
       </div>
        
      ))}
    </div>
  
  );
}

export default NotesList;