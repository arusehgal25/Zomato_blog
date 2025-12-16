import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';

const AddBlog = () => {

  const [imageUrl, setImageUrl] = useState('');

  const navigate = useNavigate();
 
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const desc = form.desc.value;
    const categories = form.categories.value;
    const storeData = JSON.parse(localStorage.getItem('user'));
    const id= storeData?.user?.id;
    const name = storeData?.user?.name;
    
    const data = {
      title,
      desc,
      img: imageUrl, // sending image as URL
      categories,
      author : {
      _id: id,
      name:name
    }
    };
    
    axios.post('http://localhost:3000/', data)
    .then((response) => {
      console.log('Server Response:', response.data);
      form.reset();
    })
    .catch((error) => {
      console.error('Error submitting data:', error);
    });
    navigate("/UpdateBlog");
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div
        className="card shadow"
        style={{
          width: '700px',
          height: 'auto',
          padding: '30px',
          borderRadius: '12px',
        }}
      >
        <div className="card-body d-flex flex-column justify-content-center">
          <h1 className="card-title text-center mb-4">Add Blog Details</h1>
          <form onSubmit={handleSubmit}>
            {/* <div className="mb-4 ">
              <label className="form-label">ID</label>
              <input
                type="text"
                name="id"
                value={id}
                readOnly
                className="form-control"
              />
            </div> */}
            <div className="mb-4">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                className="form-control"
                required
                placeholder="Enter your title"
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Description</label>
              <input
                type="text"
                name="desc"
                className="form-control"
                required
                placeholder="Enter your description"
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Image URL</label>
              <input
                type="url"
                name="img"
                className="form-control"
                placeholder="Enter image URL"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            {imageUrl && (
              <div className="mb-4">
                <img
                  src={imageUrl}
                  alt="Preview"
                  style={{ maxWidth: '100%', height: '200px', objectFit: 'contain', border: '1px solid #ccc' }}
                />
              </div>
            )}

            <div className="mb-4">
              <label className="form-label">Category</label>
              <input
                type="text"
                name="categories"
                className="form-control"
                required
                placeholder="Enter your category"
              />
            </div>

            <button type="submit" className="bg-success text-white btn btn-lg">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
