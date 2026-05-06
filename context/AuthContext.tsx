'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { onAuthStateChanged, User } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { getUserDoc, UserData } from '@/lib/firestore'

interface AuthContextType {
  user: User | null
  userDoc: UserData | null
  loading: boolean
  refreshUserDoc: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userDoc: null,
  loading: true,
  refreshUserDoc: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [userDoc, setUserDoc] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUserDoc = async () => {
    if (user) {
      const data = await getUserDoc(user.uid)
      setUserDoc(data)
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u)
      if (u) {
        const data = await getUserDoc(u.uid)
        setUserDoc(data)
      } else {
        setUserDoc(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  return (
    <AuthContext.Provider value={{ user, userDoc, loading, refreshUserDoc }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
