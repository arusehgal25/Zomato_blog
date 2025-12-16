import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <>
      <nav>
        <Link to="/">All Categories</Link>
        <Link to="/Company">Company</Link>
        <Link to="/Community">Community</Link>
        <Link to="/Culture">Culture</Link>
        <Link to="/Technology">Technology</Link>
        {/* <Link to="/AddBlog">AddBlog</Link> */}
        {/* <Link to="/UpdateBlog">Update Blog</Link> */}
        <Link to="/Login">Login</Link>


      </nav>
    </>
  )
}

export default Nav