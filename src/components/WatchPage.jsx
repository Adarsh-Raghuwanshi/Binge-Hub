import { useSearchParams } from "react-router";
import CommentContainer from "./CommentContainer";

const WatchPage = () => {
  const [searchParam] = useSearchParams();
  const videoId = searchParam.get("v");

  return (
    <div className="flex flex-col m-8">
     <iframe
       width="900"
       height="415"
       src={"https://www.youtube.com/embed/" + videoId}
       title="YouTube video player"
       frameBorder="0"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       referrerPolicy="strict-origin-when-cross-origin"
       allowFullScreen
     ></iframe>

     <CommentContainer/>
    </div>
  );
};

export default WatchPage;
