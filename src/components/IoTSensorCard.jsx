import React, { useState, useEffect } from 'react';
import { Droplets, Wind, Activity, Thermometer, Gauge, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import Card from './ui/Card';
import Badge from './ui/Badge';
import { subscribeToStationData } from '../config/firebase';

const IoTSensorCard = ({ stationId = 'station1', showDetails = false }) => {
  const [sensorData, setSensorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trend, setTrend] = useState(null);

  useEffect(() => {
    setLoading(true);

    // Subscribe to Firebase real-time updates
    const unsubscribe = subscribeToStationData(stationId, (data, err) => {
      if (err) {
        setError('Failed to load sensor data');
        setLoading(false);
        return;
      }

      if (data) {
        // Calculate trend (simplified - compare with previous data)
        if (sensorData) {
          const windTrend = data.windSpeed > sensorData.windSpeed ? 'up' : 'down';
          const rainTrend = data.rainfall > sensorData.rainfall ? 'up' : 'down';
          setTrend({ wind: windTrend, rain: rainTrend });
        }

        setSensorData(data);
        setLoading(false);
        setError(null);
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [stationId]);

  const getRiskBadgeType = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'low':
        return 'safe';
      case 'medium':
        return 'caution';
      case 'high':
        return 'danger';
      default:
        return 'safe';
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <Card>
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <div className="flex items-center justify-center p-8 text-red-500">
          <AlertTriangle className="mr-2" />
          <span>{error}</span>
        </div>
      </Card>
    );
  }

  if (!sensorData) {
    return (
      <Card>
        <div className="p-8 text-center text-gray-500">
          No sensor data available
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Live IoT Sensor Data</h3>
            <p className="text-sm text-gray-600">Station: {stationId}</p>
          </div>
          <Badge type={getRiskBadgeType(sensorData.risk)}>
            {(sensorData.risk || 'low').toUpperCase()}
          </Badge>
        </div>
      </div>

      {/* Main Sensor Readings */}
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Rainfall */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="text-blue-500" size={20} />
              <span className="text-sm font-medium text-gray-700">Rainfall</span>
              {trend?.rain && (
                trend.rain === 'up' ?
                  <TrendingUp size={14} className="text-red-500" /> :
                  <TrendingDown size={14} className="text-green-500" />
              )}
            </div>
            <div className="text-2xl font-bold text-blue-700">
              {sensorData.rainfall || 0}
              <span className="text-sm font-normal ml-1">mm</span>
            </div>
          </div>

          {/* Wind Speed */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="text-gray-600" size={20} />
              <span className="text-sm font-medium text-gray-700">Wind Speed</span>
              {trend?.wind && (
                trend.wind === 'up' ?
                  <TrendingUp size={14} className="text-red-500" /> :
                  <TrendingDown size={14} className="text-green-500" />
              )}
            </div>
            <div className="text-2xl font-bold text-gray-700">
              {sensorData.windSpeed || 0}
              <span className="text-sm font-normal ml-1">km/h</span>
            </div>
          </div>

          {/* Water Level */}
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="text-purple-500" size={20} />
              <span className="text-sm font-medium text-gray-700">Water Level</span>
            </div>
            <div className="text-2xl font-bold text-purple-700">
              {sensorData.waterLevel || 0}
              <span className="text-sm font-normal ml-1">m</span>
            </div>
          </div>

          {/* Temperature (if available) */}
          {sensorData.temperature !== undefined && (
            <div className="bg-red-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Thermometer className="text-red-500" size={20} />
                <span className="text-sm font-medium text-gray-700">Temperature</span>
              </div>
              <div className="text-2xl font-bold text-red-700">
                {sensorData.temperature}
                <span className="text-sm font-normal ml-1">°C</span>
              </div>
            </div>
          )}

          {/* Humidity (if available) */}
          {sensorData.humidity !== undefined && (
            <div className="bg-teal-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Gauge className="text-teal-500" size={20} />
                <span className="text-sm font-medium text-gray-700">Humidity</span>
              </div>
              <div className="text-2xl font-bold text-teal-700">
                {sensorData.humidity}
                <span className="text-sm font-normal ml-1">%</span>
              </div>
            </div>
          )}
        </div>

        {/* Additional Details */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Last Updated:</span>
              <span className="font-medium">{formatTimestamp(sensorData.timestamp)}</span>
            </div>
          </div>
        )}

        {/* Risk Alert */}
        {sensorData.risk === 'high' && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
            <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm">
              <strong className="text-red-700">High Risk Detected!</strong>
              <p className="text-red-600 mt-1">
                Current weather conditions indicate elevated risk. Take necessary precautions immediately.
              </p>
            </div>
          </div>
        )}

        {/* Real-time indicator */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live Data - Auto-updating</span>
        </div>
      </div>
    </Card>
  );
};

export default IoTSensorCard;
