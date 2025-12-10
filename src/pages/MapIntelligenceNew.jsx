import React, { useState, useEffect } from 'react';
import {
  CloudRain,
  Waves,
  Sun,
  MapPin,
  Layers,
  Activity,
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import WeatherMap from '../components/WeatherMap';
import IoTSensorCard from '../components/IoTSensorCard';
import { subscribeToAllStations } from '../config/firebase';
import api from '../utils/api';

const MapIntelligence = () => {
  const [selectedLayer, setSelectedLayer] = useState('precipitation_new');
  const [showWeatherLayer, setShowWeatherLayer] = useState(true);
  const [iotStations, setIotStations] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  // Available weather layers
  const weatherLayers = [
    { id: 'precipitation_new', label: 'Precipitation', icon: CloudRain },
    { id: 'clouds_new', label: 'Clouds', icon: Waves },
    { id: 'temp_new', label: 'Temperature', icon: Sun },
    { id: 'wind_new', label: 'Wind Speed', icon: Activity },
  ];

  useEffect(() => {
    const initData = async () => {
      let loc = null;
      try {
        // 1. Try local storage
        const localLocation = localStorage.getItem('userLocation');
        if (localLocation) {
          const parsed = JSON.parse(localLocation);
          loc = {
            latitude: parseFloat(parsed.latitude) || 19.0760,
            longitude: parseFloat(parsed.longitude) || 72.8777,
            ...parsed,
          };
        } else {
          // 2. Try API
          const profile = await api.profile.get();
          if (profile && profile.city) {
            loc = {
              latitude: parseFloat(profile.latitude) || 19.0760,
              longitude: parseFloat(profile.longitude) || 72.8777,
              city: profile.city,
            };
          }
        }
      } catch (error) {
        console.error('Error loading location:', error);
      }

      // 3. Fallback default
      if (!loc) {
        loc = {
          latitude: 19.0760,
          longitude: 72.8777,
          city: 'Mumbai',
        };
      }

      setUserLocation(loc);
      loadIoTStations(loc);
    };

    initData();
  }, []);

  // Removed separate loadUserProfile since it's merged into initData
  // Removed dependency on [userLocation] for loading stations to avoid loops or missed updates


  const loadIoTStations = (centerLoc) => {
    // If we don't have a center yet, wait
    if (!centerLoc) return;

    // Subscribe to Firebase real-time updates for all stations
    const unsubscribe = subscribeToAllStations((stations, error) => {
      if (error) {
        console.error('Failed to load IoT stations:', error);
        // Use demo data relative to user location if Firebase fails
        setIotStations(getDemoStations(centerLoc));
        setLoading(false);
        return;
      }

      if (stations) {
        // Transform Firebase data to match expected format
        const formattedStations = stations.map(station => ({
          stationId: station.stationId,
          name: `IoT Station ${station.stationId}`,
          location: {
            latitude: station.latitude || 19.0760 + (Math.random() - 0.5) * 0.5,
            longitude: station.longitude || 72.8777 + (Math.random() - 0.5) * 0.5,
            city: station.city || 'Mumbai',
          },
          latestReading: {
            rainfall: station.rainfall,
            windSpeed: station.windSpeed,
            waterLevel: station.waterLevel,
            temperature: station.temperature,
            humidity: station.humidity,
            risk: station.risk,
            timestamp: station.timestamp,
          },
          isActive: true,
        }));

        setIotStations(formattedStations);
        setLoading(false);
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  };

  const getDemoStations = (center) => {
    const lat = center.latitude || 19.0760;
    const lng = center.longitude || 72.8777;
    const city = center.city || 'Mumbai';

    // Demo stations for testing - generated around the user
    return [
      {
        stationId: 'station1',
        name: `${city} Central Station`,
        location: {
          latitude: lat + 0.01,
          longitude: lng + 0.01,
          city: city,
        },
        latestReading: {
          rainfall: 45,
          windSpeed: 65,
          waterLevel: 2.5,
          temperature: 28,
          humidity: 85,
          risk: 'high',
          timestamp: Date.now(),
        },
        isActive: true,
      },
      {
        stationId: 'station2',
        name: `${city} North Point`,
        location: {
          latitude: lat + 0.02,
          longitude: lng - 0.015,
          city: city,
        },
        latestReading: {
          rainfall: 25,
          windSpeed: 45,
          waterLevel: 1.8,
          temperature: 27,
          humidity: 78,
          risk: 'medium',
          timestamp: Date.now(),
        },
        isActive: true,
      },
      {
        stationId: 'station3',
        name: `${city} South Sensor`,
        location: {
          latitude: lat - 0.015,
          longitude: lng + 0.005,
          city: city,
        },
        latestReading: {
          rainfall: 12,
          windSpeed: 30,
          waterLevel: 1.2,
          temperature: 29,
          humidity: 72,
          risk: 'low',
          timestamp: Date.now(),
        },
        isActive: true,
      },
    ];
  };

  const handleStationClick = (station) => {
    console.log('Station clicked:', station);
    // You could open a modal with detailed station info
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Map & Visual Intelligence</h1>
          <p className="text-gray-600 mt-1">
            Real-time disaster visualization with IoT sensor data
          </p>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="text-primary" size={20} />
          <span className="text-sm font-medium">
            {userLocation?.city || 'Loading location...'}
          </span>
        </div>
      </div>

      {/* IoT Sensor Data Card */}
      <IoTSensorCard stationId="station1" showDetails={true} />

      {/* Weather Layer Controls */}
      <Card>
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Layers size={20} className="text-primary" />
              <h3 className="font-semibold">Weather Layers</h3>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showWeatherLayer}
                onChange={(e) => setShowWeatherLayer(e.target.checked)}
                className="w-4 h-4 text-primary rounded focus:ring-primary"
              />
              <span className="text-sm">Show Weather Overlay</span>
            </label>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {weatherLayers.map((layer) => {
              const Icon = layer.icon;
              return (
                <button
                  key={layer.id}
                  onClick={() => setSelectedLayer(layer.id)}
                  className={`
                    flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all
                    ${selectedLayer === layer.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{layer.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Map Container */}
      <Card className="overflow-hidden">
        <div className="h-[600px]">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-gray-600">Loading map and IoT stations...</p>
              </div>
            </div>
          ) : (
            <WeatherMap
              center={userLocation ? [userLocation.latitude, userLocation.longitude] : [19.0760, 72.8777]}
              zoom={10}
              iotStations={iotStations}
              userLocation={userLocation}
              showWeatherLayer={showWeatherLayer}
              weatherLayerType={selectedLayer}
              apiKey={import.meta.env.VITE_OPENWEATHER_API_KEY || 'demo_key'}
              onStationClick={handleStationClick}
            />
          )}
        </div>
      </Card>

      {/* Station Summary */}
      <Card>
        <div className="p-4">
          <h3 className="font-semibold mb-4">Active IoT Stations ({iotStations.length})</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {iotStations.map((station) => (
              <div
                key={station.stationId}
                className="p-3 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleStationClick(station)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{station.name}</h4>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${station.latestReading?.risk === 'high'
                      ? 'bg-red-100 text-red-700'
                      : station.latestReading?.risk === 'medium'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-green-700'
                      }`}
                  >
                    {(station.latestReading?.risk || 'low').toUpperCase()}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Rainfall:</span>
                    <strong>{station.latestReading?.rainfall || 0} mm</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Wind:</span>
                    <strong>{station.latestReading?.windSpeed || 0} km/h</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Water Level:</span>
                    <strong>{station.latestReading?.waterLevel || 0} m</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MapIntelligence;
