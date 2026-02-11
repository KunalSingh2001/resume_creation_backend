const express = require('express');
const router = express.Router();
const templateController = require('../controllers/templateController');

// Routes
router.get('/', templateController.getAllTemplates);
router.get('/categories', templateController.getAllCategories);
router.get('/:id', templateController.getTemplateById);

module.exports = router;
