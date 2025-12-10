import React, { useState } from 'react'
import {
  Bell,
  AlertTriangle,
  Users,
  Clock,
  ChevronRight,
  Filter,
  Search,
} from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

const AlertsCenter = () => {
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedAlert, setSelectedAlert] = useState(null)
  const [showAlertModal, setShowAlertModal] = useState(false)

  // Demo alert data
  const alerts = [
    {
      id: 1,
      type: 'high',
      title: 'High Cyclone Risk - Immediate Action Required',
      reason: 'Cyclone "Amphan" approaching coastal areas with wind speeds exceeding 85 km/h. Heavy rainfall and storm surge expected.',
      timestamp: 'Today, 5:42 PM',
      sentTo: 5,
      receivedBy: 4,
      actions: [
        'Move to higher ground immediately',
        'Secure all outdoor items',
        'Stock emergency supplies',
        'Avoid all non-essential travel',
      ],
    },
    {
      id: 2,
      type: 'medium',
      title: 'Medium Flood Risk - Monitor Conditions',
      reason: 'Continuous heavy rainfall over the past 6 hours. Water levels rising in low-lying areas.',
      timestamp: 'Today, 2:15 PM',
      sentTo: 5,
      receivedBy: 5,
      actions: [
        'Monitor water levels near your area',
        'Keep emergency contacts ready',
        'Avoid driving through flooded roads',
      ],
    },
    {
      id: 3,
      type: 'high',
      title: 'High Wind Alert - Stay Indoors',
      reason: 'Wind speeds have increased to 65 km/h with gusts up to 80 km/h. Flying debris risk.',
      timestamp: 'Today, 11:30 AM',
      sentTo: 5,
      receivedBy: 5,
      actions: [
        'Stay indoors and away from windows',
        'Secure loose outdoor objects',
        'Charge all electronic devices',
      ],
    },
    {
      id: 4,
      type: 'test',
      title: 'Test Alert - Family Safety System Check',
      reason: 'This is a test alert to verify your family safety network is working correctly.',
      timestamp: 'Yesterday, 8:00 PM',
      sentTo: 5,
      receivedBy: 4,
      actions: ['Acknowledge receipt', 'Update contact information if needed'],
    },
    {
      id: 5,
      type: 'medium',
      title: 'Medium Rainfall Alert - Prepare for Heavy Rain',
      reason: 'Moderate to heavy rainfall expected over the next 12 hours. Potential for localized flooding.',
      timestamp: 'Yesterday, 3:45 PM',
      sentTo: 5,
      receivedBy: 5,
      actions: [
        'Clear drainage systems around your home',
        'Keep valuables on higher shelves',
        'Monitor weather updates',
      ],
    },
    {
      id: 6,
      type: 'low',
      title: 'Weather Improvement - Risk Decreasing',
      reason: 'Weather conditions improving. Risk level decreasing from Medium to Low over the next 6 hours.',
      timestamp: '2 days ago, 6:00 PM',
      sentTo: 5,
      receivedBy: 5,
      actions: [
        'You may resume normal activities',
        'Continue monitoring weather updates',
        'Check for any damage to property',
      ],
    },
  ]

  const filters = [
    { id: 'all', label: 'All Alerts', count: alerts.length },
    { id: 'high', label: 'High Risk', count: alerts.filter((a) => a.type === 'high').length },
    {
      id: 'medium',
      label: 'Medium Risk',
      count: alerts.filter((a) => a.type === 'medium').length,
    },
    { id: 'test', label: 'Test Alerts', count: alerts.filter((a) => a.type === 'test').length },
  ]

  const filteredAlerts =
    selectedFilter === 'all'
      ? alerts
      : alerts.filter((alert) => alert.type === selectedFilter)

  const getRiskBadgeVariant = (type) => {
    switch (type) {
      case 'high':
        return 'danger'
      case 'medium':
        return 'caution'
      case 'low':
        return 'safe'
      case 'test':
        return 'info'
      default:
        return 'neutral'
    }
  }

  const getRiskIconColor = (type) => {
    switch (type) {
      case 'high':
        return 'text-risk-danger'
      case 'medium':
        return 'text-risk-caution'
      case 'low':
        return 'text-risk-safe'
      case 'test':
        return 'text-blue-500'
      default:
        return 'text-gray-500'
    }
  }

  const handleAlertClick = (alert) => {
    setSelectedAlert(alert)
    setShowAlertModal(true)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Alerts Center</h1>
          <p className="text-text-secondary">
            View all past alerts and system notifications
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Filter className="w-5 h-5" />
            Export History
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                selectedFilter === filter.id
                  ? 'bg-primary-500 text-white shadow-soft'
                  : 'bg-background-dark text-text-secondary hover:bg-gray-300'
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  selectedFilter === filter.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-300 text-text-primary'
                }`}
              >
                {filter.count}
              </span>
            </button>
          ))}
        </div>
      </Card>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <Card className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">No alerts found</h3>
            <p className="text-text-secondary">
              No alerts match the selected filter criteria
            </p>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card
              key={alert.id}
              hover
              className="cursor-pointer transition-all"
              onClick={() => handleAlertClick(alert)}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    alert.type === 'high'
                      ? 'bg-red-100'
                      : alert.type === 'medium'
                      ? 'bg-yellow-100'
                      : alert.type === 'test'
                      ? 'bg-blue-100'
                      : 'bg-green-100'
                  }`}
                >
                  <AlertTriangle className={`w-6 h-6 ${getRiskIconColor(alert.type)}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-text-primary">{alert.title}</h3>
                        <Badge variant={getRiskBadgeVariant(alert.type)} size="sm">
                          {alert.type.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-text-secondary text-sm line-clamp-2">
                        {alert.reason}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-text-secondary flex-shrink-0" />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-text-secondary">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{alert.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>
                        Sent to {alert.sentTo} members • {alert.receivedBy} received
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Alert Detail Modal */}
      <Modal
        isOpen={showAlertModal}
        onClose={() => {
          setShowAlertModal(false)
          setSelectedAlert(null)
        }}
        title="Alert Details"
        size="lg"
      >
        {selectedAlert && (
          <div className="space-y-6">
            {/* Alert Header */}
            <div className="flex items-start gap-4">
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  selectedAlert.type === 'high'
                    ? 'bg-red-100'
                    : selectedAlert.type === 'medium'
                    ? 'bg-yellow-100'
                    : selectedAlert.type === 'test'
                    ? 'bg-blue-100'
                    : 'bg-green-100'
                }`}
              >
                <AlertTriangle
                  className={`w-8 h-8 ${getRiskIconColor(selectedAlert.type)}`}
                />
              </div>
              <div className="flex-1">
                <Badge variant={getRiskBadgeVariant(selectedAlert.type)} size="md">
                  {selectedAlert.type.toUpperCase()} RISK
                </Badge>
                <h2 className="text-2xl font-bold text-text-primary mt-2">
                  {selectedAlert.title}
                </h2>
                <p className="text-sm text-text-secondary mt-1">{selectedAlert.timestamp}</p>
              </div>
            </div>

            {/* Reason */}
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-2">Why this alert?</h3>
              <p className="text-text-secondary leading-relaxed">{selectedAlert.reason}</p>
            </div>

            {/* Recommended Actions */}
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-3">
                Recommended Actions
              </h3>
              <div className="space-y-2">
                {selectedAlert.actions.map((action, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-background rounded-lg"
                  >
                    <div className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-text-primary flex-1">{action}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recipients */}
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-3">
                Alert Recipients ({selectedAlert.sentTo})
              </h3>
              <div className="bg-background rounded-lg p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">
                    <strong className="text-text-primary">
                      {selectedAlert.receivedBy}
                    </strong>{' '}
                    of {selectedAlert.sentTo} members received this alert
                  </span>
                  <Badge
                    variant={
                      selectedAlert.receivedBy === selectedAlert.sentTo ? 'safe' : 'caution'
                    }
                    size="sm"
                  >
                    {selectedAlert.receivedBy === selectedAlert.sentTo
                      ? 'All Received'
                      : 'Partial'}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                fullWidth
                onClick={() => {
                  setShowAlertModal(false)
                  setSelectedAlert(null)
                }}
              >
                Close
              </Button>
              <Button variant="primary" fullWidth>
                <Bell className="w-5 h-5" />
                Resend Alert
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default AlertsCenter
