const verifyUser = (req, res, next) => {

    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "Please login"
        });
    }
    console.log("verifyUser stoken----", token);
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("decoded----", decoded);
        req.user = decoded;
        next();
    } catch (error) {
        console.log("error----", error);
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