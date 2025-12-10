import React, { useState } from 'react'
import {
  User,
  MapPin,
  Bell,
  Lock,
  Shield,
  Home,
  Mail,
  Phone,
  Save,
  Locate,
} from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile')

  // Profile State
  const [profileData, setProfileData] = useState({
    name: 'Sanjay Kumar',
    email: 'sanjay@example.com',
    phone: '+91 98765 43210',
  })

  // Location State
  const [locationData, setLocationData] = useState({
    pincode: '400001',
    city: 'Mumbai',
    state: 'Maharashtra',
  })

  // Risk Profile State
  const [riskProfile, setRiskProfile] = useState({
    elderlyAtHome: true,
    childrenAtHome: false,
    lowLyingArea: true,
    hasVehicle: true,
  })

  // Notification Preferences
  const [notificationPrefs, setNotificationPrefs] = useState({
    emailAlerts: true,
    smsAlerts: true,
    pushNotifications: true,
    weeklyDigest: false,
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'location', label: 'Location & Risk', icon: MapPin },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
  ]

  const handleSave = () => {
    // Demo: show success message
    alert('Settings saved successfully!')
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Settings</h1>
        <p className="text-text-secondary">
          Manage your account, location, and notification preferences
        </p>
      </div>

      {/* Tabs Navigation */}
      <Card padding="sm">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white shadow-soft'
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white text-3xl font-bold">
                  {profileData.name.charAt(0)}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary">{profileData.name}</h2>
                <p className="text-text-secondary">{profileData.email}</p>
              </div>
            </div>

            <div className="space-y-6">
              <Input
                label="Full Name"
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              />

              <Input
                label="Email Address"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              />

              <Input
                label="Phone Number"
                type="tel"
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              />

              <div className="pt-6 border-t border-gray-200">
                <Button variant="primary" onClick={handleSave}>
                  <Save className="w-5 h-5" />
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Location & Risk Tab */}
      {activeTab === 'location' && (
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary">Primary Location</h2>
                <p className="text-sm text-text-secondary">
                  Used for hyperlocal weather alerts
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Input
                  label="Pincode"
                  type="text"
                  value={locationData.pincode}
                  onChange={(e) =>
                    setLocationData({ ...locationData, pincode: e.target.value })
                  }
                />
                <Input
                  label="City"
                  type="text"
                  value={locationData.city}
                  onChange={(e) => setLocationData({ ...locationData, city: e.target.value })}
                />
                <Input
                  label="State"
                  type="text"
                  value={locationData.state}
                  onChange={(e) => setLocationData({ ...locationData, state: e.target.value })}
                />
              </div>

              <Button variant="outline">
                <Locate className="w-5 h-5" />
                Use Current Location
              </Button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <Home className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary">Risk Profile</h2>
                <p className="text-sm text-text-secondary">
                  Helps personalize safety recommendations
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={riskProfile.elderlyAtHome}
                  onChange={(e) =>
                    setRiskProfile({ ...riskProfile, elderlyAtHome: e.target.checked })
                  }
                  className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                />
                <div className="flex-1">
                  <p className="font-semibold text-text-primary">
                    Elderly family members at home
                  </p>
                  <p className="text-sm text-text-secondary">
                    We'll prioritize evacuation guidance
                  </p>
                </div>
              </label>

              <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={riskProfile.childrenAtHome}
                  onChange={(e) =>
                    setRiskProfile({ ...riskProfile, childrenAtHome: e.target.checked })
                  }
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
                  onChange={(e) =>
                    setRiskProfile({ ...riskProfile, lowLyingArea: e.target.checked })
                  }
                  className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                />
                <div className="flex-1">
                  <p className="font-semibold text-text-primary">
                    Ground floor / low-lying area
                  </p>
                  <p className="text-sm text-text-secondary">Higher flood risk monitoring</p>
                </div>
              </label>

              <label className="flex items-center gap-4 p-4 bg-background rounded-lg border-2 border-gray-200 hover:border-primary-300 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={riskProfile.hasVehicle}
                  onChange={(e) =>
                    setRiskProfile({ ...riskProfile, hasVehicle: e.target.checked })
                  }
                  className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
                />
                <div className="flex-1">
                  <p className="font-semibold text-text-primary">Have a car/bike</p>
                  <p className="text-sm text-text-secondary">Vehicle safety recommendations</p>
                </div>
              </label>
            </div>

            <div className="pt-6 border-t border-gray-200 mt-6">
              <Button variant="primary" onClick={handleSave}>
                <Save className="w-5 h-5" />
                Save Changes
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary">
                  Notification Preferences
                </h2>
                <p className="text-sm text-text-secondary">
                  Choose how you want to receive alerts
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-text-secondary" />
                    <div>
                      <p className="font-semibold text-text-primary">Email Alerts</p>
                      <p className="text-sm text-text-secondary">
                        Receive alerts via email
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationPrefs.emailAlerts}
                      onChange={(e) =>
                        setNotificationPrefs({
                          ...notificationPrefs,
                          emailAlerts: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-text-secondary" />
                    <div>
                      <p className="font-semibold text-text-primary">SMS Alerts</p>
                      <p className="text-sm text-text-secondary">
                        Receive alerts via text message
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationPrefs.smsAlerts}
                      onChange={(e) =>
                        setNotificationPrefs({
                          ...notificationPrefs,
                          smsAlerts: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-text-secondary" />
                    <div>
                      <p className="font-semibold text-text-primary">Push Notifications</p>
                      <p className="text-sm text-text-secondary">
                        Receive in-app notifications
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationPrefs.pushNotifications}
                      onChange={(e) =>
                        setNotificationPrefs({
                          ...notificationPrefs,
                          pushNotifications: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-text-secondary" />
                    <div>
                      <p className="font-semibold text-text-primary">Weekly Digest</p>
                      <p className="text-sm text-text-secondary">
                        Summary of weekly weather patterns
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationPrefs.weeklyDigest}
                      onChange={(e) =>
                        setNotificationPrefs({
                          ...notificationPrefs,
                          weeklyDigest: e.target.checked,
                        })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  <strong>Important:</strong> Disabling critical alert notifications may put
                  you and your family at risk during emergencies. We recommend keeping at
                  least SMS alerts enabled.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <Button variant="primary" onClick={handleSave}>
                  <Save className="w-5 h-5" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Lock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-text-primary">Change Password</h2>
                <p className="text-sm text-text-secondary">
                  Update your password to keep your account secure
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Input label="Current Password" type="password" placeholder="Enter current password" />
              <Input label="New Password" type="password" placeholder="Enter new password" />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm new password"
              />

              <Button variant="primary">
                <Lock className="w-5 h-5" />
                Update Password
              </Button>
            </div>
          </Card>

          <Card className="bg-red-50 border-2 border-red-200">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-red-800 mb-2">Danger Zone</h3>
                <p className="text-sm text-red-700 mb-4">
                  Permanently delete your account and all associated data. This action cannot
                  be undone.
                </p>
                <Button variant="danger">Delete Account</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Settings
