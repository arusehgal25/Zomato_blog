import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import 'bootstrap/dist/css/bootstrap.min.css'
import axios from 'axios'
import Nav from '../components/Nav'
import Home from './Home'
function Community() {
  const[data,setData] = useState([]);
  useEffect(()=>{
    axios.get(`http://localhost:3000/`)
    .then((res)=>setData(res.data))
    .catch((err)=>console.log(err));
  },[])

  const d = data.filter((item)=>{
    return item.categories=="Community"
  })
  console.log(d);
  return (
    <>
    <Home/>
<Nav/>
    <div className="container">
      <div className="row">
        {d.map((item,index)=>{
          return(
            <div className='col my-4' key={index}>
              <Card  id={item._id} title={item.title} img={item.img} desc={item.desc} cat={item.categories}/>
              </div>
          )
        })}
      </div>
    </div>
    </>
  )
}

export default Community