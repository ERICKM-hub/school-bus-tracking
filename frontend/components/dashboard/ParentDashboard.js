import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'
import BusMap from '../map/BusMap'

export default function ParentDashboard() {
  const { user } = useAuth()
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [busLocation, setBusLocation] = useState(null)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    fetchChildren()
    fetchNotifications()
  }, [user])

  const fetchChildren = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/students`)
      const userChildren = response.data.filter(student => 
        student.parent?._id === user.id
      )
      setChildren(userChildren)
      if (userChildren.length > 0) {
        setSelectedChild(userChildren[0])
      }
    } catch (error) {
      console.error('Error fetching children:', error)
    }
  }

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/${user.id}/notifications`)
      setNotifications(response.data.slice(0, 5)) // Show latest 5 notifications
    } catch (error) {
      console.error('Error fetching notifications:', error)
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
        <p className="text-gray-600">Track your children's school bus in real-time</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Children List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Your Children</h2>
            <div className="space-y-3">
              {children.map(child => (
                <div
                  key={child._id}
                  className={`p-4 border rounded-lg cursor-pointer transition ${
                    selectedChild?._id === child._id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedChild(child)}
                >
                  <h3 className="font-medium text-gray-900">{child.name}</h3>
                  <p className="text-sm text-gray-600">Grade: {child.grade}</p>
                  <p className="text-sm text-gray-600">
                    Bus: {child.assignedBus?.busNumber || 'Not assigned'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Notifications</h2>
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <p className="text-gray-500 text-sm">No notifications</p>
              ) : (
                notifications.map(notification => (
                  <div key={notification._id} className="p-3 bg-gray-50 rounded border">
                    <p className="text-sm text-gray-900">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Map and Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bus Map */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Bus Location {selectedChild && `- ${selectedChild.name}`}
            </h2>
            <div className="h-96 rounded-lg overflow-hidden">
              <BusMap 
                busNumber={selectedChild?.assignedBus?.busNumber} 
                onLocationUpdate={setBusLocation}
              />
            </div>
          </div>

          {/* Bus Details */}
          {selectedChild?.assignedBus && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Bus Information</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Bus Number</p>
                  <p className="font-medium">{selectedChild.assignedBus.busNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Driver</p>
                  <p className="font-medium">{selectedChild.assignedBus.driver?.name || 'Not assigned'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    selectedChild.assignedBus.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {selectedChild.assignedBus.status}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Capacity</p>
                  <p className="font-medium">
                    {selectedChild.assignedBus.currentStudents?.length || 0} / {selectedChild.assignedBus.capacity}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
