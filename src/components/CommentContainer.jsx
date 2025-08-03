import { COMMENTS } from "../utils/constant";
import userIcon from "../assets/userIcon.png";
import { useState } from "react";

const CommentCard = ({comment}) => {
  const [showReply, setShowReply] = useState(false);
  
  return(
    <div className="flex my-2 mb-8 border-l-2 pl-3">
      <img className="h-9 mt-2 mr-2" src={userIcon}/>

      <div>
        <p className="font-bold">{comment.user}</p>
        <p>{comment.content}</p>

        {comment.replies.length !== 0 && <p onClick={() => setShowReply(!showReply)} className="text-sky-800 cursor-pointer">{showReply ? "⬆️" : "⬇️"} replies</p>}
        {showReply && comment.replies.map((comment) => <CommentCard key={comment.id} comment={comment}/>)}
      </div>
    </div>
  )
}

const CommentContainer = () => {
  return (
    <div>
      <p className="font-bold text-2xl mt-6">Comments:</p>
      {COMMENTS.map((comment) => <CommentCard key={comment.id} comment={comment}/>)}
    </div>
  );
};

export default CommentContainer;
