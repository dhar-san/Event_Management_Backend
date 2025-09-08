const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const Login = require('./schema');
app.use(cors());
app.use(express.json());
mongoose.connect('mongodb+srv://ahar2006:ahar2006@cluster0.nrr846z.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>{
    console.log('Connected to MongoDB');
}).catch((error)=>{
    console.error('Error connecting to MongoDB:', error);
}); 


app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await Login.findOne({ username });
        if (user && user.password === password) {
            res.json({ message: 'Login successful' });
        } else {
            res.json({ message: 'Invalid username or password' });
        }                           
    } catch (error) {
        res.json({ message: 'Server error' });
    }   
});

app.get('/get',  async (req, res) => {
    const  user = await Login.find();
    res.send({message:'Data fetched successfully',user});
});


app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const newUser = new Login({ username, password });
        await newUser.save();
        res.json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.json({ message: 'Server error' });
    }       
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
