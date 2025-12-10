import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import { createServer } from 'http';
import { Server } from 'socket.io';
import {
  connectDatabase,
  userDb,
  profileDb,
  familyDb,
  alertDb,
  notificationDb,
  iotStationDb,
} from './database-mongodb.js';
import {
  getCurrentWeather,
  getForecast,
  getRiskAnalysis,
  getWeatherByCoordinates,
} from './weatherService.js';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
await connectDatabase();

// JWT Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Helper function to generate JWT
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ============ AUTHENTICATION ROUTES ============

// Signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = userDb.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // Create user
    const userId = userDb.create(name, email, password, phone);

    // Create default notification preferences
    notificationDb.create(userId);

    const user = userDb.findById(userId);
    const token = generateToken(user);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = userDb.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = userDb.verifyPassword(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
  try {
    const user = userDb.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// ============ USER PROFILE ROUTES ============

// Get user profile
app.get('/api/profile', authenticateToken, (req, res) => {
  try {
    const profile = profileDb.findByUserId(req.user.id);
    res.json(profile || {});
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Create or update user profile
app.post('/api/profile', authenticateToken, (req, res) => {
  try {
    const profileData = {
      pincode: req.body.pincode,
      city: req.body.city,
      state: req.body.state,
      elderlyAtHome: req.body.elderlyAtHome,
      childrenAtHome: req.body.childrenAtHome,
      lowLyingArea: req.body.lowLyingArea,
      hasVehicle: req.body.hasVehicle,
    };

    const existingProfile = profileDb.findByUserId(req.user.id);

    if (existingProfile) {
      profileDb.update(req.user.id, profileData);
      res.json({ message: 'Profile updated successfully' });
    } else {
      profileDb.create(req.user.id, profileData);
      res.status(201).json({ message: 'Profile created successfully' });
    }
  } catch (error) {
    console.error('Save profile error:', error);
    res.status(500).json({ error: 'Failed to save profile' });
  }
});

// ============ FAMILY MEMBER ROUTES ============

// Get all family members
app.get('/api/family', authenticateToken, (req, res) => {
  try {
    const members = familyDb.findByUserId(req.user.id);
    res.json(members);
  } catch (error) {
    console.error('Get family members error:', error);
    res.status(500).json({ error: 'Failed to fetch family members' });
  }
});

// Add family member
app.post('/api/family', authenticateToken, (req, res) => {
  try {
    const memberData = {
      name: req.body.name,
      relation: req.body.relation,
      contact: req.body.contact,
      contactType: req.body.contactType || 'phone',
      location: req.body.location || 'Unknown',
    };

    const memberId = familyDb.create(req.user.id, memberData);
    const member = familyDb.findById(memberId);

    res.status(201).json({
      message: 'Family member added successfully',
      member,
    });
  } catch (error) {
    console.error('Add family member error:', error);
    res.status(500).json({ error: 'Failed to add family member' });
  }
});

// Update family member
app.put('/api/family/:id', authenticateToken, (req, res) => {
  try {
    const memberId = parseInt(req.params.id);
    const member = familyDb.findById(memberId);

    if (!member || member.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Family member not found' });
    }

    const memberData = {
      name: req.body.name,
      relation: req.body.relation,
      contact: req.body.contact,
      contactType: req.body.contactType,
      location: req.body.location,
    };

    familyDb.update(memberId, memberData);
    res.json({ message: 'Family member updated successfully' });
  } catch (error) {
    console.error('Update family member error:', error);
    res.status(500).json({ error: 'Failed to update family member' });
  }
});

// Delete family member
app.delete('/api/family/:id', authenticateToken, (req, res) => {
  try {
    const memberId = parseInt(req.params.id);
    const member = familyDb.findById(memberId);

    if (!member || member.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Family member not found' });
    }

    familyDb.delete(memberId);
    res.json({ message: 'Family member deleted successfully' });
  } catch (error) {
    console.error('Delete family member error:', error);
    res.status(500).json({ error: 'Failed to delete family member' });
  }
});

// Update family member status (after alert)
app.patch('/api/family/:id/status', authenticateToken, (req, res) => {
  try {
    const memberId = parseInt(req.params.id);
    const { status } = req.body;
    const member = familyDb.findById(memberId);

    if (!member || member.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Family member not found' });
    }

    familyDb.updateStatus(memberId, status, new Date().toISOString());

    // Emit socket event for real-time update
    io.to(`user-${req.user.id}`).emit('family-status-update', {
      memberId,
      status,
    });

    res.json({ message: 'Status updated successfully' });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// ============ WEATHER & RISK ROUTES ============

// Get current weather
app.get('/api/weather/current', authenticateToken, async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: 'City parameter is required' });
    }

    const weather = await getCurrentWeather(city);
    res.json(weather);
  } catch (error) {
    console.error('Get weather error:', error);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

// Get weather forecast
app.get('/api/weather/forecast', authenticateToken, async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: 'City parameter is required' });
    }

    const forecast = await getForecast(city);
    res.json(forecast);
  } catch (error) {
    console.error('Get forecast error:', error);
    res.status(500).json({ error: 'Failed to fetch forecast' });
  }
});

// Get risk analysis
app.get('/api/risk/analysis', authenticateToken, async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ error: 'City parameter is required' });
    }

    const profile = profileDb.findByUserId(req.user.id);
    const analysis = await getRiskAnalysis(city, profile);

    // If risk is high, emit socket event
    if (analysis.riskLevel === 'high') {
      io.to(`user-${req.user.id}`).emit('high-risk-alert', analysis);
    }

    res.json(analysis);
  } catch (error) {
    console.error('Get risk analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze risk' });
  }
});

