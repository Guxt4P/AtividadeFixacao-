import { useState } from 'react';
import './Post.css';

export function Post({ image, description, content }) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="post-container">
      <img src={image} alt={description} className="post-image" />
      <div className="post-content">
        <h3>{description}</h3>
        <p>{content}</p>
        
        <div className="post-buttons">
          <button className="btn-like" onClick={() => setLikes(likes + 1)}>
             Like
          </button>
          <span className="like-count">{likes} curtidas</span>
          <button className="btn-dislike" onClick={() => setLikes(likes > 0 ? likes - 1 : 0)}>
             Dislike
          </button>
        </div>
      </div>
    </div>
  );
}