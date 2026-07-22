const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    google_id: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    first_name: {
        type: String,
        default: null
    },
    last_name: {
        type: String,
        default: null
    },
    email_verified: {
        type: Boolean,
        default: null
    },
    picture: {
        type: String,
        default: null
    },
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

module.exports = User;
