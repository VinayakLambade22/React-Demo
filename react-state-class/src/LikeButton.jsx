import { useState } from "react";

export default function LikeButton() {
  let [like, setLike] = useState(false);
  let toggleLike = () => {
    setLike(!like);
  };

  return (
    <div>
      <p onClick={toggleLike}>
        {like ? (
          <i className="fa-solid fa-heart"></i>
        ) : (
          <i className="fa-regular fa-heart"></i>
        )}
      </p>
    </div>
  );
}