// Get weather by coordinates
app.get('/api/weather/coordinates', authenticateToken, async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const weather = await getWeatherByCoordinates(parseFloat(lat), parseFloat(lon));
    res.json(weather);
  } catch (error) {
    console.error('Get weather by coordinates error:', error);
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

// ============ ALERT ROUTES ============

// Get user's alerts
app.get('/api/alerts', authenticateToken, (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const alerts = alertDb.findByUserId(req.user.id, limit);
    res.json(alerts);
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ error: 'Failed to fetch alerts' });
  }
});

// Create new alert
app.post('/api/alerts', authenticateToken, (req, res) => {
  try {
    const alertData = {
      type: req.body.type,
      title: req.body.title,
      reason: req.body.reason,
      sentTo: req.body.sentTo || 0,
      receivedBy: req.body.receivedBy || 0,
      actions: req.body.actions || [],
    };

    const alertId = alertDb.create(req.user.id, alertData);
    const alert = alertDb.findById(alertId);

    // Emit alert to user's family members via socket
    const familyMembers = familyDb.findByUserId(req.user.id);
    familyMembers.forEach(member => {
      io.emit(`alert-${member.id}`, alert);
    });

    // Emit to user
    io.to(`user-${req.user.id}`).emit('alert-sent', alert);

    res.status(201).json({
      message: 'Alert created successfully',
      alert,
    });
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({ error: 'Failed to create alert' });
  }
});

// Send alert to family
app.post('/api/alerts/send-to-family', authenticateToken, async (req, res) => {
  try {
    const { message, alertType } = req.body;
    const familyMembers = familyDb.findByUserId(req.user.id);

    const alertData = {
      type: alertType || 'manual',
      title: 'Family Safety Alert',
      reason: message,
      sentTo: familyMembers.length,
      receivedBy: 0,
      actions: [],
    };

    const alertId = alertDb.create(req.user.id, alertData);
    const alert = alertDb.findById(alertId);

    // Update family members' last alert time
    familyMembers.forEach(member => {
      familyDb.updateStatus(member.id, 'pending', new Date().toISOString());
    });

    // In a real application, this would send SMS/Email
    // For now, we'll just emit socket events
    familyMembers.forEach(member => {
      io.emit(`family-alert-${member.id}`, {
        from: req.user.email,
        message,
        timestamp: new Date().toISOString(),
      });
    });

    res.json({
      message: 'Alert sent to all family members',
      sentTo: familyMembers.length,
      alert,
    });
  } catch (error) {
    console.error('Send family alert error:', error);
    res.status(500).json({ error: 'Failed to send alert' });
  }
});

// ============ NOTIFICATION PREFERENCES ROUTES ============

// Get notification preferences
app.get('/api/notifications/preferences', authenticateToken, (req, res) => {
  try {
    const prefs = notificationDb.findByUserId(req.user.id);
    if (!prefs) {
      // Create default preferences if none exist
      notificationDb.create(req.user.id);
      const newPrefs = notificationDb.findByUserId(req.user.id);
      return res.json(newPrefs);
    }
    res.json(prefs);
  } catch (error) {
    console.error('Get preferences error:', error);
    res.status(500).json({ error: 'Failed to fetch preferences' });
  }
});

