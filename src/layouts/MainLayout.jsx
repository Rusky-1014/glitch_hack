import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  CloudRain,
  LayoutDashboard,
  Map,
  Users,
  Bell,
  Settings,
  MapPin,
  Calendar,
  User,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'
import Badge from '../components/ui/Badge'

const MainLayout = () => {
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  // Demo data
  const currentLocation = 'Mumbai, Maharashtra'
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const unreadAlerts = 2

  const navItems = [
    { path: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/app/map', icon: Map, label: 'Map & Intelligence' },
    { path: '/app/family', icon: Users, label: 'Family Safety' },
    { path: '/app/alerts', icon: Bell, label: 'Alerts', badge: unreadAlerts },
    { path: 'https://malty-crenately-torie.ngrok-free.dev/', icon: ExternalLink, label: 'LMST', external: true },
    { path: 'https://hackthegap-4e4e6.web.app/', icon: ExternalLink, label: 'ResQMap', external: true },
    { path: '/app/settings', icon: Settings, label: 'Settings' },
  ]

  const handleLogout = () => {
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-72 bg-background-card border-r border-gray-200">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <CloudRain className="w-8 h-8 text-primary-500" />
            <span className="text-xl font-bold text-text-primary">Cyclone Sentinel</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            item.external ? (
              <a
                key={item.path}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-text-secondary hover:bg-gray-100 hover:text-text-primary"
              >
                <item.icon className="w-5 h-5" />
                <span className="flex-1">{item.label}</span>
                <ExternalLink className="w-4 h-4 opacity-50" />
              </a>
            ) : (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                    ? 'bg-primary-50 text-primary-600 font-semibold'
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="flex-1">{item.label}</span>
                {item.badge > 0 && (
                  <Badge variant="danger" size="sm">
                    {item.badge}
                  </Badge>
                )}
              </NavLink>
            )
          ))}
        </nav>

        {/* User Profile Section */}
        <div className="p-4 border-t border-gray-200">
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-text-primary text-sm">Sanjay Kumar</p>
                <p className="text-xs text-text-secondary">sanjay@example.com</p>
              </div>
            </button>

            {/* Profile Dropdown */}
            {profileMenuOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-background-card rounded-lg shadow-soft-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => {
                    setProfileMenuOpen(false)
                    navigate('/app/settings')
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100 transition-colors"
                >
                  <Settings className="w-4 h-4 text-text-secondary" />
                  <span className="text-sm text-text-primary">Settings</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-red-50 transition-colors text-risk-danger"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-semibold">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation Bar */}
        <header className="bg-background-card border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-text-primary" />
              ) : (
                <Menu className="w-6 h-6 text-text-primary" />
              )}
            </button>

            {/* Logo - Mobile */}
            <div className="lg:hidden flex items-center gap-2">
              <CloudRain className="w-6 h-6 text-primary-500" />
              <span className="text-lg font-bold text-text-primary">Cyclone Sentinel</span>
            </div>

            {/* Location & Date/Time */}


            {/* Notifications & Profile - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-text-secondary" />
                {unreadAlerts > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-risk-danger rounded-full" />
                )}
              </button>
            </div>

            {/* Mobile Profile Icon */}
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <User className="w-6 h-6 text-text-secondary" />
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 bg-background-card">
              <nav className="p-4 space-y-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                        ? 'bg-primary-50 text-primary-600 font-semibold'
                        : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                      }`
                    }
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="flex-1">{item.label}</span>
                    {item.badge > 0 && (
                      <Badge variant="danger" size="sm">
                        {item.badge}
                      </Badge>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
