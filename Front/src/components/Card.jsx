import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// import '../App.css';

function Card(props,) {
  const shortDesc = props.desc.slice(0,50);
  return(
    <>
    <div className="card h-100 d-flex" style={{width:"30rem"}}>
      <div className="image-wrapper">
      <img src={props.img}className="card-img-top" style={styled} alt="..." /> 
      <div className="image-tag">{props.cat}</div> 
      </div>
      <div className="card-body">
        <h5 className="card-title">{props.title}</h5> 
        <p className="card-text">
          {shortDesc}
          {props.desc.length>10 &&(
            <Link to={`/Details/${props.id}`}
            style={{marginLeft:'5px'}}> More
            </Link>
          )}
        </p>
        </div>
        {props.showButtons?(
        <div className="mt-2 d-flex gap-2 my-3 mx-3">
          <Link to={`/update/${props.id}`}className="btn btn-warning">Update</Link>
          <button onClick={()=>props.fun(props.id)} className="btn btn-danger">Delete</button>
        </div>
        ):null}
      </div>
      </>
  )
}
const styled ={
  height:"300px",
  objectFit:"cover",
}

export default Card