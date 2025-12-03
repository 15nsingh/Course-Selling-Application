const express = require('express')
const mongoose = require('mongoose')
const app = express()
app.use(express.json());
const port = 3000

const v1 = require('./routes/v1.js')
app.use('/v1',v1)

const user = require('./routes/user.js')
app.use('/user',user)

const admin = require('./routes/admin.js')
app.use('/v1/admin',admin)

async function main() {
  await mongoose.connect(process.env.MONGODB_URL)
  console.log("Connection established with Data base")
  app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  })
}
main();
