const express = require('express');
const router = express.Router();
const { signup, login, authMiddleware } = require('../controllers/adminController');

router.post('/signup', signup);
router.post('/login', login);

// A protected test route as requested in the assessment
router.get('/protected-route', authMiddleware, (req, res) => {
    res.json({ message: "You have accessed the protected admin route!" });
});

module.exports = router;
