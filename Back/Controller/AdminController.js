//Admin model
const Admin = require("../models/Admin")
//joi  schema
const {loginSchema} = require("./validation/adminValidation")
//jwt
const jwt = require("jsonwebtoken")
//funcation 
const loginAdmin = async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return res.status(400).json({
        msg: error.details.map(err => err.message)
      });
    }

    const { email, password } = value;

    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
      return res.status(400).json({
        msg: "Invalid Email or Password"
      });
    }

    const matchPassword = await admin.comparePassword(password);

    if (!matchPassword) {
      return res.status(400).json({
        msg: "Invalid Email or Password"
      });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      msg: "Login Success",
      token
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      msg: error.message
    });
  }
};
const getProfile = async (req, res) => {
  console.log(req.admin);
  const admin = await Admin.findById(req.eman.id).select("-password");
  res.json(admin);
};
module.exports = {
  loginAdmin,
  getProfile,
};