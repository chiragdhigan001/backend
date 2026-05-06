import express from 'express';
import User from '../models/user.model.js';



const router = express.Router();


// Register a new user

router.post('/register', async(req, res) => {
    try {
        const { name, email, password } = req.body;

        // validating user input
        if ( !name || !email || !password ) {
            return res.status(400).json({ message: 'Please fill all the required fields' })
        }

        // check existing user
        const existingUser =  await User.findOne({ email })

        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // create new user
        const user = await User.create({
            name,
            email,
            password,
        })
        res.status(201).json({ message: 'User registered successfully', user })

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})


// login user

router.post('/login', async(req,res) => {
    try {
        const { email, password } = req.body;

        //checking fields
        if( !email || !password ) {
            return res.status(400).json({ message: 'Please fill all the required fields' })
        }

        // check if user exists
        const user = await User.findOne({ email })

        if(!user) {
            return res.status(400).json({ message: ' invalid credentials' })
        }

        //compare password
        const isMatch = await user.isPasswordCorrect(password)

        if(!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' })
        }

        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()
        res.status(200)
        .cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure:false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        })
        .json({ message: 'Login successful', accessToken, user })



    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})




export default router;