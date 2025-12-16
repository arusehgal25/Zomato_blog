import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css'; // Custom styles (see below)
import Dash_nav from './Dash_nav';

function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState([]);
   

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/');
        } else {
            axios.get('http://localhost:3000/decode', {
                headers: { Authorization: `Bearer ${token}` }
            })
            .then(res => {
                setUser(res.data);
                localStorage.setItem('user', JSON.stringify(res.data));
            })
            .catch(err => {
                console.error(err);
                localStorage.removeItem('token');
                navigate('/');
            });
        }
    }, [navigate]);
    
    
    
   


    return (
        <>
          <Dash_nav/>

           
            {/* Welcome Banner */}
            <div className="welcome-banner text-center text-white py-5">
                <h1>Welcome, {user ? `${user.name} : ${user.role}` : 'Loading...'}</h1>
                <p className="lead">Here’s a quick summary of your blog platform 🚀</p>
            </div>



            {user.role=='admin'?
            
            <div className="container my-5">
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card dash-card bg-gradient-blue">
                            <div className="card-body">
                                <h5>Total Blogs</h5>
                                <h2>24</h2>
                                <p className="mb-0">+2 from last week</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card dash-card bg-gradient-green">
                            <div className="card-body">
                                <h5>Active Users</h5>
                                <h2>5</h2>
                                <p className="mb-0">Including Admins</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card dash-card bg-gradient-orange">
                            <div className="card-body">
                                <h5>New Comments</h5>
                                <h2>8</h2>
                                <p className="mb-0">Latest on your blog</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
           

            :'Only Necessary Details'}
            
            
            
        </>
    );
}

export default Dashboard;
