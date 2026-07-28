const User = require("../../models/User");
const Resume = require("../../models/Resume");
const jwt = require("jsonwebtoken");
const genrateUniueUID = async (req, res) => {
    try {
        return res.status(200).json({ success: true });
    } catch (error) {

    }
}

// const sendOtp = async (req, res) => {
//     try {

//     } catch (error) {
//         return res.status(500).json({ success: false, msg: "Something went wrong" });
//     }
// }

const loginByGoogle = async (req, res) => {
    try {
        const { access_token } = req.body;
        const resumeId = req.cookies.resumeId;
        if (!access_token) {
            return res.status(400).json({ success: false, msg: "Access token is required" });
        }
        const response = await fetch("https://www.googleapis.com/oauth2/v1/userinfo", {
            headers: {
                "Authorization": `Bearer ${access_token}`
            }
        });
        const user = await response.json();
        const { id, email, verified_email, given_name, family_name, picture } = user;
        let alredyExistsUser = await User.findOne({
            email: email
        });
        if (!alredyExistsUser) {
            console.log("alredyExistsUser", alredyExistsUser);
            alredyExistsUser = await User.create({
                google_id: id,
                email: email,
                first_name: given_name,
                last_name: family_name,
                email_verified: verified_email,
                picture: picture,
            });

            await Resume.findOneAndUpdate(
                { uuid: resumeId },
                { user_id: alredyExistsUser._id }
            );
        }
        const token = jwt.sign(
            {
                _id: alredyExistsUser._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "20d",
            }
        );
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "Lax",
            maxAge: 20 * 24 * 60 * 60 * 1000,
        });


        return res.status(200).json({ success: true, msg: "User login succesfullty" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}


const getCurrentUser = async (req, res) => {
    try {
        const userId = req?.user?._id;
        if (!userId) {
            return res.status(400).json({ success: false, msg: "User ID not found" });
        }
        const user = await User.findById(userId).select("-google_id");
        if (!user) {
            return res.status(404).json({ success: false, msg: "User not found" });
        }
        return res.status(200).json({ success: true, user: user });
    } catch (error) {
        console.log("error", error);
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}

const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ success: true, msg: "User logged out successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}

module.exports = {
    genrateUniueUID,
    loginByGoogle,
    getCurrentUser,
    logout
}