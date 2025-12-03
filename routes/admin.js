const express = require('express')
const Router = express.Router()

Router.post('/signup', (req,res) => {
    res.json({message: "Admin signup"})
})

Router.post('/signin', (req,res) => {
    res.json({message: "Admin signin"})
})

Router.get('/mycourses', (req,res) => {
    res.json({message: "All courses of a creator"})
})

Router.post('/course', (req,res) => {
    res.json({message: "create a course"})
})

Router.put('/course', (req,res) => {
    res.json({message: "edit a course"})
})

module.exports = Router