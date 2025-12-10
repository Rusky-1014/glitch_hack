import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Users, Home, Locate, Plus, X, ArrowLeft, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import api from '../utils/api'

const OnboardingFlow = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 3

  // Form data
  const [locationData, setLocationData] = useState({
    pincode: '',
    city: '',
    latitude: null,
    longitude: null,
  })

  const [riskProfile, setRiskProfile] = useState({
    elderlyAtHome: false,
    childrenAtHome: false,
    lowLyingArea: false,
    hasVehicle: false,
  })

  const [familyMembers, setFamilyMembers] = useState([])
  const [newMember, setNewMember] = useState({
    name: '',
    relation: '',
    contact: '',
  })

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // Save data to localStorage (Client-side cache)
      localStorage.setItem('userLocation', JSON.stringify(locationData))
      localStorage.setItem('userRiskProfile', JSON.stringify(riskProfile))
      localStorage.setItem('familyMembers', JSON.stringify(familyMembers))
      localStorage.setItem('onboardingComplete', 'true')

      console.log('Onboarding Complete. Saved locally:', { locationData, riskProfile, familyMembers })

      // Save to Backend
      const saveData = async () => {
        try {
          // 1. Update Profile (Location + Risk)
          await api.profile.save({
            ...locationData,
            ...riskProfile
          });

          // 2. Add Family Members
          // doing this sequentially or parallel
          const memberPromises = familyMembers.map(member => api.family.add(member));
          await Promise.all(memberPromises);

          console.log('Synced with backend successfully');
        } catch (error) {
          console.error('Failed to sync with backend:', error);
          // We continue anyway since we have local storage
        }
      };

      saveData().then(() => {
        // Finish onboarding
        navigate('/app/dashboard')
      });
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleAddMember = () => {
    if (newMember.name && newMember.relation && newMember.contact) {
      setFamilyMembers([...familyMembers, { ...newMember, id: Date.now() }])
      setNewMember({ name: '', relation: '', contact: '' })
    }
  }

  const handleRemoveMember = (id) => {
    setFamilyMembers(familyMembers.filter(member => member.id !== id))
  }

  const handleSkip = () => {
    localStorage.setItem('onboardingComplete', 'true')
    navigate('/app/dashboard')
  }

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser')
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          // Simple reverse geocoding logic using OpenStreetMap Nominatim API
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          )
          const data = await response.json()

          setLocationData({
            pincode: data.address.postcode || '',
            city: data.address.city || data.address.town || data.address.village || '',
            latitude: latitude,
            longitude: longitude,
          })
        } catch (error) {
          console.error('Error fetching location:', error)
          alert('Failed to get location details. Please enter manually.')
        }
      },
      (error) => {
        console.error('Geolocation error:', error)
        alert('Unable to retrieve your location')
      }
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-text-primary">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-sm text-text-secondary">
              {Math.round((currentStep / totalSteps) * 100)}% complete
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <Card padding="lg">
          {/* Step 1: Location Setup */}
          {currentStep === 1 && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-primary-500" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-text-primary">
                    Set your primary location
                  </h2>
                  <p className="text-text-secondary">
                    We use your location to give hyperlocal alerts
                  </p>
                </div>
              </div>

              <div className="space-y-6 mt-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Pincode"
                    type="text"
                    placeholder="110001"
                    value={locationData.pincode}
                    onChange={(e) => setLocationData({ ...locationData, pincode: e.target.value })}
                  />
                  <Input
                    label="City"
                    type="text"
                    placeholder="New Delhi"
                    value={locationData.city}
                    onChange={(e) => setLocationData({ ...locationData, city: e.target.value })}
                  />
                </div>

                <div className="pt-4">
                  <Button variant="outline" fullWidth onClick={handleUseCurrentLocation}>
                    <Locate className="w-5 h-5" />
                    Use my current location
                  </Button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Why we need this:</strong> Accurate location helps us provide precise weather forecasts,
                    risk predictions, and evacuation guidance specific to your area.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Risk Profile */}
          {currentStep === 2 && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Home className="w-8 h-8 text-teal-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-text-primary">
                    Tell us about your home
                  </h2>
                  <p className="text-text-secondary">
                    This helps us personalize safety actions for you
                  </p>
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={riskProfile.elderlyAtHome}
                    onChange={(e) => setRiskProfile({ ...riskProfile, elderlyAtHome: e.target.checked })}
                    className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">Elderly family members at home</p>
                    <p className="text-sm text-text-secondary">We'll prioritize evacuation guidance</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={riskProfile.childrenAtHome}
                    onChange={(e) => setRiskProfile({ ...riskProfile, childrenAtHome: e.target.checked })}
                    className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">Children at home</p>
                    <p className="text-sm text-text-secondary">Special safety tips for kids</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={riskProfile.lowLyingArea}
                    onChange={(e) => setRiskProfile({ ...riskProfile, lowLyingArea: e.target.checked })}
                    className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">Ground floor / low-lying area</p>
                    <p className="text-sm text-text-secondary">Higher flood risk monitoring</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={riskProfile.hasVehicle}
                    onChange={(e) => setRiskProfile({ ...riskProfile, hasVehicle: e.target.checked })}
                    className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">Have a car/bike</p>
                    <p className="text-sm text-text-secondary">Vehicle safety recommendations</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Step 3: Family & Group Setup */}
          {currentStep === 3 && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-text-primary">
                    Protect your family & neighbors
                  </h2>
                  <p className="text-text-secondary">
                    We'll send alerts to these people when risk is high
                  </p>
                </div>
              </div>

              <div className="space-y-6 mt-8">
                {/* Add New Member Form */}
                <Card variant="bordered" padding="default">
                  <h3 className="font-semibold text-text-primary mb-4">Add a member</h3>
                  <div className="space-y-4">
                    <Input
                      label="Name"
                      placeholder="John Doe"
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                    />
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-text-primary mb-2">
                          Relation
                        </label>
                        <select
                          value={newMember.relation}
                          onChange={(e) => setNewMember({ ...newMember, relation: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors bg-white text-text-primary"
                        >
                          <option value="">Select relation</option>
                          <option value="parent">Parent</option>
                          <option value="spouse">Spouse</option>
                          <option value="child">Child</option>
                          <option value="sibling">Sibling</option>
                          <option value="neighbor">Neighbor</option>
                          <option value="friend">Friend</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <Input
                        label="Phone or Email"
                        placeholder="+91 98765 43210"
                        value={newMember.contact}
                        onChange={(e) => setNewMember({ ...newMember, contact: e.target.value })}
                      />
                    </div>
                    <Button variant="outline" fullWidth onClick={handleAddMember}>
                      <Plus className="w-5 h-5" />
                      Add Member
                    </Button>
                  </div>
                </Card>

                {/* Family Members List */}
                {familyMembers.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-text-primary mb-3">
                      Safety Group ({familyMembers.length})
                    </h3>
                    <div className="space-y-2">
                      {familyMembers.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-4 bg-background rounded-lg border border-gray-200"
                        >
                          <div>
                            <p className="font-semibold text-text-primary">{member.name}</p>
                            <p className="text-sm text-text-secondary">
                              {member.relation} • {member.contact}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveMember(member.id)}
                            className="p-2 hover:bg-red-100 rounded-lg text-risk-danger transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>How it works:</strong> When we detect elevated risk for your location,
                    all members will receive alerts via their preferred method (SMS, email, or app notification).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-12 pt-6 border-t border-gray-200">
            <div>
              {currentStep > 1 && (
                <Button variant="ghost" onClick={handleBack}>
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </Button>
              )}
            </div>
            <div className="flex items-center gap-3">
              {currentStep === totalSteps && (
                <Button variant="ghost" onClick={handleSkip}>
                  Skip for now
                </Button>
              )}
              <Button variant="primary" onClick={handleNext}>
                {currentStep === totalSteps ? 'Finish & Go to Dashboard' : 'Continue'}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default OnboardingFlow
