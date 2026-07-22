const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        default: null
    },
    thumbnail: {
        type: String,
        default: null
    },
    is_premium: {
        type: Boolean,
        default: false
    },
    is_ats_friendly: {
        type: Boolean,
        default: false
    },
    ats_score: {
        type: Number,
        default: 0
    },
    experience_level: {
        type: String,
        enum: ['fresher', 'mid', 'senior'],
        default: null
    },
    category_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    popularity_count: {
        type: Number,
        default: 0
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Template = mongoose.model('Template', templateSchema);

module.exports = Template;
