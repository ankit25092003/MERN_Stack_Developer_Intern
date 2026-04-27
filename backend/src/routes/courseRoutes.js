const express = require('express');
const multer = require('multer');
const router = express.Router();
const { uploadCourses, getCourses } = require('../controllers/courseController');
const { authMiddleware } = require('../controllers/adminController');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', authMiddleware, upload.single('file'), uploadCourses);
router.get('/', getCourses);

module.exports = router;
