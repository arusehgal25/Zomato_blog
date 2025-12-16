import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';


function Dash_nav() {
      const navigate = useNavigate();
  
   const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };
  return (
    <div>
      <nav className="container-fluid navbar navbar-dark bg-light px-4 py-3 shadow-sm">
                <span className="navbar-brand h1 text-dark">🌟Dashboard</span>
                <div>
                    <Link to="/UpdateBlog" className=" btn btn-dark btn-outline-light my-1">📄 Manage Blogs</Link>
                    <button className="btn btn-dark text-primary fw-bold" onClick={handleLogout}>Logout</button>
                </div>
            </nav>
    </div>
  )
}

export default Dash_nav
