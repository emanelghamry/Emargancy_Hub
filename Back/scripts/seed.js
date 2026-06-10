//require dotenv
require("dotenv").config()
//require mongoose
const mongoose=require("mongoose")
//require adminmodel
const Admin=require("../models/Admin")
//creat new funcation
const seedSuperAdmin=async()=>{
    try{
//DBconnect
await mongoose.connect(process.env.MONGO_URL);
console.log("db is connect")
const ExistAdmin=await Admin.findOne({email:process.env.EMAIL_ADMIN})
if(ExistAdmin)return console.log("Already found Admin")
//exist Admin
//creat new admin
const newAdmin={
    username:"superAdmin",
    email:process.env.EMAIL_ADMIN,
    password:process.env.PASSWORED_ADMIN
}
const admin =await Admin.create(newAdmin)
console.log(admin)
    }
    catch(error){
console.log(error)
    }finally{
        await mongoose.connection.close()
        console.log("DB is Closed");
        process.exit(0)
    }

}
seedSuperAdmin();
//invok funcation