import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

export interface UserData {
  uid: string
  name: string
  email: string
  role: 'parent' | 'student'
  progress: number
  quizScore: number
  certified: boolean
  paymentCompleted: boolean
  labProgress: number
  fluencyScore: number
  certId?: string
  createdAt?: unknown
}

export function calculateFluencyScore(
  progress: number,
  quizScore: number,
  labProgress: number
): number {
  return Math.round(progress * 0.4 + quizScore * 0.4 + labProgress * 0.2)
}

export async function createUserDoc(
  uid: string,
  data: Pick<UserData, 'name' | 'email' | 'role'>
) {
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    await setDoc(ref, {
      uid,
      ...data,
      progress: 0,
      quizScore: 0,
      certified: false,
      paymentCompleted: false,
      labProgress: 0,
      fluencyScore: 0,
      createdAt: serverTimestamp(),
    })
  }
}

export async function getUserDoc(uid: string): Promise<UserData | null> {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? (snap.data() as UserData) : null
}

export async function updateUserDoc(uid: string, data: Partial<UserData>) {
  await updateDoc(doc(db, 'users', uid), data as Record<string, unknown>)
}
