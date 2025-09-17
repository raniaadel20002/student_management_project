const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { addStudent } = require('../controllers');

router.post('/', auth, addStudent);

module.exports = router;
