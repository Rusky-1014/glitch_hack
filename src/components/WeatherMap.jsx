import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import { AlertTriangle, Droplets, Wind, Thermometer, Activity } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons for different risk levels
const createCustomIcon = (risk) => {
  const colors = {
    low: '#10B981',
    medium: '#F59E0B',
    high: '#EF4444',
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${colors[risk] || colors.low};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M12 2L1 21h22L12 2zm0 4.5l7.5 13.5h-15L12 6.5z"/>
          <path d="M11 11h2v5h-2v-5zm0 7h2v2h-2v-2z"/>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
};

// Component to add weather layer from OpenWeatherMap
function WeatherLayer({ apiKey, layerType }) {
  const map = useMap();

  useEffect(() => {
    if (!apiKey || apiKey === 'demo_key') return;

    const layer = L.tileLayer(
      `https://tile.openweathermap.org/map/${layerType}/{z}/{x}/{y}.png?appid=${apiKey}`,
      {
        attribution: 'Map data &copy; OpenWeatherMap',
        opacity: 0.6,
      }
    );

    layer.addTo(map);

    return () => {
      map.removeLayer(layer);
    };
  }, [map, apiKey, layerType]);

  return null;
}

// Helper to update map center when props change
function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

// Main Weather Map Component
const WeatherMap = ({
  center = [19.0760, 72.8777], // Default: Mumbai
  zoom = 10,
  iotStations = [],
  userLocation = null,
  showWeatherLayer = true,
  weatherLayerType = 'precipitation_new', // precipitation_new, clouds_new, temp_new, wind_new
  apiKey = 'demo_key',
  onStationClick = null,
}) => {
  const [selectedStation, setSelectedStation] = useState(null);

  const handleStationClick = (station) => {
    setSelectedStation(station);
    if (onStationClick) {
      onStationClick(station);
    }
  };

  const getRiskColor = (risk) => {
    const colors = {
      low: '#10B981',
      medium: '#F59E0B',
      high: '#EF4444',
    };
    return colors[risk] || colors.low;
  };

  return (
    <div className="relative w-full h-full min-h-[500px]">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%', minHeight: '500px' }}
        className="rounded-lg"
      >
        <ChangeView center={center} zoom={zoom} />
        {/* Base Map Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Weather Layer */}
        {showWeatherLayer && (
          <WeatherLayer apiKey={apiKey} layerType={weatherLayerType} />
        )}

        {/* User Location Marker */}
        {userLocation && (
          <>
            <Marker
              position={[userLocation.latitude, userLocation.longitude]}
              icon={L.icon({
                iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41]
              })}
            >
              <Popup>
                <div className="text-sm">
                  <strong>Your Location</strong>
                  <p>{userLocation.city || 'Current Location'}</p>
                </div>
              </Popup>
            </Marker>

            {/* Circle showing coverage area */}
            <Circle
              center={[userLocation.latitude, userLocation.longitude]}
              radius={5000}
              pathOptions={{
                fillColor: '#3B82F6',
                fillOpacity: 0.1,
                color: '#3B82F6',
                weight: 2,
              }}
            />
          </>
        )}

        {/* IoT Station Markers */}
        {iotStations.map((station, index) => {
          if (!station.location?.latitude || !station.location?.longitude) return null;

          return (
            <React.Fragment key={station.stationId || index}>
              <Marker
                position={[station.location.latitude, station.location.longitude]}
                icon={createCustomIcon(station.latestReading?.risk || 'low')}
                eventHandlers={{
                  click: () => handleStationClick(station),
                }}
              >
                <Popup>
                  <div className="min-w-[200px]">
                    <h3 className="font-bold text-base mb-2">
                      {station.name || station.stationId}
                    </h3>

                    {station.latestReading && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Droplets size={16} className="text-blue-500" />
                          <span>Rainfall: {station.latestReading.rainfall || 0} mm</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Wind size={16} className="text-gray-500" />
                          <span>Wind: {station.latestReading.windSpeed || 0} km/h</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm">
                          <Activity size={16} className="text-purple-500" />
                          <span>Water Level: {station.latestReading.waterLevel || 0} m</span>
                        </div>

                        {station.latestReading.temperature && (
                          <div className="flex items-center gap-2 text-sm">
                            <Thermometer size={16} className="text-red-500" />
                            <span>Temp: {station.latestReading.temperature}°C</span>
                          </div>
                        )}

                        <div className="mt-2 pt-2 border-t">
                          <div
                            className="inline-block px-2 py-1 rounded text-xs font-semibold text-white"
                            style={{
                              backgroundColor: getRiskColor(station.latestReading.risk),
                            }}
                          >
                            Risk: {(station.latestReading.risk || 'low').toUpperCase()}
                          </div>
                        </div>

                        {station.latestReading.timestamp && (
                          <div className="text-xs text-gray-500 mt-2">
                            Updated: {new Date(station.latestReading.timestamp).toLocaleString()}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Popup>
              </Marker>

              {/* Risk Circle around station */}
              {station.latestReading?.risk === 'high' && (
                <Circle
                  center={[station.location.latitude, station.location.longitude]}
                  radius={10000}
                  pathOptions={{
                    fillColor: '#EF4444',
                    fillOpacity: 0.1,
                    color: '#EF4444',
                    weight: 2,
                    dashArray: '5, 5',
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 z-[1000]">
        <h4 className="font-semibold text-sm mb-2">Risk Levels</h4>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span>Low Risk</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-4 h-4 rounded-full bg-orange-500"></div>
            <span>Medium Risk</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span>High Risk</span>
          </div>
        </div>
      </div>

      {/* Weather Layer Control */}
      {showWeatherLayer && (
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 z-[1000] text-xs">
          <div className="font-semibold mb-1">Weather Layer</div>
          <div className="text-gray-600">
            {weatherLayerType === 'precipitation_new' && 'Precipitation'}
            {weatherLayerType === 'clouds_new' && 'Clouds'}
            {weatherLayerType === 'temp_new' && 'Temperature'}
            {weatherLayerType === 'wind_new' && 'Wind Speed'}
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherMap;
