// Feature: Shop seed page (Adillicious)
// Owner: 2414771
// Based on SeedPage2415663.jsx by 2415663
import { useState } from 'react'
import { doc, setDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'
import { useAuth } from '../hooks/useAuth.js'

function SeedPage2414771() {
  const { user } = useAuth()
  const [status, setStatus] = useState('')

  async function handleSeed() {
    setStatus('Seeding…')
    try {
      const res = await fetch('/api/shop-2414771.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const [shop] = await res.json()
      const { menu, id, ...shopData } = shop

      // Shop first: the menu rule reads its ownerUid
      await setDoc(doc(db, 'vendors', id), { ...shopData, ownerUid: user.uid })

      const batch = writeBatch(db)
      menu.forEach(({ id: itemId, ...item }) => {
        batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
      })
      await batch.commit()
      setStatus(`Seeded ${id} (${menu.length} items)`)
    } catch (err) {
      setStatus(`Failed: ${err.message}`)
    }
  }

  return (
    <section>
      <h2 className="section-title">Seed Adillicious</h2>
      <button type="button" className="btn" onClick={handleSeed}>Seed shop</button>
      <p>{status}</p>
    </section>
  )
}

export default SeedPage2414771