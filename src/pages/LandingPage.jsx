import React from 'react'
import { Link } from 'react-router-dom'
import { CloudRain, Users, Bell, Map, Shield, Zap, AlertTriangle, Clock } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-background-card shadow-soft sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CloudRain className="w-8 h-8 text-primary-500" />
            <h1 className="text-2xl font-bold text-text-primary">Cyclone Sentinel</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-blue-50 to-teal-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-text-primary leading-tight mb-6">
                Stay One Step Ahead of the Storm
              </h1>
              <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                AI-powered early warning and family safety for cyclones, floods, and heatwaves.
                Predict risks early, protect your loved ones, and make informed decisions before disaster strikes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button variant="primary" size="lg" fullWidth>
                    <Shield className="w-5 h-5" />
                    Protect My Family
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="lg" fullWidth>
                    Login
                  </Button>
                </Link>
              </div>
              <p className="mt-6 text-sm text-text-muted">
                Join thousands of families staying safe with AI-powered climate intelligence
              </p>
            </div>
            <div className="relative">
              <div className="bg-background-card rounded-2xl shadow-soft-lg p-8">
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-teal-100 rounded-xl flex items-center justify-center">
                  <Map className="w-24 h-24 text-primary-500 opacity-50" />
                </div>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <span className="text-sm font-semibold text-red-800">HIGH RISK</span>
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <p className="text-sm text-text-secondary">
                    Live risk monitoring with explainable AI insights
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Proactive Protection, Not Reactive Warnings
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Unlike traditional alert systems, Cyclone Sentinel predicts, explains, and guides you through every step
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card hover className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                Early Risk Prediction
              </h3>
              <p className="text-text-secondary">
                AI analyzes weather patterns 24-48 hours ahead to predict cyclones, floods, and heatwaves before they strike
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Map className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                Visual Disaster Timeline
              </h3>
              <p className="text-text-secondary">
                Time-travel map shows past, present, and predicted disaster paths with cinematic clarity
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                Family & Group Safety
              </h3>
              <p className="text-text-secondary">
                Automatic alerts to all family members and neighbors, especially protecting vulnerable loved ones
              </p>
            </Card>

            <Card hover className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                Hyperlocal Alerts
              </h3>
              <p className="text-secondary">
                Get specific, actionable guidance tailored to your location, home type, and family situation
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              How Cyclone Sentinel Works
            </h2>
            <p className="text-xl text-text-secondary">
              Three simple steps to comprehensive climate protection
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="relative">
              <div className="bg-background-card rounded-2xl shadow-soft-md p-8 text-center">
                <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  Setup Your Profile
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Enter your location, add family members, and tell us about your home. Takes less than 2 minutes.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-background-card rounded-2xl shadow-soft-md p-8 text-center">
                <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  AI Monitors 24/7
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Our AI continuously analyzes real-time weather data, predicts risks, and explains why certain dangers are emerging.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-background-card rounded-2xl shadow-soft-md p-8 text-center">
                <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  Get Clear Instructions
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Receive actionable guidance for you and automatic alerts for your family — what to do, when, and why.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Preview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              See Cyclone Sentinel in Action
            </h2>
            <p className="text-xl text-text-secondary">
              Intuitive, powerful, and designed for emergencies
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                <AlertTriangle className="w-16 h-16 text-red-500 opacity-50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  Risk Dashboard
                </h3>
                <p className="text-text-secondary">
                  See current risk levels, AI explanations, and action checklists at a glance
                </p>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-teal-100 flex items-center justify-center">
                <Clock className="w-16 h-16 text-primary-500 opacity-50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  Time-Travel Map
                </h3>
                <p className="text-text-secondary">
                  Visualize disaster evolution from past to predicted future with interactive timeline
                </p>
              </div>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                <Users className="w-16 h-16 text-blue-500 opacity-50" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  Family Safety Hub
                </h3>
                <p className="text-text-secondary">
                  Monitor who received alerts, track family safety status, and manage your group
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-500 to-teal-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Don't Wait for the Next Storm
          </h2>
          <p className="text-xl text-primary-50 mb-8 leading-relaxed">
            Join thousands of families who've moved from reactive panic to proactive preparedness.
            Start protecting your loved ones today.
          </p>
          <Link to="/signup">
            <Button variant="secondary" size="lg">
              <Shield className="w-5 h-5" />
              Start Protecting My Family
            </Button>
          </Link>
          <p className="mt-6 text-primary-100 text-sm">
            Free to start. No credit card required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <CloudRain className="w-6 h-6" />
                <span className="font-bold text-lg">Cyclone Sentinel</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered climate preparedness for families and communities
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Cyclone Sentinel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
