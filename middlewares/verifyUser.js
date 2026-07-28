const jwt = require("jsonwebtoken");
const User = require("../models/User");
const verifyUser = async (req, res, next) => {

    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "Please login"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded) {
            const user = await User.findById(decoded._id);
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found"
                });
            }
            req.user = user;
        }
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Token expired"
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
};

module.exports = verifyUser;