const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const { getCollection, saveCollection } = require('../config/db');
const redisCache = require('../config/cache');

const uploadCourses = async (req, res) => {
    if (!req.file) return res.status(400).json({ message: "No CSV file uploaded" });

    const results = [];
    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            try {
                // Fetch existing, but CSV upload usually bulk replaces or adds. We will just replace for this test.
                await saveCollection('courses', results);
                // Clear the cache since new data is uploaded
                redisCache.clear();
                
                // Remove temporary uploaded file
                fs.unlinkSync(req.file.path);
                
                res.status(200).json({ message: "Courses uploaded successfully", count: results.length });
            } catch (err) {
                res.status(500).json({ message: "Failed to save courses", error: err.message });
            }
        });
};

const getCourses = async (req, res) => {
    try {
        const { search, category, instructor } = req.query;
        // Generate a cache key based on query parameters
        const cacheKey = `courses_${search || ''}_${category || ''}_${instructor || ''}`;
        
        // Check Redis cache (Memory Simulation)
        const cachedCourses = redisCache.get(cacheKey);
        if (cachedCourses) {
            console.log("Serving from REDIS CACHE");
            return res.status(200).json({ data: cachedCourses, source: 'cache' });
        }

        console.log("Serving from DATABASE (Simulated)");
        // Fetch from DB
        let courses = await getCollection('courses');
        
        // Filtering logic
        if (search) {
            courses = courses.filter(course => 
                (course.title && course.title.toLowerCase().includes(search.toLowerCase())) ||
                (course.description && course.description.toLowerCase().includes(search.toLowerCase()))
            );
        }
        if (category) {
            courses = courses.filter(course => course.category && course.category.toLowerCase() === category.toLowerCase());
        }
        if (instructor) {
            courses = courses.filter(course => course.instructor && course.instructor.toLowerCase() === instructor.toLowerCase());
        }

        // Apply caching
        redisCache.set(cacheKey, courses, 300); // cache for 5 minutes

        res.status(200).json({ data: courses, source: 'database' });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch courses", error: err.message });
    }
};

module.exports = { uploadCourses, getCourses };
