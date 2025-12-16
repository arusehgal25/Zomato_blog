import React,{useState,useEffect} from 'react'
//  import'../App.css'
 import Home from './Home';
 import Nav from '../components/Nav';

import Card from '../components/Card';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Allcategories() {
  
  const [data,setData]=useState([]);
  
    useEffect(()=>{
        axios.get('http://localhost:3000/')
        .then((res)=>setData(res.data))
        .catch((err)=>console.log(err));
    },[])

  const DeleteHandle = (i)=>{
    axios.delete(`http://localhost:3000/delete/${i}`)
    .then(()=>setData(data.filter(u=>u._id!==i)))
    .catch((err)=>console.log(err))
  }
    console.log(data);
  return (
    <>
      
<Home/>
<Nav/>
      <div className="container">
        <div className='row'>
          {data.map((item, index) => {
            return (
              <div className="col-6 d-flex mx-7 my-4 justify-content-start" key={index}>
            
                <Card  showButtons = {false} id={item._id} title={item.title} img={item.img} desc={item.desc} cat={item.categories} fun={DeleteHandle} />
              
              </div>
            )
          })}
        </div>
      </div>

    </>
  )
}


export default Allcategories