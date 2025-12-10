import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  Wind,
  CloudRain,
  Thermometer,
  TrendingUp,
  CheckCircle2,
  Circle,
  Users,
  Map as MapIcon,
  Send,
} from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

import { generateRiskAnalysis } from '../utils/gemini';

const Dashboard = () => {
  // Demo state
  const [currentRisk, setCurrentRisk] = useState('high') // 'low', 'medium', 'high'
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Move vehicles to higher ground', completed: false },
    { id: 2, text: 'Charge phones and power bank', completed: true },
    { id: 3, text: 'Stock up on emergency supplies', completed: false },
    { id: 4, text: 'Secure loose outdoor items', completed: false },
    { id: 5, text: 'Avoid non-essential travel after 7 PM', completed: false },
  ])
  const [aiAnalysis, setAiAnalysis] = useState(null)
  const [loadingAnalysis, setLoadingAnalysis] = useState(false)

  const getRiskColor = (level) => {
    switch (level) {
      case 'low':
        return 'safe'
      case 'medium':
        return 'caution'
      case 'high':
        return 'danger'
      default:
        return 'safe'
    }
  }

  const getRiskBgClass = (level) => {
    switch (level) {
      case 'low':
        return 'risk-card-safe'
      case 'medium':
        return 'risk-card-caution'
      case 'high':
        return 'risk-card-danger'
      default:
        return 'bg-background-card'
    }
  }

  const toggleChecklistItem = (id) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  // Load data from localStorage
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const loadedLocation = JSON.parse(localStorage.getItem('userLocation') || '{}')
        const loadedRiskProfile = JSON.parse(localStorage.getItem('userRiskProfile') || '{}')
        const loadedFamily = JSON.parse(localStorage.getItem('familyMembers') || '[]')

        console.log('Dashboard Loaded Data:', { loadedLocation, loadedRiskProfile, loadedFamily })

        setUserData({
          location: loadedLocation,
          riskProfile: loadedRiskProfile,
          familyMembers: loadedFamily
        })

        // Heuristic: check if data exists
        let risk = 'low';
        if (loadedLocation.city && (loadedLocation.city.toLowerCase().includes('mumbai') || loadedLocation.city.toLowerCase().includes('chennai'))) {
          risk = 'high';
        } else if (loadedRiskProfile.lowLyingArea) {
          risk = 'medium';
        }
        setCurrentRisk(risk);

        // Dynamic Checklist
        const baseChecklist = [
          { id: 2, text: 'Charge phones and power bank', completed: true },
          { id: 3, text: 'Stock up on emergency supplies', completed: false },
          { id: 5, text: 'Avoid non-essential travel after 7 PM', completed: false },
        ]

        if (loadedRiskProfile.hasVehicle) {
          baseChecklist.unshift({ id: 1, text: 'Move vehicles to higher ground', completed: false })
        }
        if (loadedRiskProfile.lowLyingArea) {
          baseChecklist.push({ id: 6, text: 'Secure valuable items to higher shelves', completed: false })
        }
        if (loadedRiskProfile.elderlyAtHome) {
          baseChecklist.push({ id: 7, text: 'Prepare emergency kit for elderly members', completed: false })
        }

        setChecklist(baseChecklist)

        // Gemini Analysis
        setLoadingAnalysis(true);
        const analysis = await generateRiskAnalysis(
          { city: loadedLocation.city || 'Mumbai', riskProfile: loadedRiskProfile },
          { windSpeed: 65, rainfall: 'Heavy', risk: risk }
        );
        if (analysis) {
          setAiAnalysis(analysis);
        }
        setLoadingAnalysis(false);

      } catch (error) {
        console.error('Error loading dashboard data:', error)
      }
    };
    fetchData();
  }, [])

  // Demo timeline data
  const timeline = [
    { time: 'Now', risk: currentRisk, hazard: 'Heavy Rain' },
    { time: '+3h', risk: currentRisk === 'low' ? 'low' : 'high', hazard: 'Strong Winds' },
    { time: '+6h', risk: 'medium', hazard: 'Rainfall' },
    { time: '+12h', risk: 'medium', hazard: 'Clouds' },
    { time: '+24h', risk: 'low', hazard: 'Clear' },
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Current Risk Card - Hero */}
      <Card className={`${getRiskBgClass(currentRisk)} border-2`} padding="lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white/80 rounded-xl flex items-center justify-center">
              <AlertTriangle
                className={`w-12 h-12 ${currentRisk === 'high'
                  ? 'text-risk-danger'
                  : currentRisk === 'medium'
                    ? 'text-risk-caution'
                    : 'text-risk-safe'
                  }`}
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold text-text-primary uppercase">
                  {currentRisk} RISK
                </h1>
                {currentRisk === 'high' && (
                  <Badge variant="danger" size="lg">
                    ALERT MODE
                  </Badge>
                )}
              </div>
              <p className="text-lg text-text-secondary">
                For {userData?.location?.city || 'Mumbai'}, {userData?.location?.pincode ? '' : 'Maharashtra'} in the next 6-12 hours
              </p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-text-secondary" />
                  <span className="text-sm font-semibold">Wind: 65 km/h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CloudRain className="w-5 h-5 text-text-secondary" />
                  <span className="text-sm font-semibold">Rainfall: Heavy</span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-text-secondary" />
                  <span className="text-sm font-semibold">28°C</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/app/map">
              <Button variant="secondary" fullWidth>
                <MapIcon className="w-5 h-5" />
                View on Map
              </Button>
            </Link>
            <Button variant="danger">
              <Send className="w-5 h-5" />
              Alert Family Now
            </Button>
          </div>
        </div>
      </Card>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Explainability Card */}
          <Card>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-1">
                  Why is this the risk level?
                </h2>
                <p className="text-sm text-text-secondary">
                  AI-powered analysis based on real-time weather data
                </p>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              {loadingAnalysis ? (
                <div className="p-4 text-center text-text-secondary animate-pulse">
                  Generating AI Analysis...
                </div>
              ) : aiAnalysis ? (
                aiAnalysis.map((prediction, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="w-6 h-6 bg-risk-danger rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <p className="text-text-primary">
                      {prediction}
                    </p>
                  </div>
                ))
              ) : (
                <>
                  {/* Fallback Static Content if API fails */}
                  <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="w-6 h-6 bg-risk-danger rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <p className="text-text-primary">
                      <strong>Wind speed has increased by 60%</strong> in the last 3 hours,
                      reaching dangerous levels for coastal areas
                    </p>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                    <div className="w-6 h-6 bg-risk-danger rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">!</span>
                    </div>
                    <p className="text-text-primary">
                      <strong>Heavy rainfall forecast</strong> over the next 6 hours with
                      precipitation levels exceeding 150mm
                    </p>
                  </div>
                </>
              )}
            </div>
          </Card>

          {/* Risk Timeline */}
          <Card>
            <h2 className="text-2xl font-bold text-text-primary mb-1">
              Risk Timeline - Next 24 Hours
            </h2>
            <p className="text-sm text-text-secondary mb-6">
              Predicted risk evolution based on weather forecasts
            </p>

            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-16 text-sm font-semibold text-text-primary">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <div className="h-12 rounded-lg flex items-center px-4 relative overflow-hidden">
                      <div
                        className={`absolute inset-0 ${item.risk === 'high'
                          ? 'bg-red-100'
                          : item.risk === 'medium'
                            ? 'bg-yellow-100'
                            : 'bg-green-100'
                          }`}
                      />
                      <div className="relative z-10 flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <Badge variant={item.risk} size="sm">
                            {item.risk.toUpperCase()}
                          </Badge>
                          <span className="text-sm font-semibold text-text-primary">
                            {item.hazard}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Actionable Checklist */}
          <Card className="sticky top-6">
            <h2 className="text-xl font-bold text-text-primary mb-1">
              What you should do now
            </h2>
            <p className="text-sm text-text-secondary mb-4">
              {checklist.filter((item) => item.completed).length} of {checklist.length}{' '}
              completed
            </p>

            <div className="space-y-3">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-start gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500 mt-0.5"
                  />
                  <span
                    className={`text-sm ${item.completed
                      ? 'line-through text-text-muted'
                      : 'text-text-primary font-medium'
                      }`}
                  >
                    {item.text}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <Button variant="outline" fullWidth>
                View Full Safety Guide
              </Button>
            </div>
          </Card>

          {/* Alerts Summary */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-primary-500" />
              <h3 className="text-lg font-bold text-text-primary">
                Family Alerts
              </h3>
            </div>
            <p className="text-sm text-text-secondary mb-4">
              Last alert sent to <strong>{userData?.familyMembers?.length || 0} family members</strong> at{' '}
              <strong>5:42 PM</strong>
            </p>
            <div className="space-y-2">
              {userData?.familyMembers && userData.familyMembers.length > 0 ? (
                userData.familyMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">{member.name} ({member.relation})</span>
                    <Badge variant="safe" size="sm">
                      Received
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center text-sm text-text-muted py-4">
                  No family members added.
                  <Link to="/onboarding" className="text-primary-500 hover:underline ml-1">Add now</Link>
                </div>
              )}
            </div>
            <div className="mt-4">
              <Button variant="outline" size="sm" fullWidth>
                <Send className="w-4 h-4" />
                Send Test Alert
              </Button>
            </div>
          </Card>

          {/* Mini Map Preview */}
          <Card>
            <h3 className="text-lg font-bold text-text-primary mb-3">
              Your Area
            </h3>
            <div className={`aspect-square bg-gradient-to-br ${currentRisk === 'high' ? 'from-red-100 via-orange-100 to-yellow-100' : currentRisk === 'medium' ? 'from-yellow-100 via-yellow-50 to-green-100' : 'from-green-100 via-green-50 to-blue-100'} rounded-lg flex items-center justify-center relative overflow-hidden`}>
              <MapIcon className={`w-16 h-16 ${currentRisk === 'high' ? 'text-red-500' : currentRisk === 'medium' ? 'text-yellow-600' : 'text-green-500'} opacity-30`} />
              <div className={`absolute inset-0 ${currentRisk === 'high' ? 'bg-red-500/20' : currentRisk === 'medium' ? 'bg-yellow-500/20' : 'bg-green-500/20'} backdrop-blur-sm flex items-center justify-center`}>
                <Badge variant={currentRisk === 'high' ? 'danger' : currentRisk === 'medium' ? 'caution' : 'safe'} size="lg">
                  {currentRisk === 'high' ? 'HIGH RISK ZONE' : currentRisk === 'medium' ? 'MODERATE RISK' : 'SAFE ZONE'}
                </Badge>
              </div>
            </div>
            <Link to="/app/map">
              <Button variant="outline" size="sm" fullWidth className="mt-3">
                Open Full Map
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
