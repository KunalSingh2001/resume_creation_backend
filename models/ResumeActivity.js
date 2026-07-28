const mongoose = require("mongoose");

const ResumeActivitySchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        resume_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Resume",
            required: true,
        },

        template_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Template",
            required: true,
        },

        count: {
            type: Number,
            default: 1,
            min: 1,
        },

        action: {
            type: String,
            enum: ["download"],
            default: "download",
        },
    },
    {
        timestamps: true,
    }
);

const ResumeActivity = mongoose.model("ResumeActivity", ResumeActivitySchema);

module.exports = ResumeActivity;