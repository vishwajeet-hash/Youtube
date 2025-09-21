import { useParams } from "react-router-dom";
import VideoDetails from "../components/videoDetails";
import Comments from "../components/Comments";
import Notes from "../components/Notes";

function Dashboard() {
  const { videoId } = useParams();

  return (
    <div style={{ padding: 20 }}>
      <h2>Video Dashboard</h2>
      <VideoDetails videoId={videoId} />
      <Comments videoId={videoId} />
      <Notes videoId={videoId} />
    </div>
  );
}

export default Dashboard;
