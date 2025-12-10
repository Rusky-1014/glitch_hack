# MongoDB & Firebase Setup Guide

This guide will help you set up MongoDB for the backend and configure Firebase for real-time IoT sensor data.

## 📦 What's New

The application has been upgraded with:
- **MongoDB** instead of SQLite (no more build tool issues!)
- **Firebase Realtime Database** for live IoT sensor data
- **Leaflet Maps** with OpenWeatherMap layers
- **Real-time updates** via Socket.IO
- **IoT Station Dashboard** with live sensor readings

---

## 🗄️ MongoDB Setup

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Create a free MongoDB Atlas account:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free" and create an account
   - Create a new cluster (Free M0 tier is perfect for development)

2. **Get your connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:<password>@cluster.mongodb.net/`

3. **Update your `.env` file:**
   ```bash
   cd server
   # Edit server/.env
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/cyclone_sentinel?retryWrites=true&w=majority
   ```

4. **Whitelist your IP:**
   - In Atlas, go to "Network Access"
   - Add your current IP address
   - Or allow access from anywhere (0.0.0.0/0) for development

### Option 2: Local MongoDB

1. **Install MongoDB Community Edition:**
   - Download from https://www.mongodb.com/try/download/community
   - Follow installation instructions for your OS

2. **Start MongoDB:**
   ```bash
   # Windows (if installed as service, it starts automatically)
   # Or manually:
   mongod --dbpath C:\data\db

   # macOS/Linux:
   mongod
   ```

3. **Update your `.env` file:**
   ```bash
   MONGODB_URI=mongodb://localhost:27017/cyclone_sentinel
   ```

---

## 🔥 Firebase Setup

Firebase is already configured with the provided credentials, but here's how it works:

### Current Configuration

The app connects to: `https://cyclone-sentinel-default-rtdb.firebaseio.com`

IoT sensor data is read from: `/iot_stations/station1/latestReading`

### Data Structure

The Firebase Realtime Database should have this structure:

```json
{
  "iot_stations": {
    "station1": {
      "name": "Mumbai Coastal Station",
      "location": {
        "latitude": 19.0760,
        "longitude": 72.8777,
        "city": "Mumbai"
      },
      "latestReading": {
        "rainfall": 45,
        "windSpeed": 65,
        "waterLevel": 2.5,
        "temperature": 28,
        "humidity": 85,
        "risk": "high",
        "timestamp": 1702345678000
      },
      "historicalData": [
        {
          "rainfall": 40,
          "windSpeed": 60,
          "waterLevel": 2.3,
          "risk": "high",
          "timestamp": 1702345578000
        }
      ]
    },
    "station2": {
      // ... similar structure
    }
  }
}
```

### Testing Firebase Locally

You can manually add test data to Firebase:

1. Go to https://console.firebase.google.com/
2. Select the "cyclone-sentinel" project
3. Go to "Realtime Database"
4. Add the structure above
5. Your app will automatically receive updates!

### Firebase Rules

For development, the Firebase database rules should allow read access:

```json
{
  "rules": {
    "iot_stations": {
      ".read": true,
      ".write": "auth != null"
    }
  }
}
```

---

## 🗺️ OpenWeatherMap Setup (Optional)

For weather overlay layers on the map:

1. **Sign up for OpenWeatherMap:**
   - Go to https://openweathermap.org/api
   - Create a free account

2. **Get your API key:**
   - Go to your account API keys section
   - Copy your API key

3. **Update frontend `.env`:**
   ```bash
   # Create .env in root directory (if not exists)
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

**Note:** Weather overlay layers (precipitation, clouds, etc.) require a paid OpenWeatherMap plan. The free tier works for weather data API but not for map layers. The app works fine without this - it will just show the base map.

---

## 📦 Installation Steps

### 1. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
# In root directory
npm install
```

### 2. Configure Environment Variables

**Backend (`server/.env`):**
```bash
PORT=5000
JWT_SECRET=cyclone_sentinel_super_secret_key_2025
OPENWEATHER_API_KEY=your_key_here_or_demo_key
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# MongoDB - Choose one:
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/cyclone_sentinel

# OR MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cyclone_sentinel
```

