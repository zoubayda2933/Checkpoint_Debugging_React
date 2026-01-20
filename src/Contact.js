import React from 'react'
import { useLocation } from 'react-router-dom'

function Contact() {
    const location = useLocation()
    console.log(location);
  return (
    <div>
      <h1>contact page</h1>
      <p>{location.pathname}</p>
    </div>
  )
}

export default Contact
