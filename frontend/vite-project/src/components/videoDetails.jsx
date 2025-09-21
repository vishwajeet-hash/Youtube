import { useEffect, useState } from "react";
import axios from "axios";

function VideoDetails({ videoId }) {
  const [video, setVideo] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/youtube/video/${videoId}`)
      .then((res) => {
        setVideo(res.data);
        setTitle(res.data.snippet.title);
        setDescription(res.data.snippet.description);
      });
  }, [videoId]);

  const updateVideo = async () => {
    await axios.put("http://localhost:5000/api/youtube/video", {
      videoId,
      title,
      description,
    });
    setEditMode(false);
  };

  if (!video) return <p>Loading...</p>;

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 20 }}>
      <h3>Video Details</h3>
      <img src={video.snippet.thumbnails.default.url} alt="thumbnail" />
      {editMode ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={updateVideo}>Save</button>
        </>
      ) : (
        <>
          <h4>{video.snippet.title}</h4>
          <p>{video.snippet.description}</p>
          <p>Views: {video.statistics.viewCount}</p>
          <button onClick={() => setEditMode(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default VideoDetails;
