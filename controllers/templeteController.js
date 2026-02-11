const Templete = require('../models/Templete');

exports.getAlltemplates = async (req, res) => {
    try {
        const templates = await Templete.findAll();
        res.json(templates);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
};

exports.getTempleteById = async (req, res) => {
    try {
        res.json({
            message: 'Templete found'
        });
        const templete = await Templete.findByPk(req.params.id);
        if (!templete) {
            return res.status(404).json({ message: 'Templete not founddff' });
        }
        res.json(templete);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
};

exports.createTemplete = async (req, res) => {
    try {
        const { title, imageUrl, content } = req.body;
        const newTemplete = await Templete.create({
            title,
            imageUrl,
            content
        });
        res.status(201).json(newTemplete);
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
