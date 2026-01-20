import React from 'react'
import { Link } from 'react-router-dom'
import './App.css'
function Header() {
  return (
    <div>
        <nav className="header-nav">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/article">Article</Link>
            <Link to="/contact">Contact</Link>
        </nav>
    </div>
  )
}

export default Header