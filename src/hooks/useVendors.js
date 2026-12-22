import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase.js'

// Custom hook that hides the fetch / loading / error logic from Week 3 behind one call.
export function useVendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

   useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    async function load() {
      try {
        const vendorSnap = await getDocs(collection(db, 'vendors'))
        const list = await Promise.all(
          vendorSnap.docs.map(async (v) => {
            const menuSnap = await getDocs(collection(db, 'vendors', v.id, 'menu'))
            return {
              id: v.id,
              ...v.data(),
              menu: menuSnap.docs.map((m) => ({ id: m.id, ...m.data() })),
            }
          }),
        )
        if (!cancelled) setVendors(list)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()

    return () => { cancelled = true }
  }, [reloadKey])

  const reload = () => setReloadKey((k) => k + 1)
  return { vendors, loading, error, reload }
}
