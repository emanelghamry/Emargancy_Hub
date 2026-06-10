const mongoose = require("mongoose")
const bcrypt=require("bcrypt")
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],

    },
    email: {
        type: String,
        required: [true, "Email is required"],
    },
    password: {
        type: String,
        required: [true, "password is required"],
        minlength: 6,
         select:false

    },
    role: {
        type: String,
        enum: ["user", "admin", "police", "ambulance", "firefighter"],
        default: "user",
    }
}, { timestamps: true })
userSchema.pre("save",async function(next){
    if(!this.isModified("password")) return next();
    this.password=await  bcrypt.hash(this.password,10)
}),
userSchema.methods.comparePassword=async function (matchedPassword) {
    return await bcrypt.compare(matchedPassword,this.password)
    
}
const User=mongoose.model("user",userSchema)
module.exports=User


