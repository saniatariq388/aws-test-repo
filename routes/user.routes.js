const express = require("express")
const {createValidationMiddleware} = require("../middlewares/user.middleware")
const {createUserFunction} = require("../controllers/user.controller")

//---------------------------------
const router = express.Router()

//-----------------------------
router.post("/create", createValidationMiddleware ,createUserFunction)




//--------------------
module.exports = router