import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Card from '../components/Card';

function Details() {
  const [data, setData] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    axios.get('http://localhost:3000/')
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  const dd = data.find((item) => item._id.toString() === id);

  if (!dd) {
    return <p>Loading or item not found...</p>;
  }

  return (
    <>
      <center><img src={dd.img} height={500} alt={dd.title} /></center>
      <div className="container">

        <center><h1>{dd.title}</h1></center>
        <center><h3><b>{dd.intro}</b></h3></center>
        <p>{dd.desc}</p>
        <center><h3><b>{dd.intro2}</b></h3></center>
        <p>{dd.desc2}</p>
        <center><h3><b>{dd.intro3}</b></h3></center>
        <p>{dd.desc3}</p>
        <h3><b>{dd.intro4}</b></h3>
        <p>{dd.desc4}</p>
      </div>
   
        <div className="row my-3">
          {data.filter(d => d.categories === dd.categories).slice(0, 4).map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <Card showbuttons={false} id={item._id} title={item.title} img={item.img} desc={item.desc} cat={item.categories} />
            </div>
          ))}
        </div>
      
    </>

  );
}

export default Details;