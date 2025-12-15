const { userBodySchema } = require("../validators/user.validationSchema")



exports.createValidationMiddleware = (req, res, next) => {
    // schema.parse(req.body)
    try{
         userBodySchema.parse(req.body)

     next()
    }
    catch(error){
        res.status(400).json({error: error})
    }
}