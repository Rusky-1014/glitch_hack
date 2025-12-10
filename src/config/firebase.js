import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, off } from 'firebase/database';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbeqjZlQV3S9kf3GsbAFr2VSIyjvD7NJ0",
  authDomain: "cyclone-sentinel.firebaseapp.com",
  databaseURL: "https://cyclone-sentinel-default-rtdb.firebaseio.com",
  projectId: "cyclone-sentinel",
  storageBucket: "cyclone-sentinel.firebasestorage.app",
  messagingSenderId: "295087540720",
  appId: "1:295087540720:web:fbfb0de2a685c7933f7535",
  measurementId: "G-JSTTVM02MF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Firebase Database Helper Functions

/**
 * Subscribe to IoT station data
 * @param {string} stationId - Station ID (e.g., 'station1')
 * @param {Function} callback - Callback function to receive data updates
 * @returns {Function} Unsubscribe function
 */
export function subscribeToStationData(stationId, callback) {
  const stationRef = ref(database, `/iot_stations/${stationId}/latestReading`);

  const unsubscribe = onValue(stationRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      callback({
        rainfall: data.rainfall || 0,
        windSpeed: data.windSpeed || 0,
        waterLevel: data.waterLevel || 0,
        temperature: data.temperature || 0,
        humidity: data.humidity || 0,
        risk: data.risk || 'low',
        timestamp: data.timestamp || Date.now(),
      });
    }
  }, (error) => {
    console.error('Error reading station data:', error);
    callback(null, error);
  });

  return () => off(stationRef);
}

/**
 * Subscribe to all IoT stations
 * @param {Function} callback - Callback function to receive all stations data
 * @returns {Function} Unsubscribe function
 */
export function subscribeToAllStations(callback) {
  const stationsRef = ref(database, '/iot_stations');

  const unsubscribe = onValue(stationsRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      const stations = Object.keys(data).map(stationId => ({
        stationId,
        ...data[stationId].latestReading,
      }));
      callback(stations);
    }
  }, (error) => {
    console.error('Error reading stations data:', error);
    callback(null, error);
  });

  return () => off(stationsRef);
}

/**
 * Get single reading from station (one-time read)
 * @param {string} stationId - Station ID
 * @returns {Promise} Station data
 */
export async function getStationData(stationId) {
  const stationRef = ref(database, `/iot_stations/${stationId}/latestReading`);

  return new Promise((resolve, reject) => {
    onValue(stationRef, (snapshot) => {
      const data = snapshot.val();
      resolve(data);
    }, {
      onlyOnce: true
    }, (error) => {
      reject(error);
    });
  });
}

/**
 * Subscribe to historical data for a station
 * @param {string} stationId - Station ID
 * @param {Function} callback - Callback function
 * @returns {Function} Unsubscribe function
 */
export function subscribeToHistoricalData(stationId, callback) {
  const historyRef = ref(database, `/iot_stations/${stationId}/historicalData`);

  const unsubscribe = onValue(historyRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      // Convert object to array if needed
      const historyArray = Array.isArray(data) ? data : Object.values(data);
      callback(historyArray);
    }
  }, (error) => {
    console.error('Error reading historical data:', error);
    callback(null, error);
  });

  return () => off(historyRef);
}

export { database };
export default app;
