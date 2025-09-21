import { useState, useEffect } from "react";
import axios from "axios";

function Notes({ videoId }) {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  const loadNotes = async () => {
    const res = await axios.get(`http://localhost:5000/api/notes/${videoId}`);
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, [videoId]);

  const addNote = async () => {
    await axios.post("http://localhost:5000/api/notes", { videoId, note: newNote });
    setNewNote("");
    loadNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/${id}`);
    loadNotes();
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10 }}>
      <h3>My Notes</h3>
      <textarea
        placeholder="Write note..."
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
      />
      <button onClick={addNote}>Add Note</button>
      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            {n.note} <button onClick={() => deleteNote(n.id)}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;
