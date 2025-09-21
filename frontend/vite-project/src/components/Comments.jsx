import { useState, useEffect } from "react";
import axios from "axios";

function Comments({ videoId }) {
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [loading, setLoading] = useState(false);

  const loadComments = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/youtube/comments/${videoId}`
      );
      setComments(res.data);
    } catch (err) {
      console.error("Error loading comments", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, [videoId]);

  const addComment = async () => {
    if (!text.trim()) return;
    await axios.post("http://localhost:5000/api/youtube/comment", {
      videoId,
      text,
    });
    setText("");
    loadComments();
  };

  const replyToComment = async (parentId) => {
    if (!replyText[parentId]?.trim()) return;
    await axios.post("http://localhost:5000/api/youtube/reply", {
      parentId,
      text: replyText[parentId],
    });
    setReplyText({ ...replyText, [parentId]: "" });
    loadComments();
  };

  const deleteComment = async (commentId) => {
    await axios.delete(
      `http://localhost:5000/api/youtube/comments/${commentId}`
    );
    loadComments();
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 20 }}>
      <h3>Manage Comments</h3>

      {/* Add top-level comment */}
      <div>
        <input
          type="text"
          placeholder="Write a new comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addComment}>Add Comment</button>
      </div>

      {loading && <p>Loading comments...</p>}

      {/* List comments */}
      <ul style={{ marginTop: 20 }}>
        {comments.map((c) => (
          <li
            key={c.id}
            style={{
              marginBottom: 15,
              borderBottom: "1px solid #eee",
              paddingBottom: 10,
            }}
          >
            <p>
              <strong>{c.snippet.topLevelComment.snippet.authorDisplayName}</strong>:{" "}
              {c.snippet.topLevelComment.snippet.textDisplay}
            </p>

            <button onClick={() => deleteComment(c.id)}>Delete</button>

            {/* Reply box */}
            <div style={{ marginTop: 5 }}>
              <input
                type="text"
                placeholder="Write a reply..."
                value={replyText[c.id] || ""}
                onChange={(e) =>
                  setReplyText({ ...replyText, [c.id]: e.target.value })
                }
              />
              <button onClick={() => replyToComment(c.id)}>Reply</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Comments;
