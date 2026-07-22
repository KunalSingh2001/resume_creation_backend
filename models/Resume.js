const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
    uuid: {
        type: String,
        required: true,
        unique: true
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    data: {
        type: Object,
        default: {}
    }
}, {
    timestamps: true
});

const Resume = mongoose.model("Resume", ResumeSchema);

module.exports = Resume;