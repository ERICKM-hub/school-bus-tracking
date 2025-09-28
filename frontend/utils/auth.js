import jwtDecode from 'jwt-decode'

export const isTokenExpired = (token) => {
  if (!token) return true
  
  try {
    const decoded = jwtDecode(token)
    const currentTime = Date.now() / 1000
    return decoded.exp < currentTime
  } catch (error) {
    return true
  }
}

export const getUserFromToken = (token) => {
  if (!token) return null
  
  try {
    return jwtDecode(token)
  } catch (error) {
    return null
  }
}

export const hasRole = (user, roles) => {
  if (!user || !user.role) return false
  return Array.isArray(roles) ? roles.includes(user.role) : user.role === roles
}
