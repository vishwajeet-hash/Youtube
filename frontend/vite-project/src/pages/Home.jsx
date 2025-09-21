import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [videoId, setVideoId] = useState("");
  const [authUrl, setAuthUrl] = useState("");
  const navigate = useNavigate();

  const getAuthUrl = async () => {
    const res = await axios.get("http://localhost:5000/api/youtube/auth");
    setAuthUrl(res.data.url);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>YouTube Companion Dashboard</h1>
      <button onClick={getAuthUrl}>Authenticate with YouTube</button>
      {authUrl && (
        <p>
          <a href={authUrl} target="_blank" rel="noreferrer">
            Login to Google
          </a>
        </p>
      )}

      <div style={{ marginTop: 20 }}>
        <input
          type="text"
          placeholder="Enter YouTube Video ID"
          value={videoId}
          onChange={(e) => setVideoId(e.target.value)}
        />
        <button onClick={() => navigate(`/dashboard/${videoId}`)}>Go</button>
      </div>
    </div>
  );
}

export default Home;
