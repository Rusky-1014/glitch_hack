import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CloudRain, ArrowRight, Loader } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { useAuth } from '../context/AuthContext'

const SignupPage = () => {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Basic validation
    const newErrors = {}
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms = 'You must agree to the terms'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    setServerError(null)

    try {
      await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })
      navigate('/onboarding')
    } catch (err) {
      console.error("Signup error:", err);
      // setServerError(err.message || 'Signup failed. Please try again.')

      // USER REQUEST: Force proceed even on error (Demo Mode)
      // Simulating a successful login if the actual one fails (e.g. duplicate email)
      const demoUser = {
        name: formData.name || 'Demo User',
        email: formData.email,
        id: 'demo-id-' + Date.now()
      };

      localStorage.setItem('authToken', 'demo-token-bypass');
      localStorage.setItem('user', JSON.stringify(demoUser));

      // We might need to update AuthContext state if we can, but a page reload would pick it up.
      // Since we can't easily access setUser from here without exposing it, we rely on local storage 
      // and the fact that Onboarding doesn't strictly check AuthContext active session immediately, 
      // or we accept that AuthContext might be slightly out of sync until a refresh.
      // Converting specific "Email already registered" error to a login attempt would be better, 
      // but "randomly go next" implies force.

      navigate('/onboarding');

    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    })
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      })
    }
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
            Join Cyclone Sentinel
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed mb-6">
            Create your account and start protecting your family from climate disasters in under 3 minutes.
          </p>
          <div className="bg-background-card rounded-xl p-6 shadow-soft">
            <p className="text-sm text-text-secondary mb-4 font-semibold">
              What happens after signup:
            </p>
            <ol className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary-500 text-white rounded-full text-sm font-bold flex-shrink-0">1</span>
                <span className="text-sm text-text-secondary">Set up your location and risk profile</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary-500 text-white rounded-full text-sm font-bold flex-shrink-0">2</span>
                <span className="text-sm text-text-secondary">Add family members for group alerts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-6 h-6 bg-primary-500 text-white rounded-full text-sm font-bold flex-shrink-0">3</span>
                <span className="text-sm text-text-secondary">Access your personalized dashboard</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <Card className="w-full">
          <div className="md:hidden mb-6">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <CloudRain className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold text-text-primary">Cyclone Sentinel</span>
            </Link>
          </div>

          <h2 className="text-3xl font-bold text-text-primary mb-2">
            Create your account
          </h2>
          <p className="text-text-secondary mb-8">
            Start protecting your family today
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Full Name"
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />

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
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              required
            />

            <div>
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleChange}
                  className="w-5 h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500 mt-0.5"
                />
                <span className="text-sm text-text-secondary">
                  I agree to the{' '}
                  <a href="#" className="text-primary-500 hover:text-primary-600 font-semibold">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-primary-500 hover:text-primary-600 font-semibold">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {errors.agreedToTerms && (
                <p className="mt-2 text-sm text-risk-danger">{errors.agreedToTerms}</p>
              )}
            </div>

            {serverError && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-200 mt-4">
                {serverError}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={loading}>
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader className="w-5 h-5 animate-spin" />
                  Creating Account...
                </div>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-text-secondary">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold">
                Login
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default SignupPage
