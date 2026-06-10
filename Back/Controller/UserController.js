const User = require("../models/user")
const jwt = require("jsonwebtoken")
const { loginSchema, RgisterSchema } = require("./validation/adminValidation")

const register = async (req, res) => {
    try {
        const { error, value } = RgisterSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) return res.status(400).json({
            msg: error.details.map((err) => err.message)

        })
          const {username, email, password } = value;
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                message: "user already exists",
            });
        }
        const newUser = await User.create({ username, email, password });
        res.status(201).json({ message: "user registered successfully",user: newUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const loginUser = async (req, res) => {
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

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const matchedPassword = await user.comparePassword(password);

        if (!matchedPassword) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getProfile = async (req, res) => {
    const user = await User.findById(req.eman.id).select("-password");
    res.json(user);
};
module.exports = {
    register,
    loginUser,
    getProfile,
};