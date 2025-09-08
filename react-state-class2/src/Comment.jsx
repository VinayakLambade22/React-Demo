import { useState } from "react";
import "./Comment.css";
import CommentsForm from "./CommentsForm";
export default function Comment() {
  let [comments, setComments] = useState([
    {
      userName: "@Vinayak",
      remarks: "great job!",
      rating: 4,
    },
  ]);

  let addNewComment = (comment) => {
    setComments((currComments) => [...currComments, comment]);
  };

  return (
    <>
    <CommentsForm addNewComment={addNewComment} />
      <div>
        <h3>All Comments</h3>
        {comments.map((comment, idx) => (
          <div className="comment" key={idx}>
            <span>{comment.remarks}</span>
            &nbsp;
            <span>(rating: {comment.rating})</span>
            <p>- {comment.userName}</p>
          </div>
        ))}
      </div>      
    </>
  );
}
