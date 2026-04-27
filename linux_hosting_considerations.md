# Part 2c: Linux Hosting Considerations

When deploying a MERN stack application on a Linux server (e.g., Ubuntu via AWS EC2, DigitalOcean Droplet), several components must be configured to ensure performance, reliability, and security.

### 1. Process Manager (PM2)
**Node.js Process Management**: Node.js applications run on a single thread. If an error occurs, the server crashes. PM2 is a production process manager that keeps applications alive forever, reloads them without downtime, and facilitates system logging.
- `pm2 start server.js --name "mern-backend" --watch`
- PM2 can also handle clustered mode to utilize all CPU cores, improving backend throughput under load.

### 2. Reverse Proxy (Nginx)
**Handling Traffic:** Nginx sits in front of the Node.js application and Next.js frontend, forwarding client requests to the respective internal application ports (e.g., Frontend on 3000, Backend on 5000).
- **SSL Termination:** Nginx handles HTTPS decryption (e.g., using Let's Encrypt / Certbot), reducing CPU load on the Node.js instances.
- **Static Assets:** Nginx can map directly to Next.js static asset folders (`_next/static`) allowing for incredibly fast caching and reduced hits on the application layer.

### 3. Environment Variables
Security dictates that secrets like `JWT_SECRET`, `MONGO_URI`, and `GEMINI_API_KEY` are never committed to version control. On Linux, these should be securely stored in a `.env` file and restricted by permissions using `chmod 600 .env` or orchestrated securely within Docker Swarm / Kubernetes Secrets if containerized.

### 4. Strategies for Managing Multiple Projects on the Same Server
If you are deploying multiple applications on a single Linux server, follow these approaches:
- **Port Allocation**: Ensure each backend and frontend listens on a unique internal port.
- **Nginx Server Blocks**: Configure independent Nginx `server {}` blocks with distinct `server_name` domains/subdomains routing to their specific internal ports using `proxy_pass`.
- **Dockerization (Preferred)**: Wrap each application in a Docker container and use a networking proxy container like Traefik or an Nginx reverse-proxy container. This guarantees isolation between environments, prevents dependency overlaps, and avoids process manager conflicts.
