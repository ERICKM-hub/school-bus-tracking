import { useRouter } from 'next/router'
import { useAuth } from '../../../context/AuthContext'
import ParentDashboard from '../../../components/dashboard/ParentDashboard'
import AdminDashboard from '../../../components/dashboard/AdminDashboard'
import DriverDashboard from '../../../components/dashboard/DriverDashboard'
import Layout from '../../../components/common/Layout'

export default function Dashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const { role } = router.query

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    router.push('/login')
    return null
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'parent':
        return <ParentDashboard />
      case 'admin':
        return <AdminDashboard />
      case 'driver':
        return <DriverDashboard />
      default:
        return <div>Invalid role</div>
    }
  }

  return (
    <Layout>
      {renderDashboard()}
    </Layout>
  )
}
