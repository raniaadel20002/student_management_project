const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { editStudent } = require('../controllers');

router.put('/:id', auth, editStudent);

module.exports = router;
