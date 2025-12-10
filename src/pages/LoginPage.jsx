import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CloudRain, ArrowRight, Loader } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await login(formData.email, formData.password)
      navigate('/app/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error on type
    if (error) setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Branding */}
        <div className="hidden md:block">
          <Link to="/" className="inline-flex items-center gap-3 mb-8">
            <CloudRain className="w-10 h-10 text-primary-500" />
            <span className="text-3xl font-bold text-text-primary">Cyclone Sentinel</span>
          </Link>
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Welcome Back
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed mb-6">
            Stay ahead of cyclones, floods, and heatwaves. Your family's safety starts here.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">AI-Powered Predictions</h3>
                <p className="text-text-secondary text-sm">Early warnings 24-48 hours ahead</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">Family Protection</h3>
                <p className="text-text-secondary text-sm">Automatic alerts to loved ones</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">Clear Action Steps</h3>
                <p className="text-text-secondary text-sm">Know exactly what to do and when</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="w-full">
          <div className="md:hidden mb-6">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <CloudRain className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold text-text-primary">Cyclone Sentinel</span>
            </Link>
          </div>

          <h2 className="text-3xl font-bold text-text-primary mb-2">
            Login to your account
          </h2>
          <p className="text-text-secondary mb-8">
            Enter your credentials to access your dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500" />
                <span className="text-sm text-text-secondary">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-primary-500 hover:text-primary-600 font-semibold">
                Forgot password?
              </Link>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-200">
                {error}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader className="w-5 h-5 animate-spin" />
                  Signing in...
                </div>
              ) : (
                <>
                  Login
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-text-secondary">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary-500 hover:text-primary-600 font-semibold">
                Create account
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default LoginPage
