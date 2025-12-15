require("dotenv/config")
const express = require("express")
const userRoute = require("./routes/user.routes")
const {connectMongoDb} = require("./db/connection")
//=================================

const app = express()
const PORT = process.env.PORT ?? 3000
//----------------------------------mongodb connection
connectMongoDb(process.env.MONGODB_URL)

//--------------------------------middleware
app.use(express.json())


//-------------------------------health check api
app.get("/", (req,res) => {
    return res.status(200).send("Health check passed: server is is is active!")   // send res to api
})

//----------------------------------routes

app.use("/user", userRoute )

//-----------------------port
app.listen(PORT, () => {console.log(`Server is up  and running on port ${PORT}`)})

