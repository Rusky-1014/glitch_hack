# 🌪️ Cyclone Sentinel - START HERE!

Welcome to your upgraded Cyclone Sentinel platform! This guide will get you up and running in 10 minutes.

---

## 🎯 What You Have Now

Your application now includes:

✅ **MongoDB Database** - No build tools needed!
✅ **Firebase Real-time IoT** - Live sensor data streaming
✅ **Interactive Maps** - Leaflet with weather layers
✅ **OpenWeatherMap Integration** - Real weather data
✅ **Socket.IO** - Real-time updates
✅ **Complete Backend API** - 25+ endpoints

---

## ⚡ Quick Start (3 Steps)

### Step 1: Setup MongoDB (Choose One)

**Option A: MongoDB Atlas (Easiest - Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account → Create cluster (M0 Free)
3. Get connection string → Update `server/.env`:
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/cyclone_sentinel
   ```
4. Whitelist your IP in Network Access

**Option B: Local MongoDB**
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. Keep `server/.env` as:
   ```
   MONGODB_URI=mongodb://localhost:27017/cyclone_sentinel
   ```

### Step 2: Install Dependencies

```bash
# Backend dependencies
cd server
npm install

# Frontend dependencies (go back to root)
cd ..
npm install
```

### Step 3: Run the App

**Windows - Use the batch script:**
```bash
# Double-click start-dev.bat
# OR run in terminal:
start-dev.bat
```

**Manual Start:**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend (in root directory)
npm run dev
```

### Step 4: Open Browser

Navigate to: **http://localhost:5173**

---

## 🎮 First-Time Usage

1. **Sign Up** - Create your account
2. **Onboarding** - Set location and risk profile
3. **Dashboard** - See your risk level
4. **Map Intelligence** - Check out the interactive map with live IoT data!

---

## 🔥 Firebase is Pre-Configured!

The app connects to Firebase automatically:
- Project: `cyclone-sentinel`
- Database: `https://cyclone-sentinel-default-rtdb.firebaseio.com`

### Add Test Data to Firebase

1. Go to https://console.firebase.google.com/
2. Select "cyclone-sentinel" project
3. Open "Realtime Database"
4. Add this structure:

```json
{
  "iot_stations": {
    "station1": {
      "latestReading": {
        "rainfall": 45,
        "windSpeed": 65,
        "waterLevel": 2.5,
        "temperature": 28,
        "humidity": 85,
        "risk": "high",
        "timestamp": 1702345678000
      }
    }
  }
}
```

5. Watch your app update in real-time! 🎉

---

## 🗺️ OpenWeatherMap (Optional)

For weather data API (free):

1. Sign up at https://openweathermap.org/api
2. Get API key
3. Update `server/.env`:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```

**Note:** Weather map layers require a paid plan. The app works fine without them!

---

## ✅ Verify Everything Works

### Backend Check:
```bash
# Should show: "✅ MongoDB connected successfully"
# Visit: http://localhost:5000/health
```

### Frontend Check:
```
# Should show sign up page
# Visit: http://localhost:5173
```

### Features to Test:
- ✅ Sign up / Login
- ✅ Dashboard shows risk cards
- ✅ **Map Intelligence** - Interactive map
- ✅ **IoT Sensor Card** - Real-time data (if Firebase has data)
- ✅ Family Safety - Add members
- ✅ Alerts Center - View history

---

## 🚨 Common Issues

### "MongoDB connection failed"
- **Local MongoDB**: Make sure MongoDB service is running
- **Atlas**: Check connection string, whitelist IP

### "npm install failed"
- Delete `node_modules` folders
- Run `npm install` again

### "Port already in use"
- Change `PORT=5000` in `server/.env` to another port
- Update `VITE_API_URL` in frontend `.env`

### "Map not showing"
- Check browser console for errors
- Make sure internet connection is active (map tiles load from internet)

### "No sensor data showing"
- Add test data to Firebase (see above)
- Check Firebase Console for errors

---

## 📚 Documentation

Detailed guides available:
- `MONGODB-FIREBASE-SETUP.md` - Complete setup instructions
- `IMPLEMENTATION-SUMMARY.md` - All new features explained
- `server/README.md` - Backend API documentation
- `README.md` - Project overview

---

## 🎯 What to Explore

### 1. Interactive Map
- Go to "Map & Visual Intelligence"
- See IoT stations on map
- Click markers for details
- Toggle weather layers

### 2. Live IoT Dashboard
- View real-time sensor data
- Watch values update automatically
- See trend indicators (↑↓)
- Get risk alerts

### 3. Risk Analysis
- Dashboard shows current risk
- AI explains why risk is high/medium/low
- Action checklist based on conditions

### 4. Family Safety
- Add family members
- Send alerts to everyone at once
- Track who responded

---

## 🛠️ Development Tips

### VS Code Setup
1. Install extensions: ESLint, Prettier
2. Open terminal: Ctrl + `
3. Split terminal for backend/frontend

### Firebase Real-time Testing
```javascript
// Update a value in Firebase Console
// Watch the browser update instantly!
```

### MongoDB GUI
- Use MongoDB Compass for local DB
- Use Atlas web interface for cloud

### API Testing
- Use Postman or Thunder Client
- All endpoints documented in `server/README.md`

---

## 🚀 Next Steps After Setup

1. **Add More IoT Stations**
   - Add `station2`, `station3` to Firebase
   - They'll appear on map automatically!

2. **Get Real Weather Data**
   - Add OpenWeatherMap API key
   - See actual forecasts for your city

3. **Customize Risk Profiles**
   - Update your profile in Settings
   - See how risk changes

4. **Invite Family Members**
   - Add contacts
   - Test alert system

5. **Explore the Code**
   - Check `src/components/WeatherMap.jsx` - Beautiful map code
   - See `src/config/firebase.js` - Firebase integration
   - Read `server/database-mongodb.js` - MongoDB schemas

---

## 📞 Need Help?

1. **Check browser console** (F12) for errors
2. **Check server logs** in terminal
3. **Read error messages** - they usually tell you what's wrong!
4. **Review documentation** files
5. **Check Firebase Console** for data issues

---

## ✨ Cool Features to Try

### Real-time Magic:
1. Open app in two browser windows
2. Update Firebase data in one window
3. Watch both windows update! 🪄

### Map Exploration:
1. Click different weather layer buttons
2. Zoom into stations
3. Click markers for detailed popups

### Risk Simulation:
1. Change `windSpeed` to 100 in Firebase
2. Watch risk level jump to HIGH
3. See red circles appear on map

---

## 🎉 You're All Set!

Your Cyclone Sentinel platform is now:
- ✅ Connected to MongoDB
- ✅ Streaming Firebase IoT data
- ✅ Showing interactive maps
- ✅ Ready for development

**Enjoy building!** 🚀🌪️

---

**Quick Commands:**

```bash
# Start everything (Windows)
start-dev.bat

# Backend only
cd server && npm run dev

# Frontend only
npm run dev

# Install dependencies
npm install && cd server && npm install

# Check if MongoDB is running
# Windows: services.msc → look for MongoDB
# Mac/Linux: sudo systemctl status mongod
```

---

**Happy Coding!** 💻☁️🌊
