import { Link } from "react-router";
import VideoCard from "./VideoCard";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import useVideosData from "../utils/useVideosData";

const VideoContainer = () => {
  const videoList = useSelector(state => state.app.videoList);
  const getVideoList = useVideosData();

  useEffect(() => {
    getVideoList();
  },[])

  if(!videoList) return null;
  return (
    <div className="p-4 flex flex-wrap gap-6">
      {
        videoList.map(video => <Link key={video?.id} to={"/watch?v=" + video?.id}><VideoCard {...video?.snippet} {...video?.statistics} /></Link>)
      }
    </div>
  );
};

export default VideoContainer;
