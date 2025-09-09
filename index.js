require('dotenv').config()
const express = require('express')
const cors = require('cors')
const route = require('./routes')
require('./dbconnection')

const taskServer = express()
taskServer.use(cors())
taskServer.use(express.json())
taskServer.use(route)

const PORT = process.env.PORT || 4000

taskServer.listen(PORT, () =>{
    console.log(`server running successfully at port ${PORT}`);
    
})