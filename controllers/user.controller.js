

const user_collection = require("../model/user.model")

exports.createUserFunction = async(req, res) => {
     try{
            const {userName, email, password} = req.body
    
          ///------------find user in db
           const existindUser = await user_collection.findOne({email})

           if (existindUser){
                 res.status(400).json({message: "User already exists with this email!"})
           }
            const newUser = await user_collection.create({
                    userName,
                    email,
                    password
           })

            return res.status(201).json({status:"success", data: newUser})
        }
          catch(error){
            res.status(500).json({error: error})
        }
}