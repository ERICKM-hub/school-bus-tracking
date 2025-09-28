import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  const getRoleDisplay = (role) => {
    switch (role) {
      case 'admin':
        return 'Administrator'
      case 'parent':
        return 'Parent'
      case 'driver':
        return 'Bus Driver'
      default:
        return role
    }
  }

  return (
    <nav className="bg-white shadow-sm border-b fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-gray-900">
              School Bus Tracking
            </h1>
            <div className="ml-4 flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                Welcome, {user?.name}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {getRoleDisplay(user?.role)}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={logout}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 hover:text-gray-700 focus:outline-none transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
