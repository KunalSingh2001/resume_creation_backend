const { v4: uuidv4 } = require("uuid");
const Resume = require("../models/Resume");

exports.createResume = async (req, res) => {
    try {
        const resumeId = req.cookies.resumeId;

        if (resumeId) {
            return res.status(200).json({
                success: false,
                message: "Resume already exists"
            });
        }

        const uuid = uuidv4();

        await Resume.create({
            uuid: uuid,
            data: {},
            user_id: null
        });

        res.cookie("resumeId", uuid, {
            httpOnly: true,
            sameSite: "Lax"
        });

        return res.status(200).json({
            success: true,
            message: "Resume created"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};


exports.saveResume = async (req, res) => {
    try {
        const resumeId = req.cookies.resumeId;
        console.log()
        if (!resumeId) {
            return res.status(400).json({
                success: false,
                message: "Resume ID not found"
            });
        }

        const { section, data } = req.body;

        const resume = await Resume.findOne({ uuid: resumeId });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const existingData = resume.data || {};

        const updatedData = {
            ...existingData,
            [section]: data
        };

        resume.data = updatedData;

        await resume.save();

        return res.status(200).json({
            success: true,
            message: "Resume updated successfully",
            data: resume.data
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};

exports.getResume = async (req, res) => {
    try {
        const resumeId = req.cookies.resumeId;

        if (!resumeId) {
            return res.status(400).json({
                success: false,
                message: "Resume ID not found"
            });
        }

        const resume = await Resume.findOne({ uuid: resumeId });
        if (!resume) {
            return res.status(202).json({
                success: false,
                message: "Resume not found"
            });
        }

        if (!resume.data) {
            return res.status(404).json({
                success: false,
                message: "Resume data not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: resume
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};


exports.getResume = async (req, res) => {
    try {
        const resumeId = req.cookies.resumeId;
        if (!resumeId) {
            return res.status(400).json({ success: false, msg: "Resume ID not found" });
        }
        const resume = await Resume.findOne({ uuid: resumeId });
        if (!resume) {
            return res.status(202).json({ success: false, msg: "Resume not found" });
        }
        if (!resume.data) {
            return res.status(404).json({ success: false, msg: "Resume data not found" });
        }
        return res.status(200).json({ success: true, data: resume });
    } catch (error) {
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}

exports.downloadResume = async (req, res) => {
    try {
        const resumeId = req.cookies.resumeId;
        if (!resumeId) {
            return res.status(400).json({ success: false, msg: "Resume ID not found" });
        }
        const resume = await Resume.findOne({ uuid: resumeId });
        if (!resume) {
            return res.status(202).json({ success: false, msg: "Resume not found" });
        }
        if (!resume.user_id) {
            return res.status(401).json({
                success: false,
                msg: "Login required"
            });
        }
        return res.status(200).json({ success: true, data: resume });
    } catch (error) {
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}