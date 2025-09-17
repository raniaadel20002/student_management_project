const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { getStudentById } = require('../controllers');

router.get('/:id', auth, getStudentById);

module.exports = router;
