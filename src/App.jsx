import { useState } from 'react'
import './App.css'

function LikeDislikeBar() {
  const [like, setLike] = useState(0)
  const [dislike, setDislike] = useState(0)

  const increaseLike = () => {
    setLike(like + 1);
  }

  const increaseDislike = () => {
    setDislike(dislike + 1);
  }

  // Calculate total votes to determine the percentage
  const totalVotes = like + dislike;
  // Calculate the width of the like portion as a percentage. Default to 50% if no votes yet.
  const progressBarWidth = totalVotes > 0 ? (like / totalVotes) * 100 : 0;

  
  return (
    <div className='container'>
      <div className='vote-controls'>
        <button className="like"onClick={increaseLike}>Like {like}</button>
        <button className="dislike"onClick={increaseDislike}>Dislike {dislike}</button>
      </div>

      <div className='progressBarContainer'> {/* Progress bar container */}
        <div
          className='progressBar'
          style={{ width: `${progressBarWidth}%`}}
          title={`Likes: ${like}, Dislikes: ${dislike}`} // helpful tooltip for title
          />
      </div>
    </div>
  )
}

export default LikeDislikeBar
