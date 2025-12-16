import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import authmiddle from './middleware/authmiddle.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// ✅ Define Mongoose Schema
const blogSchema = new mongoose.Schema({
    title: String,
    intro: String,
    desc: String,
    img: String,
    intro2: String,
    desc2: String,
    List1: String,
    List2: String,
    List3: String,
    intro3: String,
    desc3: String,
    desc4: String,
    categories: String,
    tag:String,
    author:{
      _id:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
      name:String
    }
});
const Blog = mongoose.model('Blog', blogSchema);

//user schema
const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role:{type:String,enum:['user','admin'],default:"user"}

});
const User = mongoose.model('User', userSchema);


// ✅ Routes

// Get all blogs
app.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.json(blogs);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Get single blog by id
app.get('/data/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).send('Blog not found');
        res.json(blog);
    } catch (err) {
        res.status(500).send('Invalid ID or server error');
    }
});

// Add new blog
app.post('/', async (req, res) => {
    try {
        const newBlog = new Blog(req.body);
        await newBlog.save();
        res.send('Blog added successfully');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// Update blog by id
app.put('/data/:id', async (req, res) => {
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedBlog) return res.status(404).send('Blog not found');
        res.json(updatedBlog);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// Delete blog by id
app.delete('/delete/:id', async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
        if (!deletedBlog) return res.status(404).send('Blog not found');
        res.send('Blog deleted successfully');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// ---------------------- User routes ------------------------------


//for signup of a user
app.post('/users/register', async (req, res) => {
  try {
    const { name, email, password} = req.body;

    // check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ msg: 'User already exists' });

    // hash password
    const passHash = await bcrypt.hash(password, 10);

    // save user
    await User.create({ name, email, password: passHash });
    res.send('User added successfully');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

//login route using tokens
app.post('/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) look up the user
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ msg: 'User does not exist' });

    // 2) compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ msg: 'Password is incorrect' });

    // 3) sign JWT (use an env var in production!)
    const token = jwt.sign(
      { id: user._id },process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // 4) send token + minimal user info
    res.json({
      token,
      user: {
        id:    user._id,
        name:  user.name,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

app.get('/decode',authmiddle,async(req,res)=>{
  
  try{
    const user = await User.findById(req.user.id);
    res.json({msg:"protected data",id:user._id,name:user.name,email:user.email,role:user.role});
   
  }
  catch(err){
    return res.status(403).json({msg:"user not found"});
  }
})

app.listen(3000, () => console.log('Server running on port 3000'));