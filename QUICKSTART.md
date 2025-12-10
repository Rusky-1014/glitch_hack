# Cyclone Sentinel - Quick Start Guide

Get the Cyclone Sentinel platform up and running in minutes.

## Overview

Cyclone Sentinel consists of two parts:
- **Frontend**: React + Vite application (port 5173)
- **Backend**: Express.js API server (port 5000)

## Prerequisites

- Node.js 16 or higher
- npm or yarn
- (Windows only) C++ Build Tools for better-sqlite3

## Installation & Setup

### 1. Clone/Download the Project

```bash
cd "C:\Users\Admin\Desktop\Sanjay vit stuff\gltch"
```

### 2. Install Frontend Dependencies

```bash
# In the root directory
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

**Note for Windows users**: If you get an error installing `better-sqlite3`, you need Visual Studio Build Tools. See `server/README.md` for details.

### 4. Configure Environment Variables

The backend needs environment variables. A `.env` file already exists in the `server` directory with default values:

```bash
# server/.env
PORT=5000
JWT_SECRET=cyclone_sentinel_super_secret_key_2025
OPENWEATHER_API_KEY=demo_key
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

For demo/testing, these defaults work fine. The app will use mock weather data.

## Running the Application

You need to run **both** frontend and backend simultaneously.

### Option 1: Run in Separate Terminals

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

You should see:
```
🌪️  Cyclone Sentinel Server
📡 Server running on port 5000
🔗 API: http://localhost:5000
💾 Database: SQLite (cyclone_sentinel.db)
🔌 Socket.IO ready for real-time updates
```

**Terminal 2 - Frontend:**
```bash
# In the root directory
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Option 2: Use Concurrently (Coming Soon)

We can add a script to run both servers with one command.

## Accessing the Application

1. Open your browser to http://localhost:5173
2. You'll see the landing page
3. Click "Get Started" or "Sign Up"
4. Create an account (demo mode - any email/password works)
5. Complete the onboarding flow
6. Start using the dashboard!

## Default Behavior (Demo Mode)

Since we're using `OPENWEATHER_API_KEY=demo_key`, the application will:
- Use mock weather data showing a cyclone scenario
- Show a high-risk alert on the dashboard
- Display sample forecast data
- Allow you to test all features without a real API key

## Getting Real Weather Data

To use real weather data:

1. Sign up for a free API key at https://openweathermap.org/api
2. Update `server/.env`:
   ```
   OPENWEATHER_API_KEY=your-actual-api-key-here
   ```
3. Restart the backend server
4. Enter your actual city name in the app

## Troubleshooting

### Port Already in Use

**Error**: `EADDRINUSE :::5000` or `EADDRINUSE :::5173`

**Solution**: Another process is using the port. Either:
- Kill the process using that port
- Change the port in `.env` (backend) or `vite.config.js` (frontend)

### Backend Won't Start (Windows)

**Error**: `better-sqlite3` installation failed

**Solution**: Install Windows Build Tools:
```bash
npm install --global windows-build-tools
```

Or see `server/README.md` for alternative solutions.

### Frontend Can't Connect to Backend

**Error**: Network errors in browser console

**Solution**:
1. Make sure backend is running on port 5000
2. Check `server/.env` has `FRONTEND_URL=http://localhost:5173`
3. Clear browser cache and reload

### Database Errors

**Error**: `database is locked`

**Solution**:
1. Close any other processes accessing the database
2. Delete `server/cyclone_sentinel.db` and restart (will create fresh DB)

## Features to Explore

Once running, try these features:

1. **Dashboard** - View current risk level and action checklist
2. **Map Intelligence** - Use the time-travel slider to see past/present/future
3. **Family Safety** - Add family members to your safety network
4. **Alerts Center** - View alert history
5. **Settings** - Configure your profile and notification preferences

## Demo Accounts

The app is currently in demo mode - you don't need specific credentials. Any email format (e.g., `test@example.com`) and password will work for signup/login.

## Next Steps

- Get a real OpenWeatherMap API key for live data
- Add actual family members' contact information
- Customize your risk profile in settings
- Explore the time-travel map feature
- Test the family alert system

## Need Help?

- Check `README.md` for project overview
- See `server/README.md` for detailed backend documentation
- See `UI-UX-IMPLEMENTATION-GUIDE.md` for design details
- Review `CLAUDE.md` for system architecture

## Development Notes

- Frontend hot-reloads on file changes
- Backend auto-restarts with nodemon
- Database is auto-created on first run
- Socket.IO enables real-time features

---

**Ready!** Your Cyclone Sentinel platform is now running. Stay safe! 🌪️
