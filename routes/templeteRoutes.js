const express = require('express');
const router = express.Router();
const templeteController = require('../controllers/templeteController');

// Routes
router.get('/', templeteController.getAlltemplates);
router.get('/:id', templeteController.getTempleteById);
router.post('/', templeteController.createTemplete); // Added for convenience

module.exports = router;
