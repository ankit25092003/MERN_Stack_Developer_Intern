# MERN Full-Stack Technical Assessment Completion

This repository contains the complete solution for the MERN Full-stack assignment. 

## Structure
- `/backend`: Node.js Express server running simulated MongoDB, Redis memory caches, JWT authentication, and mocked Gemini AI responses.
- `/sampleuniproject-waygood-sampleuniproject`: Next.js frontend integrating Redux-like Zustand State Management, JWT Auth, Client-side caching (sessionStorage), and consuming the backend APIs.
- `/docs` or Root: Documentation explaining Linux hosting scenarios and Kafka event-driven architectures.

## Docker Setup Instructions

A complete multi-service orchestration is provided via `docker-compose`.

### Build the Docker Image
To build the images for both the frontend and the backend simultaneously:
```bash
docker-compose build
```

### Run the Container
To run the cluster asynchronously and map local ports cleanly:
```bash
docker-compose up -d
```
The Frontend will be exposed on `http://localhost:3000` and the Backend API on `http://localhost:5000`.

### Stopping the Stack
```bash
docker-compose down
```
