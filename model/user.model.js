const {Schema, model} = require("mongoose")
const { minLength } = require("zod")

const userSchema = new Schema({
    userName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
},
{timestamps: true}
)

const user_collection = model("user_collection", userSchema)

module.exports = user_collection