const { Template, Category } = require('../models/associations');
const { Op } = require('sequelize');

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
        const offset = (parsedPage - 1) * parsedLimit;

        const whereClause = { is_active: true };

        if (search) {
            whereClause.title = { [Op.like]: `%${search}%` };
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

        let orderClause = [['createdAt', 'DESC']];

        if (sort === 'popular') {
            orderClause = [['popularity_count', 'DESC']];
        } else if (sort === 'ats_score') {
            orderClause = [['ats_score', 'DESC']];
        } else if (sort === 'oldest') {
            orderClause = [['createdAt', 'ASC']];
        }

        const { count, rows } = await Template.findAndCountAll({
            where: whereClause,
            include: [{
                model: Category,
                attributes: ['id', 'name', 'slug']
            }],
            order: orderClause,
            limit: parsedLimit,
            offset: offset,
            distinct: true
        });

        res.json({
            totalItems: count,
            totalPages: Math.ceil(count / parsedLimit),
            currentPage: parsedPage,
            templates: rows
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
};

exports.getTemplateById = async (req, res) => {
    try {
        const template = await Template.findByPk(req.params.id, {
            include: [{ model: Category, attributes: ['id', 'name', 'slug'] }]
        });

        if (!template) {
            return res.status(404).json({ message: 'Template not foundd' });
        }

        // Increment popularity count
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
        const categories = await Category.findAll({
            order: [['createdAt', 'DESC']]
        });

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