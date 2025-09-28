import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer),
  { ssr: false }
)
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer),
  { ssr: false }
)
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker),
  { ssr: false }
)
const Popup = dynamic(
  () => import('react-leaflet').then(mod => mod.Popup),
  { ssr: false }
)
const Polyline = dynamic(
  () => import('react-leaflet').then(mod => mod.Polyline),
  { ssr: false }
)

export default function BusMap({ busNumber, allBuses, currentLocation, showRoute, onLocationUpdate }) {
  const [map, setMap] = useState(null)
  const [busLocations, setBusLocations] = useState({})
  const [route, setRoute] = useState([])

  // Default center (can be configured)
  const defaultCenter = [40.7128, -74.0060] // New York City

  useEffect(() => {
    if (allBuses) {
      const locations = {}
      allBuses.forEach(bus => {
        if (bus.currentLocation) {
          locations[bus.busNumber] = [bus.currentLocation.lat, bus.currentLocation.lng]
        }
      })
      setBusLocations(locations)
    }
  }, [allBuses])

  useEffect(() => {
    if (currentLocation && map) {
      map.setView([currentLocation.lat, currentLocation.lng], 15)
    }
  }, [currentLocation, map])

  // Simulate route data (in real app, this would come from backend)
  useEffect(() => {
    if (showRoute) {
      // Sample route coordinates
      const sampleRoute = [
        [40.7128, -74.0060],
        [40.7210, -74.0100],
        [40.7300, -74.0150],
        [40.7350, -74.0200],
        [40.7400, -74.0250]
      ]
      setRoute(sampleRoute)
    }
  }, [showRoute])

  // WebSocket connection for real-time updates
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:5000')
    
    ws.onopen = () => {
      console.log('WebSocket connected')
    }

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        if (data.type === 'LOCATION_UPDATE') {
          setBusLocations(prev => ({
            ...prev,
            [data.busId]: [data.location.lat, data.location.lng]
          }))
          
          if (onLocationUpdate) {
            onLocationUpdate(data.location)
          }
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error)
      }
    }

    ws.onclose = () => {
      console.log('WebSocket disconnected')
    }

    return () => {
      ws.close()
    }
  }, [onLocationUpdate])

  const getMapCenter = () => {
    if (currentLocation) {
      return [currentLocation.lat, currentLocation.lng]
    }
    
    if (busNumber && busLocations[busNumber]) {
      return busLocations[busNumber]
    }
    
    return defaultCenter
  }

  return (
    <div className="w-full h-full">
      <MapContainer
        center={getMapCenter()}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        ref={setMap}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Render all buses if allBuses prop is provided */}
        {allBuses && Object.entries(busLocations).map(([busNum, position]) => (
          <Marker key={busNum} position={position}>
            <Popup>
              <div className="text-center">
                <strong>Bus {busNum}</strong>
                <br />
                <span className="text-sm">
                  Last update: {new Date().toLocaleTimeString()}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Render specific bus if busNumber is provided */}
        {busNumber && busLocations[busNumber] && (
          <Marker position={busLocations[busNumber]}>
            <Popup>
              <div className="text-center">
                <strong>Bus {busNumber}</strong>
                <br />
                <span className="text-sm">
                  Your bus is here
                </span>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Render current driver location */}
        {currentLocation && (
          <Marker position={[currentLocation.lat, currentLocation.lng]}>
            <Popup>
              <div className="text-center">
                <strong>Your Location</strong>
                <br />
                <span className="text-sm">
                  Bus driver current position
                </span>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Render route if showRoute is true */}
        {showRoute && route.length > 0 && (
          <Polyline
            positions={route}
            color="blue"
            weight={4}
            opacity={0.7}
          />
        )}
      </MapContainer>

      {!busLocations[busNumber] && !allBuses && !currentLocation && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-80">
          <div className="text-center">
            <p className="text-gray-600">No location data available</p>
            <p className="text-sm text-gray-500">Waiting for GPS updates...</p>
          </div>
        </div>
      )}
    </div>
  )
}
