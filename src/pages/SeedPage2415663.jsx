// Feature: Shop seed page (Sarap Pagi)
// Owner: 2415663
// Based on SeedPage.jsx by 2410319
import { useState } from 'react'
import { doc, setDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'
import { useAuth } from '../hooks/useAuth.js'

function SeedPage2415663() {
  const { user } = useAuth()
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSeed() {
    setBusy(true)
    setStatus('Loading shop-2415663.json…')
    try {
      // Only my shop is in this file
      const res = await fetch('/api/shop-2415663.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const vendors = await res.json()

      for (const v of vendors) {
        // Take id and menu out; the rest are the shop's fields
        const { menu = [], id, ...vendorData } = v

        // Shop first: the menu rule reads its ownerUid
        await setDoc(doc(db, 'vendors', id), { ...vendorData, ownerUid: user.uid })

        // Then all menu items in one batch
        const batch = writeBatch(db)
        menu.forEach((m) => {
          const { id: itemId, ...itemData } = m
          batch.set(doc(db, 'vendors', id, 'menu', itemId), itemData)
        })
        await batch.commit()

        setStatus(`Seeded ${id} (${menu.length} items)`)
      }
    } catch (err) {
      setStatus(`Failed: ${err.code ?? ''} ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <h2 className="section-title">Seed Sarap Pagi</h2>
      <p className="muted">Copies shop-2415663.json into Firestore.</p>
      <button type="button" className="btn" onClick={handleSeed} disabled={busy}>
        {busy ? 'Seeding…' : 'Seed shop'}
      </button>
      <pre>{status}</pre>
    </section>
  )
}

export default SeedPage2415663