// Update notification preferences
app.put('/api/notifications/preferences', authenticateToken, (req, res) => {
  try {
    const prefs = {
      emailAlerts: req.body.emailAlerts,
      smsAlerts: req.body.smsAlerts,
      pushNotifications: req.body.pushNotifications,
      weeklyDigest: req.body.weeklyDigest,
    };

    notificationDb.update(req.user.id, prefs);
    res.json({ message: 'Preferences updated successfully' });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ error: 'Failed to update preferences' });
  }
});

// ============ USER ROUTES ============

// Update user profile
app.put('/api/user', authenticateToken, (req, res) => {
  try {
    const userData = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
    };

    userDb.update(req.user.id, userData);
    const updatedUser = userDb.findById(req.user.id);

    res.json({
      message: 'User updated successfully',
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
      },
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Change password
app.post('/api/user/change-password', authenticateToken, (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new password are required' });
    }

    const user = userDb.findByEmail(req.user.email);
    const validPassword = userDb.verifyPassword(currentPassword, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }

    userDb.updatePassword(req.user.id, newPassword);
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Failed to change password' });
  }
});

// ============ IOT STATION ROUTES ============

// Get all active IoT stations
app.get('/api/iot/stations', authenticateToken, async (req, res) => {
  try {
    const stations = await iotStationDb.findAll();
    res.json(stations);
  } catch (error) {
    console.error('Get stations error:', error);
    res.status(500).json({ error: 'Failed to fetch IoT stations' });
  }
});

// Get specific IoT station
app.get('/api/iot/stations/:stationId', authenticateToken, async (req, res) => {
  try {
    const station = await iotStationDb.findByStationId(req.params.stationId);
    if (!station) {
      return res.status(404).json({ error: 'Station not found' });
    }
    res.json(station);
  } catch (error) {
    console.error('Get station error:', error);
    res.status(500).json({ error: 'Failed to fetch station' });
  }
});

// Get nearby IoT stations
app.get('/api/iot/stations/nearby', authenticateToken, async (req, res) => {
  try {
    const { latitude, longitude, radius } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: 'Latitude and longitude are required' });
    }

    const stations = await iotStationDb.findNearby(
      parseFloat(latitude),
      parseFloat(longitude),
      radius ? parseInt(radius) : 50
    );

    res.json(stations);
  } catch (error) {
    console.error('Get nearby stations error:', error);
    res.status(500).json({ error: 'Failed to fetch nearby stations' });
  }
});

// Update IoT station reading (for Firebase sync)
app.post('/api/iot/stations/:stationId/reading', async (req, res) => {
  try {
    const { stationId } = req.params;
    const readingData = {
      rainfall: req.body.rainfall,
      windSpeed: req.body.windSpeed,
      waterLevel: req.body.waterLevel,
      temperature: req.body.temperature,
      humidity: req.body.humidity,
      risk: req.body.risk,
      timestamp: new Date(req.body.timestamp || Date.now()),
    };

    const station = await iotStationDb.updateReading(stationId, readingData);

    if (!station) {
      return res.status(404).json({ error: 'Station not found' });
    }

    // Emit real-time update via Socket.IO
    io.emit('iot-reading-update', {
      stationId,
      reading: readingData,
    });

    res.json({ message: 'Reading updated successfully', station });
  } catch (error) {
    console.error('Update reading error:', error);
    res.status(500).json({ error: 'Failed to update reading' });
  }
});

// ============ SOCKET.IO CONNECTION ============

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Join user-specific room
  socket.on('join', (userId) => {
    socket.join(`user-${userId}`);
    console.log(`User ${userId} joined their room`);
  });

  // Real-time weather updates
  socket.on('request-weather-update', async (data) => {
    try {
      const { city } = data;
      const weather = await getCurrentWeather(city);
      socket.emit('weather-update', weather);
    } catch (error) {
      socket.emit('weather-error', { error: 'Failed to fetch weather' });
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// ============ HEALTH CHECK ============

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Cyclone Sentinel API',
    version: '1.0.0',
    status: 'running',
  });
});

// ============ START SERVER ============

httpServer.listen(PORT, () => {
  console.log(`\n🌪️  Cyclone Sentinel Server`);
  console.log(`📡 Server running on port ${PORT}`);
  console.log(`🔗 API: http://localhost:${PORT}`);
  console.log(`💾 Database: SQLite (cyclone_sentinel.db)`);
  console.log(`🔌 Socket.IO ready for real-time updates\n`);
});

export default app;
