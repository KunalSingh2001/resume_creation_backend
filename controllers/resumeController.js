const { v4: uuidv4 } = require("uuid");
const { ResumeActivity, Resume, Template } = require("../models/index");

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

        return res.status(200).json({ success: true, data: resume });
    } catch (error) {
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}

exports.storeResumeActivity = async (req, res) => {
    try {
        const resumeId = req.cookies.resumeId;
        const userId = req.user._id;
        const { slug } = req.body;

        let template = await Template.findOne({
            slug: slug
        });

        const resume = await Resume.findOne({ uuid: resumeId });
        const alredyExits = await ResumeActivity.findOne({
            resume_id: resume._id,
            user_id: userId,
            template_id: template._id,
        })
        if (alredyExits) {
            alredyExits.count += 1;
            await alredyExits.save();
        } else {
            await ResumeActivity.create({
                resume_id: resume._id,
                user_id: userId,
                template_id: template._id,
                count: 1,
            });
        }


        return res.status(200).json({
            success: true,
            message: "Resume activity stored",
        });

    } catch (error) {
        console.log("error", error);
        return res.status(500).json({ success: false, msg: "Something went wrong" });
    }
}