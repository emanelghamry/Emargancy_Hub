
const joi = require("joi")
const RgisterSchema=joi.object({
    username:joi.string().required(),
    email:joi.string().email().required(),
    password:joi.string().required()
})
const loginSchema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().required()

})
module.exports={loginSchema, RgisterSchema}