// Feature: Ramadan pre-order
// Owner: 2414771
import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'

export function useMyPreorders() {
  const { user } = useAuth()
  const [preorders, setPreorders] = useState([])

  useEffect(() => {
    const q = query(collection(db, 'preorders'), where('studentUid', '==', user.uid))
    return onSnapshot(
      q,
      (snap) => setPreorders(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => console.error(err),
    )
  }, [user.uid])

  return preorders
}