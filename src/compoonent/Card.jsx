import React from 'react'
import "./../style/card.css"

const Card = ({title , author_name}) => {
    // console.log(title);
    
  return (
    <div>
      <div className="card1">
         <b>{title}</b>
         <p>{author_name}</p>
      </div>
       
    </div>
  )
}

export default Card