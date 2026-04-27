const fs = require('fs/promises');
const path = require('path');

const DB_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const COURSES_FILE = path.join(DB_DIR, 'courses.json');

const initDB = async () => {
    try {
        await fs.mkdir(DB_DIR, { recursive: true });
        // Initialize files with empty arrays if they don't exist
        for (const file of [USERS_FILE, COURSES_FILE]) {
            try {
                await fs.access(file);
            } catch {
                await fs.writeFile(file, JSON.stringify([]));
            }
        }
    } catch (err) {
        console.error('Failed to initialize simulated database.', err);
    }
};

const getCollection = async (collection) => {
    const file = collection === 'users' ? USERS_FILE : COURSES_FILE;
    try {
        const data = await fs.readFile(file, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const saveCollection = async (collection, data) => {
    const file = collection === 'users' ? USERS_FILE : COURSES_FILE;
    await fs.writeFile(file, JSON.stringify(data, null, 2));
};

module.exports = { initDB, getCollection, saveCollection };
