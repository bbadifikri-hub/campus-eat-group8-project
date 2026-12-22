// Feature: Allergen and halal info
// Owner: 2415663
import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../../firebase.js'

// Live menu of the shop owned by this user
export function useMyMenu(uid) {
  const [shop, setShop] = useState(null)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // 1) Find the shop whose ownerUid is me
  useEffect(() => {
    const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const first = snap.docs[0]
        setShop(first ? { id: first.id, ...first.data() } : null)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe // stop listening when the page closes
  }, [uid])

  // 2) Listen to that shop's menu
  const shopId = shop?.id
  useEffect(() => {
    if (!shopId) return
    const unsubscribe = onSnapshot(
      collection(db, 'vendors', shopId, 'menu'),
      (snap) => setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => setError(err.message),
    )
    return unsubscribe
  }, [shopId])

  return { shop, items, loading, error }
}