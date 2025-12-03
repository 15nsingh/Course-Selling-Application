const express = require('express')
const Router = express.Router()

Router.get('/purchases', (req, res) => {
  res.send('To list all the puchased courses of an user')
})

Router.post('/course/purchase', (req, res) => {
  res.send('End point to purchase a course')
})

module.exports = Router