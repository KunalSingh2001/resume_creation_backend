const { Category, Template } = require('./models');
const { connectDB } = require('./config/database');
const mongoose = require('mongoose');

const seedData = async () => {
    try {
        await connectDB();
        console.log('Database connected.');

        await Category.deleteMany({});
        await Template.deleteMany({});
        console.log('Collections cleared.');

        // Create Categories
        const categories = await Category.insertMany([
            { name: 'Creative', slug: 'creative' },
            { name: 'Professional', slug: 'professional' },
            { name: 'Modern', slug: 'modern' },
            { name: 'Simple', slug: 'simple' }
        ]);

        console.log('Categories created');

        // Create Templates
        await Template.insertMany([
            {
                title: 'Creative Designer Resume',
                slug: 'creative-designer-resume',
                description: 'A colorful and creative resume template for designers.',
                thumbnail: 'https://via.placeholder.com/300x400',
                is_premium: true,
                is_ats_friendly: false,
                ats_score: 60,
                experience_level: 'mid',
                category_id: categories[0]._id,
                popularity_count: 120,
                is_active: true
            },
            {
                title: 'Professional Manager Resume',
                slug: 'professional-manager-resume',
                description: 'A clean and professional resume for managers.',
                thumbnail: 'https://via.placeholder.com/300x400',
                is_premium: false,
                is_ats_friendly: true,
                ats_score: 95,
                experience_level: 'senior',
                category_id: categories[1]._id,
                popularity_count: 80,
                is_active: true
            },
            {
                title: 'Modern Developer Resume',
                slug: 'modern-developer-resume',
                description: 'A modern resume template for software developers.',
                thumbnail: 'https://via.placeholder.com/300x400',
                is_premium: true,
                is_ats_friendly: true,
                ats_score: 85,
                experience_level: 'mid',
                category_id: categories[2]._id,
                popularity_count: 150,
                is_active: true
            },
            {
                title: 'Simple Student Resume',
                slug: 'simple-student-resume',
                description: 'A simple and easy-to-read resume for students.',
                thumbnail: 'https://via.placeholder.com/300x400',
                is_premium: false,
                is_ats_friendly: true,
                ats_score: 90,
                experience_level: 'fresher',
                category_id: categories[3]._id,
                popularity_count: 200,
                is_active: true
            }
        ]);

        console.log('Templates created');
        console.log('Seeding complete!');
        process.exit();

    } catch (err) {
        console.error('Error seeding data:', err);
        process.exit(1);
    }
};

seedData();
