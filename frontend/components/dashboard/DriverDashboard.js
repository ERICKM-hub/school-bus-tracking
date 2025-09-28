import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'
import BusMap from '../map/BusMap'
import BiometricScanner from '../map/BiometricScanner'

export default function DriverDashboard() {
  const { user } = useAuth()
  const [assignedBus, setAssignedBus] = useState(null)
  const [currentLocation, setCurrentLocation] = useState(null)
  const [studentsOnBoard, setStudentsOnBoard] = useState([])
  const [showScanner, setShowScanner] = useState(false)
  const [scanAction, setScanAction] = useState('') // 'boarding' or 'alighting'

  useEffect(() => {
    if (user?.assignedBus) {
      fetchBusDetails()
    }
    startLocationTracking()
  }, [user])

  const fetchBusDetails = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/buses/${user.assignedBus._id}`)
      setAssignedBus(response.data)
      setStudentsOnBoard(response.data.currentStudents || [])
    } catch (error) {
      console.error('Error fetching bus details:', error)
    }
  }

  const startLocationTracking = () => {
    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setCurrentLocation({ lat: latitude, lng: longitude })
          updateBusLocation(latitude, longitude)
        },
        (error) => {
          console.error('Error getting location:', error)
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
        }
      )
    }
  }

  const updateBusLocation = async (lat, lng) => {
    if (!assignedBus) return
    
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/buses/${assignedBus._id}/location`, {
        lat,
        lng,
        speed: 0, // Could calculate from previous positions
        heading: 0
      })
    } catch (error) {
      console.error('Error updating bus location:', error)
    }
  }

  const handleBiometricScan = async (studentId, method) => {
    try {
      if (scanAction === 'boarding') {
        await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/buses/${assignedBus._id}/board`, {
          studentId,
          method
        })
        alert('Student boarded successfully!')
      } else if (scanAction === 'alighting') {
        await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/buses/${assignedBus._id}/alight`, {
          studentId,
          method
        })
        alert('Student alighted successfully!')
      }
      
      setShowScanner(false)
      fetchBusDetails() // Refresh bus data
    } catch (error) {
      console.error('Error processing student:', error)
      alert(error.response?.data?.message || 'Error processing student')
    }
  }

  const openScanner = (action) => {
    setScanAction(action)
    setShowScanner(true)
  }

  if (!assignedBus) {
    return (
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">No Bus Assigned</h1>
          <p className="text-gray-600">Please contact administrator to assign a bus.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Driver Dashboard</h1>
        <p className="text-gray-600">Bus {assignedBus.busNumber} - {assignedBus.licensePlate}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Controls */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button
                onClick={() => openScanner('boarding')}
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
              >
                Board Student
              </button>
              <button
                onClick={() => openScanner('alighting')}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
              >
                Alight Student
              </button>
              <button
                onClick={() => openScanner('manual')}
                className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 transition"
              >
                Manual Entry
              </button>
            </div>
          </div>

          {/* Current Location */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Current Location</h2>
            {currentLocation ? (
              <div className="text-sm text-gray-600">
                <p>Lat: {currentLocation.lat.toFixed(6)}</p>
                <p>Lng: {currentLocation.lng.toFixed(6)}</p>
                <p className="mt-2 text-green-600 font-medium">Location tracking active</p>
              </div>
            ) : (
              <p className="text-yellow-600">Acquiring location...</p>
            )}
          </div>

          {/* Students on Board */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Students on Board ({studentsOnBoard.length}/{assignedBus.capacity})
            </h2>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {studentsOnBoard.length === 0 ? (
                <p className="text-gray-500 text-sm">No students on board</p>
              ) : (
                studentsOnBoard.map(item => (
                  <div key={item.student._id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium text-sm">{item.student.name}</p>
                      <p className="text-xs text-gray-500">
                        Boarded: {new Date(item.boardedAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      {item.scannedBy}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Map */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Live Location</h2>
            <div className="h-96 rounded-lg overflow-hidden">
              <BusMap 
                busNumber={assignedBus.busNumber}
                currentLocation={currentLocation}
                showRoute={true}
              />
            </div>
          </div>

          {/* Bus Status */}
          <div className="bg-white rounded-lg shadow p-6 mt-6">
            <h2 className="text-lg font-semibold mb-4">Bus Status</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{studentsOnBoard.length}</p>
                <p className="text-sm text-gray-600">On Board</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">{assignedBus.capacity}</p>
                <p className="text-sm text-gray-600">Capacity</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">
                  {assignedBus.currentLocation ? 'Active' : 'Offline'}
                </p>
                <p className="text-sm text-gray-600">Status</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-600">
                  {assignedBus.route ? 'Yes' : 'No'}
                </p>
                <p className="text-sm text-gray-600">Route Set</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Biometric Scanner Modal */}
      {showScanner && (
        <BiometricScanner
          onScan={handleBiometricScan}
          onClose={() => setShowScanner(false)}
          action={scanAction}
        />
      )}
    </div>
  )
}
