# 🔄 Sync Backend

A simple Express.js backend server for syncing todo tasks with the frontend application.

## 🚀 Features

- **REST API**: Simple endpoints for task synchronization
- **CORS Support**: Configured for frontend communication
- **Health Check**: Server status monitoring
- **TypeScript**: Type-safe development

## 🛠️ Tech Stack

- **Express.js** - Web framework
- **TypeScript** - Type-safe development
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📦 Installation

```bash
cd sync-backend
npm install
```

## 🎯 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

## 🌐 API Endpoints

- `GET /health-check` - Server health status
- `POST /api/task` - Sync task data

## ⚙️ Environment Variables

Create a `.env` file:

```env
PORT=3001
FRONTEND_URL=http://localhost:5173
```

## 🚀 Usage

1. **Development**
   ```bash
   npm run dev
   ```

2. **Production**
   ```bash
   npm run build
   npm start
   ```

Server runs on `http://localhost:3001` by default.

## 📄 License

ISC License
