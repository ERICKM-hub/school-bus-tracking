import { useAuth } from '../../context/AuthContext'
import Navbar from './Navbar'

export default function Layout({ children }) {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      {user && <Navbar />}
      <main className={user ? 'pt-16' : ''}>
        {children}
      </main>
    </div>
  )
}
