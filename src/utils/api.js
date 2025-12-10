// API Utility for Cyclone Sentinel
// Handles all communication with the backend server

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Helper function to get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `HTTP error! status: ${response.status}`);
  }

  return data;
};

// Helper function to make authenticated requests
const fetchWithAuth = async (endpoint, options = {}) => {
  const token = getAuthToken();

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  return handleResponse(response);
};

// ============ AUTHENTICATION API ============

export const authApi = {
  signup: async (userData) => {
    return fetchWithAuth('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials) => {
    const data = await fetchWithAuth('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (data.token) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }

    return data;
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  getCurrentUser: async () => {
    return fetchWithAuth('/api/auth/me');
  },

  isAuthenticated: () => {
    return !!getAuthToken();
  },

  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};

// ============ USER PROFILE API ============

export const profileApi = {
  get: async () => {
    return fetchWithAuth('/api/profile');
  },

  save: async (profileData) => {
    return fetchWithAuth('/api/profile', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  },

  updateUser: async (userData) => {
    return fetchWithAuth('/api/user', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  changePassword: async (passwords) => {
    return fetchWithAuth('/api/user/change-password', {
      method: 'POST',
      body: JSON.stringify(passwords),
    });
  },
};

// ============ FAMILY SAFETY API ============

export const familyApi = {
  getAll: async () => {
    return fetchWithAuth('/api/family');
  },

  add: async (memberData) => {
    return fetchWithAuth('/api/family', {
      method: 'POST',
      body: JSON.stringify(memberData),
    });
  },

  update: async (id, memberData) => {
    return fetchWithAuth(`/api/family/${id}`, {
      method: 'PUT',
      body: JSON.stringify(memberData),
    });
  },

  delete: async (id) => {
    return fetchWithAuth(`/api/family/${id}`, {
      method: 'DELETE',
    });
  },

  updateStatus: async (id, status) => {
    return fetchWithAuth(`/api/family/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};

// ============ WEATHER & RISK API ============

export const weatherApi = {
  getCurrentWeather: async (city) => {
    return fetchWithAuth(`/api/weather/current?city=${encodeURIComponent(city)}`);
  },

  getForecast: async (city) => {
    return fetchWithAuth(`/api/weather/forecast?city=${encodeURIComponent(city)}`);
  },

  getRiskAnalysis: async (city) => {
    return fetchWithAuth(`/api/risk/analysis?city=${encodeURIComponent(city)}`);
  },

  getWeatherByCoordinates: async (lat, lon) => {
    return fetchWithAuth(`/api/weather/coordinates?lat=${lat}&lon=${lon}`);
  },
};

// ============ ALERTS API ============

export const alertsApi = {
  getAll: async (limit = 50) => {
    return fetchWithAuth(`/api/alerts?limit=${limit}`);
  },

  create: async (alertData) => {
    return fetchWithAuth('/api/alerts', {
      method: 'POST',
      body: JSON.stringify(alertData),
    });
  },

  sendToFamily: async (message, alertType = 'manual') => {
    return fetchWithAuth('/api/alerts/send-to-family', {
      method: 'POST',
      body: JSON.stringify({ message, alertType }),
    });
  },
};

// ============ NOTIFICATIONS API ============

export const notificationsApi = {
  getPreferences: async () => {
    return fetchWithAuth('/api/notifications/preferences');
  },

  updatePreferences: async (prefs) => {
    return fetchWithAuth('/api/notifications/preferences', {
      method: 'PUT',
      body: JSON.stringify(prefs),
    });
  },
};

// ============ SOCKET.IO HELPER ============

export const createSocketConnection = () => {
  // Socket.IO connection can be initialized in the App component
  // This is a helper to get the Socket.IO client URL
  return API_BASE_URL;
};

// ============ IOT STATIONS API ============

export const iotApi = {
  getAll: async () => {
    return fetchWithAuth('/api/iot/stations');
  },

  getStation: async (stationId) => {
    return fetchWithAuth(`/api/iot/stations/${stationId}`);
  },

  getNearby: async (latitude, longitude, radius = 50) => {
    return fetchWithAuth(`/api/iot/stations/nearby?latitude=${latitude}&longitude=${longitude}&radius=${radius}`);
  },

  updateReading: async (stationId, readingData) => {
    return fetchWithAuth(`/api/iot/stations/${stationId}/reading`, {
      method: 'POST',
      body: JSON.stringify(readingData),
    });
  },
};

// Export default object with all APIs
export default {
  auth: authApi,
  profile: profileApi,
  family: familyApi,
  weather: weatherApi,
  alerts: alertsApi,
  notifications: notificationsApi,
  iot: iotApi,
  createSocketConnection,
};
