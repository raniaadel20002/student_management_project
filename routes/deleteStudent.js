const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { deleteStudent } = require('../controllers');

router.delete('/:id', auth, deleteStudent);

module.exports = router;
