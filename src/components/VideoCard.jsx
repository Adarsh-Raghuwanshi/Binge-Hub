
const VideoCard = ({
  viewCount,
  likeCount,
  title,
  channelTitle,
  thumbnails,
}) => {
  return (
    <div className="mb-5 w-80 shadow-lg rounded-xl">
        <img
          className="rounded-xl cursor-pointer"
          src={thumbnails?.medium?.url}
          alt="thumbnail"
        />
        <ul className="pl-2 pb-2">
          <li className="font-bold py-2">{title}</li>
          <li>{channelTitle}</li>
          <li>
            {viewCount} views ▪️ {likeCount} likes
          </li>
        </ul>
    </div>
  );
};

export default VideoCard;
