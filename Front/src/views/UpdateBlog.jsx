import React from 'react'
import Card from '../components/Card';
import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import axios from 'axios';
import Home from './Home';
import Nav from '../components/Nav';

function UpdateBlog() {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/AddBlog");
    };
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/')
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    }, [])
    const DeleteHandle = (i) => {
        axios.delete(`http://localhost:3000/delete/${i}`)
            .then(() => setData(data.filter(u => u._id !== i)))
            .catch((err) => console.log(err))
    }
    console.log(data);

    return (
        <>
        
        
            <div className="addbutton">
                <button onClick={handleClick}>
                    Add Blog
                </button>
            </div>
            <div className="container1">
                <div className="row ">
                    {data.map((item, index) => {
                        return (
                            <div className="col-md-6 mb-4 px-2" key={index}>
                                <Card showButtons={true} id={item._id} title={item.title} img={item.img} desc={item.desc} cat={item.categories} fun={DeleteHandle} />
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    );
}

export default UpdateBlog
