const express = require('express');
const { getMessages, createMessage } = require('../controllers/messageController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getMessages);
router.post('/', createMessage);

module.exports = router;
