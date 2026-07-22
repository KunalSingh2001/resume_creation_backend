const { Template, Category } = require('../models');

exports.getAllTemplates = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search,
            category_id,
            experience_level,
            is_premium,
            is_ats_friendly,
            sort
        } = req.query;

        const parsedPage = parseInt(page);
        const parsedLimit = parseInt(limit);
        const skip = (parsedPage - 1) * parsedLimit;

        const whereClause = { is_active: true };

        if (search) {
            whereClause.title = { $regex: search, $options: 'i' };
        }

        if (category_id) {
            whereClause.category_id = category_id;
        }

        if (experience_level) {
            whereClause.experience_level = experience_level;
        }

        if (is_premium !== undefined) {
            whereClause.is_premium = is_premium === 'true';
        }

        if (is_ats_friendly !== undefined) {
            whereClause.is_ats_friendly = is_ats_friendly === 'true';
        }

        let sortClause = { createdAt: -1 };

        if (sort === 'popular') {
            sortClause = { popularity_count: -1 };
        } else if (sort === 'ats_score') {
            sortClause = { ats_score: -1 };
        } else if (sort === 'oldest') {
            sortClause = { createdAt: 1 };
        }

        const count = await Template.countDocuments(whereClause);
        const templates = await Template.find(whereClause)
            .populate('category_id', 'id name slug')
            .sort(sortClause)
            .skip(skip)
            .limit(parsedLimit);

        res.json({
            totalItems: count,
            totalPages: Math.ceil(count / parsedLimit),
            currentPage: parsedPage,
            templates
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
};

exports.getTemplateById = async (req, res) => {
    try {
        const template = await Template.findById(req.params.id)
            .populate('category_id', 'id name slug');

        if (!template) {
            return res.status(404).json({ message: 'Template not found' });
        }

        template.popularity_count += 1;
        await template.save();

        res.json(template);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
};

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalItems: categories.length,
            categories
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};