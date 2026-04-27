// Simulated Redis Cache Implementation using Javascript Map
class CacheManager {
    constructor() {
        this.cache = new Map();
    }

    set(key, value, ttlSeconds = 60 * 5) {
        const expiresAt = Date.now() + ttlSeconds * 1000;
        this.cache.set(key, { value, expiresAt });
    }

    get(key) {
        const data = this.cache.get(key);
        if (!data) return null;
        
        if (Date.now() > data.expiresAt) {
            this.cache.delete(key);
            return null;
        }
        return data.value;
    }

    clear() {
        this.cache.clear();
    }
}

const redisCache = new CacheManager();
module.exports = redisCache;
