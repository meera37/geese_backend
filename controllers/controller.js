const services = require("../model/model")

exports.addservicescontroller = async (req, res) => {
    try {
        const { services, category } = req.body
        if (!services || !category) {
            const newService = new services({ services, category })
            await newService.save()
            res.status(201).json(newService)
        }
        else{
            res.status(409).json({message:'already exists'})
        }

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getservicescontroller = async (req, res) => {
    try {
        const services = await services.find().populate(category, services)
        res.status(200).json(services)
    } catch (error) {
        res.status(500).json(error)
    }
}