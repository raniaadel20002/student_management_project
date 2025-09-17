const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { getAllStudents } = require('../controllers');

router.get('/', auth, getAllStudents);

module.exports = router;
