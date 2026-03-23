# Overleaf Clone - Collaborative LaTeX Editor

A full-stack collaborative LaTeX editor built with React, TypeScript, Node.js, Express, and MongoDB.

## Quick Start

### Using Docker
```bash
docker-compose up
```

### Local Development

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:3000

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Runs on http://localhost:5000

## Features
- User registration & login with JWT
- Create/edit/delete/archive projects
- Search and filter projects
- Grid and list view toggle
- Share projects with collaborators
- Responsive design (mobile, tablet, desktop)
- Real-time notifications
- Socket.io ready for real-time collaboration