**Frontend (`.env`):**
```bash
VITE_API_URL=http://localhost:5000
VITE_OPENWEATHER_API_KEY=your_key_here
```

### 3. Start the Servers

**Backend:**
```bash
cd server
npm run dev
```

**Frontend:**
```bash
# In root directory
npm run dev
```

---

## ✅ Verification

Once everything is running:

1. **Check backend connection:**
   - Backend should show: "✅ MongoDB connected successfully"
   - Visit: http://localhost:5000/health

2. **Check frontend:**
   - Open: http://localhost:5173
   - Sign up and log in
   - Navigate to "Map & Visual Intelligence"
   - You should see:
     - Interactive Leaflet map
     - IoT sensor cards (real-time if Firebase has data)
     - Weather layer controls

3. **Test real-time updates:**
   - Open Firebase Console
   - Update a value in `/iot_stations/station1/latestReading`
   - Watch the app update automatically!

---

## 🎯 Features Overview

### Interactive Map
- **Base Map**: OpenStreetMap tiles
- **Weather Layers**: Precipitation, Clouds, Temperature, Wind (requires paid OpenWeatherMap)
- **IoT Station Markers**: Color-coded by risk level
- **User Location**: Blue marker with coverage circle
- **Risk Zones**: Circles around high-risk stations

### IoT Sensor Dashboard
- **Real-time Data**: Auto-updates from Firebase
- **Trend Indicators**: Shows if values are increasing/decreasing
- **Multiple Metrics**: Rainfall, Wind Speed, Water Level, Temperature, Humidity
- **Risk Alerts**: Highlights high-risk conditions

### Backend APIs
- **MongoDB Integration**: All user data stored in MongoDB
- **IoT Station APIs**: CRUD operations for station management
- **Real-time Sync**: Socket.IO for instant updates
- **Weather Integration**: OpenWeatherMap API for forecasts

---

## 🔧 Troubleshooting

### MongoDB Connection Issues

**Error:** `MongoServerError: Authentication failed`
- Check your username and password in the connection string
- Ensure special characters in password are URL-encoded

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`
- Local MongoDB is not running
- Start MongoDB service or use MongoDB Atlas

### Firebase Issues

**Error:** `Permission denied`
- Check Firebase database rules
- Ensure read access is allowed

**No data showing:**
- Verify data structure in Firebase Console
- Check browser console for errors
- Ensure Firebase config is correct

### Map Not Showing

**Blank map:**
- Check browser console for errors
- Ensure Leaflet CSS is imported
- Verify internet connection (map tiles load from internet)

**Weather layers not showing:**
- This requires a paid OpenWeatherMap plan
- The app works fine without weather layers - just use base map

---

## 📊 Sample IoT Data for Testing

You can add this to Firebase for testing:

```javascript
// Firebase path: /iot_stations/station1
{
  "name": "Mumbai Coastal Station",
  "location": {
    "latitude": 19.0760,
    "longitude": 72.8777,
    "city": "Mumbai"
  },
  "latestReading": {
    "rainfall": 45,
    "windSpeed": 65,
    "waterLevel": 2.5,
    "temperature": 28,
    "humidity": 85,
    "risk": "high",
    "timestamp": Date.now()
  }
}
```

Update the `timestamp` field periodically to simulate real-time updates!

---

## 🚀 Next Steps

1. Set up MongoDB (Atlas or local)
2. Add test data to Firebase
3. Get OpenWeatherMap API key (optional)
4. Run the app and explore features
5. Test real-time updates by changing Firebase data

---

## 💡 Tips

- Use MongoDB Atlas for easier setup (no local installation needed)
- Firebase data updates are instant - perfect for IoT simulation
- Weather layers are optional - base map works great
- Check browser console for helpful error messages
- Use the browser's Network tab to debug API calls

---

**Ready to go!** Your Cyclone Sentinel now has MongoDB, Firebase, and interactive maps! 🎉
