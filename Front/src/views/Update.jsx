import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
// import '../App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function Update() {
    const {id} = useParams();
    const navigate = useNavigate();

    const [title,setTitle]=useState('');
    const [desc,setDesc]=useState('');
    const [categories,setCat]=useState('');
    const [tag,setTag]=useState('')

    useEffect(()=> {
        axios.get(`http://localhost:3000/data/${id}`)
        .then((res) => {
          // console.log("Fetched data:", res.data); 
            setTitle(res.data.title);
            setDesc(res.data.desc);
            setCat(res.data.categories);
            setTag(res.data.tag);
        
    })
    .catch((err)=>console.log(err))
},[id])
const updateHandle = () => {
    axios.put(`http://localhost:3000/data/${id}`,{title,desc,categories})
    .then(()=>navigate('/'))
    .catch((err)=>console.log(err))
}
  return (
    <div className='main'>
      <div className="box">
        <label>Title:</label>
        <input type="text"  className='title-input' value={title} onChange={(e)=>setTitle(e.target.value)} />
        <label>Desc:</label>
        <input type="text" className='desc-input' value={desc}  onChange={(e)=>setDesc(e.target.value)}/>
        <label>Category:</label>
        <input type="text" className='cat-input' value={categories}  onChange={(e)=>setCat(e.target.value)}/>
        <label>Tag:</label>
        <input type="text" className='tag-input' value={tag}  onChange={(e)=>setTag(e.target.value)}/>
      </div>
      <div className="box1">
        <button onClick={updateHandle}> Update</button>
      </div>

    </div>
  )
}

export default Update
