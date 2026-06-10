require("dotenv").config()
const express =require("express")
const morgan = require("morgan");
const app = express()
app.use(express.json())
const ConnectDB=require("./config/db")
ConnectDB()
// if (process.env.NODE_ENV === "dev") {
//     app.use((req, res, next) => {
//         console.log(`${req.method} ${req.originalUrl}`);
//         next();
//     });
// }
app.use(morgan("dev"))
const AdminRoute=require("./routes/adminRoutes")
app.use("/api/Admin" ,AdminRoute)
const UserRoute=require("./routes/userRoute")
app.use("/api/User",UserRoute)

app.get("/test",(req,res)=>{
    res.json({msg:"teast Route"})
})
const port=process.env.PORT||3000;
app.listen(port,()=>{
    console.log(`server is Running ${port}`)
}
)