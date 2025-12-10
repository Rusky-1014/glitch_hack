import React, { useState, useEffect } from 'react'
import {
  CloudRain,
  Waves,
  Sun,
  AlertTriangle,
  Wind,
  Droplets,
  Navigation,
} from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

const MapIntelligence = () => {
  const [selectedDisasterType, setSelectedDisasterType] = useState('cyclone')
  const [timelineValue, setTimelineValue] = useState(2) // 0 = -12h, 1 = -6h, 2 = Now, 3 = +12h, 4 = +24h, 5 = +48h
  const [userLocation, setUserLocation] = useState(null)
  const [userRiskProfile, setUserRiskProfile] = useState(null)

  useEffect(() => {
    const loadedLocation = JSON.parse(localStorage.getItem('userLocation') || '{}')
    const loadedRiskProfile = JSON.parse(localStorage.getItem('userRiskProfile') || '{}')
    setUserLocation(loadedLocation)
    setUserRiskProfile(loadedRiskProfile)
    console.log('Map loaded data:', { loadedLocation, loadedRiskProfile })
  }, [])


  const disasterTypes = [
    { id: 'cyclone', label: 'Cyclone', icon: CloudRain },
    { id: 'flood', label: 'Flood', icon: Waves },
    { id: 'heatwave', label: 'Heatwave', icon: Sun },
  ]

  const timelineMarks = [
    { value: 0, label: '-12h', displayTime: '12 hours ago' },
    { value: 1, label: '-6h', displayTime: '6 hours ago' },
    { value: 2, label: 'Now', displayTime: 'Current time' },
    { value: 3, label: '+12h', displayTime: 'In 12 hours' },
    { value: 4, label: '+24h', displayTime: 'In 24 hours' },
    { value: 5, label: '+48h', displayTime: 'In 48 hours' },
  ]



  const getCurrentTimeData = () => {
    // Determine base risk for "Now" based on user profile
    let currentBaseRisk = 'high' // Default
    if (userLocation?.city && (userLocation.city.toLowerCase().includes('mumbai') || userLocation.city.toLowerCase().includes('chennai'))) {
      currentBaseRisk = 'high'
    } else if (userRiskProfile?.lowLyingArea) {
      currentBaseRisk = 'medium'
    } else if (userLocation?.city) {
      // If city is set but not high risk, assume low
      currentBaseRisk = 'low'
    }

    const timeData = {
      0: {
        time: 'Yesterday, 6 AM',
        risk: 'low',
        threat: 'Clear skies with light winds',
        action: 'No immediate action required',
        windSpeed: '15 km/h',
        rainfall: 'None',
        mapOpacity: 0.3,
      },
      1: {
        time: 'Today, 12 PM',
        risk: currentBaseRisk === 'low' ? 'low' : 'medium',
        threat: 'Increasing cloud cover and wind speed',
        action: 'Stay alert and monitor updates',
        windSpeed: '35 km/h',
        rainfall: 'Light',
        mapOpacity: 0.5,
      },
      2: {
        time: 'Today, 6 PM',
        risk: currentBaseRisk,
        threat: currentBaseRisk === 'high' ? 'Heavy rainfall and strong winds' : currentBaseRisk === 'medium' ? 'Moderate rainfall' : 'Light breeze',
        action: currentBaseRisk === 'high' ? 'Move to safe location, avoid travel' : 'Stay informed',
        windSpeed: currentBaseRisk === 'high' ? '65 km/h' : '25 km/h',
        rainfall: currentBaseRisk === 'high' ? 'Heavy' : 'Light',
        mapOpacity: 0.9,
      },
      3: {
        time: 'Tomorrow, 6 AM',
        risk: currentBaseRisk === 'low' ? 'low' : 'high',
        threat: 'Peak expected',
        action: 'Stay indoors',
        windSpeed: '85 km/h',
        rainfall: 'Extreme',
        mapOpacity: 1.0,
      },
      4: {
        time: 'Tomorrow, 6 PM',
        risk: 'medium',
        threat: 'System moving away',
        action: 'Remain cautious',
        windSpeed: '50 km/h',
        rainfall: 'Moderate',
        mapOpacity: 0.6,
      },
      5: {
        time: 'Day After Tomorrow, 6 PM',
        risk: 'low',
        threat: 'Weather improving',
        action: 'Safe to resume activities',
        windSpeed: '20 km/h',
        rainfall: 'Light',
        mapOpacity: 0.3,
      },
    }
    return timeData[timelineValue]
  }

  const currentData = getCurrentTimeData()

  const getMapGradient = () => {
    switch (currentData.risk) {
      case 'low':
        return 'from-green-200 via-green-300 to-green-400'
      case 'medium':
        return 'from-yellow-200 via-orange-300 to-orange-400'
      case 'high':
        return 'from-red-300 via-red-400 to-red-500'
      default:
        return 'from-gray-200 to-gray-300'
    }
  }

  const getCyclonePath = () => {
    // Simulated cyclone path points based on timeline
    const pathProgress = timelineValue / 5
    return pathProgress
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="bg-background-card border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Disaster Risk Map
              </h1>
              <p className="text-text-secondary">
                Time-travel visualization of past, present, and predicted disasters
              </p>
            </div>

            {/* Disaster Type Selector */}
            <div className="flex gap-2">
              {disasterTypes.map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedDisasterType(type.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${selectedDisasterType === type.id
                      ? 'bg-primary-500 text-white shadow-soft-md'
                      : 'bg-background-dark text-text-secondary hover:bg-gray-300'
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{type.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Map Area */}
            <div className="lg:col-span-3">
              <Card padding="none" className="overflow-hidden">
                {/* Map Container */}
                <div className="relative h-[500px] lg:h-[600px]">
                  {/* Simulated Map Background with Risk Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${getMapGradient()} transition-all duration-500`}
                    style={{ opacity: currentData.mapOpacity }}
                  >
                    {/* Grid Pattern for Map Effect */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-full grid grid-cols-10 grid-rows-10">
                        {Array.from({ length: 100 }).map((_, i) => (
                          <div key={i} className="border border-gray-400/20" />
                        ))}
                      </div>
                    </div>

                    {/* Cyclone Path Visualization */}
                    {selectedDisasterType === 'cyclone' && (
                      <svg className="absolute inset-0 w-full h-full">
                        {/* Past Path (solid line) */}
                        {timelineValue >= 1 && (
                          <path
                            d="M 100 400 Q 200 350, 300 320"
                            stroke="rgba(255, 255, 255, 0.6)"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray="10,5"
                          />
                        )}
                        {/* Current Position */}
                        {timelineValue >= 2 && (
                          <>
                            <path
                              d="M 300 320 Q 400 280, 500 260"
                              stroke="rgba(255, 255, 255, 0.8)"
                              strokeWidth="5"
                              fill="none"
                            />
                            <circle cx="500" cy="260" r="30" fill="rgba(239, 68, 68, 0.3)" />
                            <circle cx="500" cy="260" r="15" fill="rgba(239, 68, 68, 0.6)" />
                            <circle cx="500" cy="260" r="8" fill="rgba(239, 68, 68, 1)" />
                          </>
                        )}
                        {/* Future Path (dashed line) */}
                        {timelineValue >= 3 && (
                          <path
                            d="M 500 260 Q 600 220, 700 200"
                            stroke="rgba(255, 255, 255, 0.4)"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray="15,10"
                          />
                        )}
                        {timelineValue >= 4 && (
                          <path
                            d="M 700 200 Q 800 180, 900 170"
                            stroke="rgba(255, 255, 255, 0.3)"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray="15,10"
                          />
                        )}
                      </svg>
                    )}

                    {/* User Location Marker */}
                    <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center shadow-soft-lg animate-pulse">
                          <Navigation className="w-6 h-6 text-white" />
                        </div>
                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                          <Badge variant="info" size="sm">
                            {userLocation?.city ? userLocation.city : 'Your Location'}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Risk Zones Legend (overlay on map) */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-soft">
                      <p className="text-xs font-bold text-text-primary mb-2">Risk Zones</p>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-risk-safe rounded" />
                          <span className="text-xs text-text-secondary">Low Risk</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-risk-caution rounded" />
                          <span className="text-xs text-text-secondary">Medium Risk</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-risk-danger rounded" />
                          <span className="text-xs text-text-secondary">High Risk</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline Slider */}
                <div className="p-6 bg-background-card border-t-2 border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-sm font-bold text-text-primary whitespace-nowrap">
                      Time Travel:
                    </span>
                    <div className="flex-1 relative">
                      <input
                        type="range"
                        min="0"
                        max="5"
                        value={timelineValue}
                        onChange={(e) => setTimelineValue(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, #00AFAF 0%, #00AFAF ${(timelineValue / 5) * 100
                            }%, #E5E7EB ${(timelineValue / 5) * 100}%, #E5E7EB 100%)`,
                        }}
                      />
                      {/* Timeline Marks */}
                      <div className="flex justify-between mt-2">
                        {timelineMarks.map((mark) => (
                          <button
                            key={mark.value}
                            onClick={() => setTimelineValue(mark.value)}
                            className={`text-xs font-semibold transition-colors ${timelineValue === mark.value
                              ? 'text-primary-500'
                              : 'text-text-muted hover:text-text-primary'
                              }`}
                          >
                            {mark.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Side Info Panel */}
            <div className="space-y-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-text-primary">Current View</h3>
                  <Badge variant={currentData.risk} size="md">
                    {currentData.risk.toUpperCase()}
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-text-muted uppercase font-semibold mb-1">
                      Time
                    </p>
                    <p className="text-sm font-semibold text-text-primary">
                      {currentData.time}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-text-muted uppercase font-semibold mb-1">
                      Main Threat
                    </p>
                    <p className="text-sm text-text-primary">{currentData.threat}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-background rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Wind className="w-4 h-4 text-text-secondary" />
                        <p className="text-xs text-text-muted">Wind</p>
                      </div>
                      <p className="text-sm font-bold text-text-primary">
                        {currentData.windSpeed}
                      </p>
                    </div>
                    <div className="p-3 bg-background rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Droplets className="w-4 h-4 text-text-secondary" />
                        <p className="text-xs text-text-muted">Rain</p>
                      </div>
                      <p className="text-sm font-bold text-text-primary">
                        {currentData.rainfall}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-xs text-text-muted uppercase font-semibold mb-2">
                      Recommended Action
                    </p>
                    <div className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-text-primary">{currentData.action}</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-bold text-text-primary mb-3">
                  How to Use This Map
                </h3>
                <div className="space-y-3 text-sm text-text-secondary">
                  <p>
                    <strong className="text-text-primary">Time Slider:</strong> Move to see
                    how disaster evolves from past to predicted future
                  </p>
                  <p>
                    <strong className="text-text-primary">Color Zones:</strong> Intensity
                    increases from green (safe) to red (danger)
                  </p>
                  <p>
                    <strong className="text-text-primary">Path Line:</strong> Shows cyclone
                    movement - solid = past, dashed = predicted
                  </p>
                  <p>
                    <strong className="text-text-primary">Your Pin:</strong> Blue marker
                    shows your current location
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Slider Styles */}
      <style jsx>{`
        input[type='range'].slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: #00afaf;
          border: 3px solid white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        input[type='range'].slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: #00afaf;
          border: 3px solid white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}

export default MapIntelligence
