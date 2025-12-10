# Cyclone Sentinel Server

Backend API server for the Cyclone Sentinel platform.

## Features

- RESTful API with Express.js
- JWT-based authentication
- SQLite database with better-sqlite3
- Real-time updates with Socket.IO
- Weather data integration (OpenWeatherMap API)
- AI-powered risk analysis
- Family safety network management

## Prerequisites

- Node.js 16+
- npm or yarn

### Windows Users: C++ Build Tools

The `better-sqlite3` package requires native compilation. On Windows, you need to install build tools:

**Option 1: Install Visual Studio Build Tools (Recommended)**
```bash
npm install --global windows-build-tools
```

**Option 2: Install Visual Studio 2022**
Install Visual Studio 2022 Community Edition with the "Desktop development with C++" workload.

**Option 3: Use sql.js (Pure JavaScript Alternative)**
If you can't install build tools, you can modify package.json to use `sql.js` instead of `better-sqlite3`:
```json
"dependencies": {
  "sql.js": "^1.8.0",
  // Remove or comment out better-sqlite3
}
```

Then update database.js to use sql.js instead.

## Installation

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration (optional for demo):
   - `OPENWEATHER_API_KEY`: Get free API key from https://openweathermap.org/api
   - `JWT_SECRET`: Change to a random secure string in production
   - `PORT`: Default is 5000

## Running the Server

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on http://localhost:5000 (or your configured PORT).

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user (requires auth)

### User Profile
- `GET /api/profile` - Get user profile
- `POST /api/profile` - Create or update profile
- `PUT /api/user` - Update user info
- `POST /api/user/change-password` - Change password

### Family Safety Network
- `GET /api/family` - Get all family members
- `POST /api/family` - Add family member
- `PUT /api/family/:id` - Update family member
- `DELETE /api/family/:id` - Remove family member
- `PATCH /api/family/:id/status` - Update member status

### Weather & Risk Analysis
- `GET /api/weather/current?city=Mumbai` - Get current weather
- `GET /api/weather/forecast?city=Mumbai` - Get weather forecast
- `GET /api/risk/analysis?city=Mumbai` - Get AI risk analysis
- `GET /api/weather/coordinates?lat=19.0760&lon=72.8777` - Weather by coordinates

### Alerts
- `GET /api/alerts` - Get user's alert history
- `POST /api/alerts` - Create new alert
- `POST /api/alerts/send-to-family` - Send alert to all family members

### Notifications
- `GET /api/notifications/preferences` - Get notification preferences
- `PUT /api/notifications/preferences` - Update preferences

### Health Check
- `GET /health` - Server health check
- `GET /` - API info

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Database Schema

The SQLite database (`cyclone_sentinel.db`) includes:

- **users** - User accounts with credentials
- **user_profiles** - Location and risk profile data
- **family_members** - User's safety network contacts
- **alerts** - Alert history and tracking
- **notification_preferences** - User notification settings

## Socket.IO Events

### Client → Server
- `join` - Join user-specific room
- `request-weather-update` - Request real-time weather data

### Server → Client
- `weather-update` - Real-time weather data
- `high-risk-alert` - High risk detected notification
- `family-status-update` - Family member status changed
- `alert-sent` - Alert successfully sent
- `family-alert-{memberId}` - Alert received for family member

## Weather API

The server uses OpenWeatherMap API for weather data. When `OPENWEATHER_API_KEY=demo_key`, it uses mock data for testing.

To use real weather data:
1. Sign up at https://openweathermap.org/api
2. Get your free API key
3. Update `.env` with `OPENWEATHER_API_KEY=your-actual-key`

## Risk Analysis Algorithm

The risk analysis engine considers:
- Wind speed (km/h)
- Rainfall intensity
- Humidity levels
- User profile factors (elderly, children, low-lying area, vehicle ownership)

Risk levels: **Low**, **Medium**, **High**

## Development

The server uses ES modules (`type: "module"` in package.json).

File structure:
- `server.js` - Main server and route definitions
- `database.js` - SQLite database operations
- `weatherService.js` - Weather API integration and risk analysis

## Troubleshooting

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
Solution: Change PORT in `.env` or kill the process using port 5000

### Database Locked
```
SqliteError: database is locked
```
Solution: Close other connections to the database or restart the server

### JWT Token Invalid
```
Error: Invalid or expired token
```
Solution: Login again to get a fresh token

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Change `JWT_SECRET` to a secure random string
3. Use a real `OPENWEATHER_API_KEY`
4. Consider using PostgreSQL or MySQL for production instead of SQLite
5. Add rate limiting and security headers
6. Use HTTPS and secure cookies
7. Set up proper logging and monitoring

## License

See root LICENSE file.
