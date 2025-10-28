import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./Genaral.css"

function NotFound() {
    const navigate = useNavigate();
    function handleClick() {
    navigate("/"); 
  }
  return (
    <div>
      <div className="notfound-bg">
        <button onClick={handleClick} className='notfound-btn'> </button>
      </div>
    </div>
  )
}

export default NotFound