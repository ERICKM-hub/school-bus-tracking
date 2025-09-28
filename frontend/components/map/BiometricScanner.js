import { useState } from 'react'
import axios from 'axios'

export default function BiometricScanner({ onScan, onClose, action }) {
  const [scanMethod, setScanMethod] = useState('fingerprint') // 'fingerprint', 'facial', 'manual'
  const [manualStudentId, setManualStudentId] = useState('')
  const [isScanning, setIsScanning] = useState(false)

  const handleScan = async () => {
    if (scanMethod === 'manual' && !manualStudentId) {
      alert('Please enter student ID')
      return
    }

    setIsScanning(true)

    try {
      if (scanMethod === 'manual') {
        // For manual entry, we'll simulate a student ID
        onScan(manualStudentId, 'manual')
      } else {
        // Simulate biometric scan
        // In a real app, this would interface with biometric hardware
        const simulatedStudentId = `STU${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        
        // Verify biometric data with backend
        const verification = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/students/${simulatedStudentId}/verify-biometric`,
          {
            method: scanMethod,
            data: 'simulated_biometric_data'
          }
        )

        if (verification.data.success) {
          onScan(verification.data.studentId, scanMethod)
        } else {
          alert('Biometric verification failed')
        }
      }
    } catch (error) {
      console.error('Scan error:', error)
      alert('Scan failed. Please try again.')
    } finally {
      setIsScanning(false)
    }
  }

  const simulateHardwareScan = () => {
    setIsScanning(true)
    
    // Simulate hardware scan delay
    setTimeout(() => {
      const simulatedStudentId = `STU${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      onScan(simulatedStudentId, scanMethod)
      setIsScanning(false)
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {action === 'boarding' ? 'Board Student' : 'Alight Student'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Scan Method Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Verification Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['fingerprint', 'facial', 'manual'].map(method => (
                <button
                  key={method}
                  onClick={() => setScanMethod(method)}
                  className={`p-3 border rounded-md text-sm font-medium transition ${
                    scanMethod === method
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {method.charAt(0).toUpperCase() + method.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Manual Input */}
          {scanMethod === 'manual' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Student ID
              </label>
              <input
                type="text"
                value={manualStudentId}
                onChange={(e) => setManualStudentId(e.target.value)}
                placeholder="Enter student ID"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Scanner Interface */}
          {scanMethod !== 'manual' && (
            <div className="text-center">
              <div className="bg-gray-100 rounded-lg p-8 mb-4">
                {isScanning ? (
                  <div className="space-y-4">
                    <div className="animate-pulse bg-blue-400 rounded-full w-16 h-16 mx-auto"></div>
                    <p className="text-sm text-gray-600">Scanning {scanMethod}...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-blue-100 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {scanMethod === 'fingerprint' ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        )}
                      </svg>
                    </div>
                    <p className="text-sm text-gray-600">
                      Ready for {scanMethod} scan
                    </p>
                  </div>
                )}
              </div>
              
              <button
                onClick={simulateHardwareScan}
                disabled={isScanning}
                className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isScanning ? 'Scanning...' : `Start ${scanMethod} Scan`}
              </button>
            </div>
          )}

          {/* Manual Submit Button */}
          {scanMethod === 'manual' && (
            <button
              onClick={handleScan}
              disabled={!manualStudentId || isScanning}
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isScanning ? 'Processing...' : 'Submit'}
            </button>
          )}

          {/* Cancel Button */}
          <button
            onClick={onClose}
            className="w-full bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>

        <div className="mt-4 text-xs text-gray-500 text-center">
          <p>
            {action === 'boarding' 
              ? 'Scan student biometric to record boarding'
              : 'Scan student biometric to record alighting'
            }
          </p>
        </div>
      </div>
    </div>
  )
}
