import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Allcategories from './views/Allcategories'
import Community from './views/Community'
import Company from './views/Company'
import Technology from './views/Technology'
import Culture from './views/Culture'
import 'bootstrap/dist/css/bootstrap.min.css'
import Details from './views/Details'
import './App.css'
import AddBlog from './components/AddBlog'
import Update from './views/Update'
import UpdateBlog from './views/UpdateBlog'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard';


function App() {

  return (
    <>
      <Router>
        {/* <div className="box">
          <div className="image">
            <img src="/zamato.webp" alt="" />
          </div>
        </div> */}
        {/* <Nav /> */}
        <Routes>
          <Route path='/' element={<Allcategories />} />
          <Route path='/Company' element={<Company />} />
          <Route path='/Community' element={<Community />} />
          <Route path='/Technology' element={<Technology />} />
          <Route path='/Culture' element={<Culture />} />
          <Route path='/Details/:id' element={<Details />} />
          <Route path='/Update/:id' element={<Update />} />
          <Route path='/UpdateBlog' element={<UpdateBlog/>} />
          <Route path='/AddBlog' element={<AddBlog />} />
          <Route path='/Login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>


        </Routes>
      </Router>
    </>
  );
}

export default App