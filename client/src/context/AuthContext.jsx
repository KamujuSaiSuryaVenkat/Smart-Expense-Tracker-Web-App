import { createContext, useContext, useEffect, useState } from 'react'
import { fetchProfile, loginRequest, registerRequest, demoLogin as demoLoginRequest } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const token = window.localStorage.getItem('auth_token')
    if (!token) {
      setLoading(false)
      return
    }

    fetchProfile()
      .then((profile) => {
        setUser(profile)
      })
      .catch(() => {
        window.localStorage.removeItem('auth_token')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const login = async ({ email, password }) => {
    setLoading(true)
    setError(null)
    try {
      const payload = await loginRequest({ email, password })
      window.localStorage.setItem('auth_token', payload.token)
      setUser(payload.user)
      return payload.user
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async ({ name, email, password }) => {
    setLoading(true)
    setError(null)
    try {
      const payload = await registerRequest({ name, email, password })
      window.localStorage.setItem('auth_token', payload.token)
      setUser(payload.user)
      return payload.user
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const demoLogin = async () => {
    setLoading(true)
    setError(null)
    try {
      const payload = await demoLoginRequest()
      window.localStorage.setItem('auth_token', payload.token)
      setUser(payload.user)
      return payload.user
    } catch (error) {
      setError(error.message)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    window.localStorage.removeItem('auth_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
