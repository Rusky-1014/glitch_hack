import React, { useState } from 'react'
import {
  Users,
  UserPlus,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  MoreVertical,
  Edit,
  Trash2,
} from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'

const FamilySafety = () => {
  const [showAddMemberModal, setShowAddMemberModal] = useState(false)
  const [newMember, setNewMember] = useState({
    name: '',
    relation: '',
    contact: '',
    contactType: 'phone',
  })

  // Demo data
  const [familyMembers, setFamilyMembers] = useState([
    {
      id: 1,
      name: 'Ramesh Kumar',
      relation: 'Father',
      contact: '+91 98765 43210',
      contactType: 'phone',
      status: 'safe',
      lastAlert: '5:42 PM',
      location: 'Home',
    },
    {
      id: 2,
      name: 'Sujata Kumar',
      relation: 'Mother',
      contact: '+91 98765 43211',
      contactType: 'phone',
      status: 'safe',
      lastAlert: '5:42 PM',
      location: 'Home',
    },
    {
      id: 3,
      name: 'Priya Kumar',
      relation: 'Sister',
      contact: 'priya@example.com',
      contactType: 'email',
      status: 'safe',
      lastAlert: '5:42 PM',
      location: 'Office',
    },
    {
      id: 4,
      name: 'Mr. Sharma',
      relation: 'Neighbor',
      contact: '+91 98765 43213',
      contactType: 'phone',
      status: 'pending',
      lastAlert: '5:42 PM',
      location: 'Next door',
    },
    {
      id: 5,
      name: 'Grandma',
      relation: 'Grandmother',
      contact: '+91 98765 43214',
      contactType: 'phone',
      status: 'no-response',
      lastAlert: '5:42 PM',
      location: 'Home',
    },
  ])

  const getStatusInfo = (status) => {
    switch (status) {
      case 'safe':
        return {
          variant: 'safe',
          icon: CheckCircle2,
          text: 'Alert Received',
          color: 'text-green-600',
        }
      case 'pending':
        return {
          variant: 'caution',
          icon: Clock,
          text: 'Pending',
          color: 'text-yellow-600',
        }
      case 'no-response':
        return {
          variant: 'danger',
          icon: AlertCircle,
          text: 'No Response',
          color: 'text-red-600',
        }
      default:
        return {
          variant: 'neutral',
          icon: Clock,
          text: 'Unknown',
          color: 'text-gray-600',
        }
    }
  }

  const handleAddMember = () => {
    if (newMember.name && newMember.relation && newMember.contact) {
      setFamilyMembers([
        ...familyMembers,
        {
          ...newMember,
          id: Date.now(),
          status: 'pending',
          lastAlert: 'Never',
          location: 'Unknown',
        },
      ])
      setNewMember({ name: '', relation: '', contact: '', contactType: 'phone' })
      setShowAddMemberModal(false)
    }
  }

  const safeCount = familyMembers.filter((m) => m.status === 'safe').length
  const pendingCount = familyMembers.filter((m) => m.status === 'pending').length
  const noResponseCount = familyMembers.filter((m) => m.status === 'no-response').length

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Family & Group Safety
          </h1>
          <p className="text-text-secondary">
            Manage your safety network and send coordinated alerts
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowAddMemberModal(true)}>
            <UserPlus className="w-5 h-5" />
            Add Member
          </Button>
          <Button variant="primary">
            <Send className="w-5 h-5" />
            Send Alert to All
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-semibold mb-1">Total Members</p>
              <p className="text-3xl font-bold text-text-primary">{familyMembers.length}</p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-primary-500" />
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-semibold mb-1">Safe / Received</p>
              <p className="text-3xl font-bold text-green-600">{safeCount}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-semibold mb-1">Pending</p>
              <p className="text-3xl font-bold text-yellow-600">{pendingCount}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-semibold mb-1">No Response</p>
              <p className="text-3xl font-bold text-red-600">{noResponseCount}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Members List */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Safety Group Members</h2>
          <Badge variant="info" size="lg">
            {familyMembers.length} members
          </Badge>
        </div>

        <div className="space-y-4">
          {familyMembers.map((member) => {
            const statusInfo = getStatusInfo(member.status)
            const StatusIcon = statusInfo.icon

            return (
              <Card key={member.id} variant="bordered" hover className="transition-all">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                  {/* Avatar */}
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>

                  {/* Member Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-text-primary">
                          {member.name}
                        </h3>
                        <p className="text-sm text-text-secondary">{member.relation}</p>
                      </div>
                      <Badge variant={statusInfo.variant} size="md">
                        <StatusIcon className="w-4 h-4" />
                        {statusInfo.text}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mt-3">
                      <div className="flex items-center gap-2">
                        {member.contactType === 'phone' ? (
                          <Phone className="w-4 h-4 text-text-secondary flex-shrink-0" />
                        ) : (
                          <Mail className="w-4 h-4 text-text-secondary flex-shrink-0" />
                        )}
                        <span className="text-sm text-text-secondary truncate">
                          {member.contact}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-text-secondary flex-shrink-0" />
                        <span className="text-sm text-text-secondary">{member.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-text-secondary flex-shrink-0" />
                        <span className="text-sm text-text-secondary">
                          Last alert: {member.lastAlert}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button variant="outline" size="sm">
                      <Send className="w-4 h-4" />
                      Send Alert
                    </Button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5 text-text-secondary" />
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </Card>

      {/* Info Card */}
      <Card className="bg-blue-50 border-2 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-primary mb-2">
              How Family Safety Works
            </h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <p>
                <strong className="text-text-primary">Automatic Alerts:</strong> When we
                detect elevated risk for your location, all members receive simultaneous
                alerts via their preferred method.
              </p>
              <p>
                <strong className="text-text-primary">Status Tracking:</strong> See who has
                received and acknowledged alerts in real-time.
              </p>
              <p>
                <strong className="text-text-primary">Priority Groups:</strong> Members
                marked as vulnerable (elderly, children) receive alerts first with
                additional safety guidance.
              </p>
              <p>
                <strong className="text-text-primary">Manual Alerts:</strong> You can also
                send test alerts or emergency alerts manually at any time.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Add Member Modal */}
      <Modal
        isOpen={showAddMemberModal}
        onClose={() => setShowAddMemberModal(false)}
        title="Add New Member"
        size="md"
      >
        <div className="space-y-6">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={newMember.name}
            onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-semibold text-text-primary mb-2">
              Relation <span className="text-risk-danger">*</span>
            </label>
            <select
              value={newMember.relation}
              onChange={(e) => setNewMember({ ...newMember, relation: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors bg-white text-text-primary"
              required
            >
              <option value="">Select relation</option>
              <option value="Parent">Parent</option>
              <option value="Spouse">Spouse</option>
              <option value="Child">Child</option>
              <option value="Sibling">Sibling</option>
              <option value="Grandparent">Grandparent</option>
              <option value="Neighbor">Neighbor</option>
              <option value="Friend">Friend</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-primary mb-2">
              Contact Type <span className="text-risk-danger">*</span>
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="phone"
                  checked={newMember.contactType === 'phone'}
                  onChange={(e) =>
                    setNewMember({ ...newMember, contactType: e.target.value })
                  }
                  className="w-4 h-4 text-primary-500 border-gray-300 focus:ring-primary-500"
                />
                <span className="text-sm text-text-primary">Phone</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="email"
                  checked={newMember.contactType === 'email'}
                  onChange={(e) =>
                    setNewMember({ ...newMember, contactType: e.target.value })
                  }
                  className="w-4 h-4 text-primary-500 border-gray-300 focus:ring-primary-500"
                />
                <span className="text-sm text-text-primary">Email</span>
              </label>
            </div>
          </div>

          <Input
            label={newMember.contactType === 'phone' ? 'Phone Number' : 'Email Address'}
            type={newMember.contactType === 'phone' ? 'tel' : 'email'}
            placeholder={
              newMember.contactType === 'phone' ? '+91 98765 43210' : 'example@email.com'
            }
            value={newMember.contact}
            onChange={(e) => setNewMember({ ...newMember, contact: e.target.value })}
            required
          />

          <div className="flex gap-3 pt-4">
            <Button variant="ghost" fullWidth onClick={() => setShowAddMemberModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" fullWidth onClick={handleAddMember}>
              Add Member
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default FamilySafety
