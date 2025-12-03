const express = require('express')
const Router = express.Router()
const jwt = require('jsonwebtoken')

const bcrypt = require('bcrypt')

const { User_model } = require('../db.js')

const timeLog = (req,res,next) => {
    console.log('Time: ', new Date().toISOString())
    console.log('URL: ',req.url)
    next()
}
Router.use(timeLog)

Router.get('/home', (req, res) => {
  res.json({
    message: "Home Page"
  })
})

Router.post('/signup', async(req, res) => {
  const {email, password} = req.body
  const hashedpassword = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS))
  try{
    const user = await User_model.create({
        email: email,
        password: hashedpassword
    })
    res.status(201).json({message: "Successfully Signedup", User: {email: user.email, id: user._id}})
  }catch(err){
    res.status(500).json({message: "Failed to create user", Error: err.errmsg})
  }
})

Router.post('/login', async (req, res) => {
  const {email, password} = req.body
  try{
    const find_user = await User_model.findOne({
      email: email
    })
    if(!find_user){
      return res.status(404).json({
        message: "Email not found"
      })
    }
    if(await bcrypt.compare(password, find_user.password)){
      const token = jwt.sign({
        id: find_user._id
      },process.env.JWT_SECRET)

      return res.status(200).json({
        message: "Signed in successfully",
        token: token
      })
    }else{
      return res.status(401).json({
        message: "Incorrect password"
      })
    }
  }catch(err){
    return res.status(500).json({
      message: "Error occurred",
      error: err.message
    })
  }
})

Router.get('/courses', (req, res) => {
  res.send('All courses available on the website')
})

module.exports = Router