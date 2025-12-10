import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CloudRain, ArrowLeft, Mail } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo: show success message
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-3 mb-8">
          <CloudRain className="w-10 h-10 text-primary-500" />
          <span className="text-3xl font-bold text-text-primary">Cyclone Sentinel</span>
        </Link>

        <Card>
          {!submitted ? (
            <>
              <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-8 h-8 text-primary-500" />
              </div>

              <h2 className="text-3xl font-bold text-text-primary mb-2">
                Reset your password
              </h2>
              <p className="text-text-secondary mb-8">
                Enter your email address and we'll send you a link to reset your password.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Send Reset Link
                </Button>
              </form>

              <div className="mt-6">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 font-semibold"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to login
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">✓</span>
              </div>

              <h2 className="text-2xl font-bold text-text-primary mb-3">
                Check your email
              </h2>
              <p className="text-text-secondary mb-8">
                We've sent a password reset link to <strong>{email}</strong>
              </p>

              <Link to="/login">
                <Button variant="primary" fullWidth>
                  Return to Login
                </Button>
              </Link>

              <p className="mt-6 text-sm text-text-secondary">
                Didn't receive the email?{' '}
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-primary-500 hover:text-primary-600 font-semibold"
                >
                  Try again
                </button>
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

export default ForgotPasswordPage
