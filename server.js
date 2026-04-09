const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose')

const secretKey = 'secretKey'

app.use(express.json())
// handle post login function 
app.post('/login', async (req,res,next) => {
  let { email, password } = req.body
   
  let existingUser;
  try {
    existingUser = await User.findOne({ email: email})
  } catch(error) {
    res.status(500).json({ message: error.message})
  }
  if(!existingUser || existingUser.password !== password) {
    return res.status(400).json({ message: 'Invalid email or password'})  
  }

  try {
    const token = jwt.sign(
    { userID: existingUser.id ,email: existingUser.email },
    'secretKey',
    { expiresIn: '1h' }
  )}
  catch (error) {
    res.status(500).json({ message: error.message})
  }

  res.status(200).json({
    success: true,
    data: {
      userID: existingUser.id,
      email: existingUser.email,
      token: token
    }
  })
}) 

// handling post request for signup
app.post('/signup', async(req,res,next) => {
  const { name, email, password } = req.body
  const newUser = user({ name,email,password})
})

try{
  await newUser.save()
}
catch(error){
  res.status(500).json({ message: error.message })
}

try {
 const token =jwt.sign(
  {userId: newUser.id, email: newUser.email},
  'secretKey',
  { expiresIn: '1h' }
 )
}
catch(error) {
  res.status(500).json({ message: error.message })
}
res.status(201).json({
  success: true,
  data: {
    userId: newUser.id,
    email: newUser.email,
    token: token
  }
})

//connecting to database
mongoose.connect()
.then(() => {
  app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
  });
}).catch((error)  => {
  res.json({ message: error.message })
})

