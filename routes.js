const express = require('express')

const controller = require('./controllers/controller')
const route = new express.Router()

route.post('/addservices',controller.addservicescontroller)
route.get('/getservices',controller.getservicescontroller)

module.exports = route