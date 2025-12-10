import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// MongoDB Connection
export async function connectDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/cyclone_sentinel';
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// User Profile Schema
const userProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  pincode: String,
  city: String,
  state: String,
  latitude: Number,
  longitude: Number,
  elderlyAtHome: {
    type: Boolean,
    default: false,
  },
  childrenAtHome: {
    type: Boolean,
    default: false,
  },
  lowLyingArea: {
    type: Boolean,
    default: false,
  },
  hasVehicle: {
    type: Boolean,
    default: false,
  },
});

// Family Member Schema
const familyMemberSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  relation: {
    type: String,
    required: true,
  },
  contact: {
    type: String,
    required: true,
  },
  contactType: {
    type: String,
    default: 'phone',
  },
  location: String,
  status: {
    type: String,
    default: 'pending',
    enum: ['pending', 'safe', 'no-response'],
  },
  lastAlert: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Alert Schema
const alertSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  sentTo: {
    type: Number,
    default: 0,
  },
  receivedBy: {
    type: Number,
    default: 0,
  },
  actions: [String],
});

// Notification Preferences Schema
const notificationPreferencesSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  emailAlerts: {
    type: Boolean,
    default: true,
  },
  smsAlerts: {
    type: Boolean,
    default: true,
  },
  pushNotifications: {
    type: Boolean,
    default: true,
  },
  weeklyDigest: {
    type: Boolean,
    default: false,
  },
});

// IoT Station Schema (NEW - for Firebase sensor data backup)
const iotStationSchema = new mongoose.Schema({
  stationId: {
    type: String,
    required: true,
    unique: true,
  },
  name: String,
  location: {
    latitude: Number,
    longitude: Number,
    city: String,
  },
  latestReading: {
    rainfall: Number,
    windSpeed: Number,
    waterLevel: Number,
    temperature: Number,
    humidity: Number,
    risk: String,
    timestamp: Date,
  },
  historicalData: [{
    rainfall: Number,
    windSpeed: Number,
    waterLevel: Number,
    temperature: Number,
    humidity: Number,
    risk: String,
    timestamp: Date,
  }],
  isActive: {
    type: Boolean,
    default: true,
  },
});

// Create Models
const User = mongoose.model('User', userSchema);
const UserProfile = mongoose.model('UserProfile', userProfileSchema);
const FamilyMember = mongoose.model('FamilyMember', familyMemberSchema);
const Alert = mongoose.model('Alert', alertSchema);
const NotificationPreferences = mongoose.model('NotificationPreferences', notificationPreferencesSchema);
const IotStation = mongoose.model('IotStation', iotStationSchema);

// ============ USER OPERATIONS ============

export const userDb = {
  create: async (name, email, password, phone) => {
    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
    });
    await user.save();
    return user._id;
  },

  findByEmail: async (email) => {
    return await User.findOne({ email }).lean();
  },

  findById: async (id) => {
    return await User.findById(id).select('-password').lean();
  },

  update: async (id, data) => {
    const { name, email, phone } = data;
    return await User.findByIdAndUpdate(
      id,
      { name, email, phone },
      { new: true }
    );
  },

  updatePassword: async (id, newPassword) => {
    const hashedPassword = bcrypt.hashSync(newPassword, 10);
    return await User.findByIdAndUpdate(id, { password: hashedPassword });
  },

  verifyPassword: (password, hashedPassword) => {
    return bcrypt.compareSync(password, hashedPassword);
  },
};

// ============ PROFILE OPERATIONS ============

export const profileDb = {
  create: async (userId, profileData) => {
    const profile = new UserProfile({
      userId,
      ...profileData,
    });
    await profile.save();
    return profile;
  },

  findByUserId: async (userId) => {
    return await UserProfile.findOne({ userId }).lean();
  },

  update: async (userId, profileData) => {
    return await UserProfile.findOneAndUpdate(
      { userId },
      profileData,
      { new: true, upsert: true }
    );
  },
};

// ============ FAMILY MEMBER OPERATIONS ============

export const familyDb = {
  create: async (userId, memberData) => {
    const member = new FamilyMember({
      userId,
      ...memberData,
    });
    await member.save();
    return member._id;
  },

  findByUserId: async (userId) => {
    return await FamilyMember.find({ userId }).sort({ createdAt: -1 }).lean();
  },

  findById: async (id) => {
    return await FamilyMember.findById(id).lean();
  },

  update: async (id, memberData) => {
    return await FamilyMember.findByIdAndUpdate(id, memberData, { new: true });
  },

  updateStatus: async (id, status, lastAlert) => {
    return await FamilyMember.findByIdAndUpdate(
      id,
      { status, lastAlert },
      { new: true }
    );
  },

  delete: async (id) => {
    return await FamilyMember.findByIdAndDelete(id);
  },
};

// ============ ALERT OPERATIONS ============

export const alertDb = {
  create: async (userId, alertData) => {
    const alert = new Alert({
      userId,
      ...alertData,
    });
    await alert.save();
    return alert._id;
  },

  findByUserId: async (userId, limit = 50) => {
    return await Alert.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
  },

  findById: async (id) => {
    return await Alert.findById(id).lean();
  },
};

// ============ NOTIFICATION PREFERENCES OPERATIONS ============

export const notificationDb = {
  create: async (userId) => {
    const prefs = new NotificationPreferences({ userId });
    await prefs.save();
    return prefs;
  },

  findByUserId: async (userId) => {
    return await NotificationPreferences.findOne({ userId }).lean();
  },

  update: async (userId, prefs) => {
    return await NotificationPreferences.findOneAndUpdate(
      { userId },
      prefs,
      { new: true, upsert: true }
    );
  },
};

// ============ IOT STATION OPERATIONS (NEW) ============

export const iotStationDb = {
  create: async (stationData) => {
    const station = new IotStation(stationData);
    await station.save();
    return station;
  },

  findByStationId: async (stationId) => {
    return await IotStation.findOne({ stationId }).lean();
  },

  updateReading: async (stationId, readingData) => {
    const station = await IotStation.findOne({ stationId });
    if (station) {
      // Update latest reading
      station.latestReading = readingData;

      // Add to historical data (keep last 1000 readings)
      station.historicalData.push(readingData);
      if (station.historicalData.length > 1000) {
        station.historicalData.shift();
      }

      await station.save();
      return station;
    }
    return null;
  },

  findAll: async () => {
    return await IotStation.find({ isActive: true }).lean();
  },

  findNearby: async (latitude, longitude, radiusKm = 50) => {
    // Simple distance calculation (can be improved with geospatial queries)
    const stations = await IotStation.find({ isActive: true }).lean();
    return stations.filter(station => {
      if (!station.location?.latitude || !station.location?.longitude) return false;

      const distance = calculateDistance(
        latitude,
        longitude,
        station.location.latitude,
        station.location.longitude
      );

      return distance <= radiusKm;
    });
  },
};

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export { User, UserProfile, FamilyMember, Alert, NotificationPreferences, IotStation };
export default mongoose;
