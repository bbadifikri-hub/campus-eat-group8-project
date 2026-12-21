// Feature: Shop seed page
// Owner: 2410319
import { useState } from 'react'
import { doc, setDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase.js'
import { useAuth } from '../hooks/useAuth.js'

const PREFIX = '2410319-'
// Tambah awalan hanya jika belum ada, supaya tidak jadi 2410319-2410319-...
const withPrefix = (id) => (String(id).startsWith(PREFIX) ? String(id) : PREFIX + id)

function SeedPage() {
  const { user } = useAuth()
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSeed() {
    setBusy(true)
    setStatus('Loading vendors.json…')
    try {
      const res = await fetch('/api/vendors.json')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const vendors = await res.json()

      for (const v of vendors) {
        const { menu = [], id, ...vendorData } = v
        const vendorId = withPrefix(id)

        // 1) Tulis vendor dahulu. Rule menu membaca dokumen vendor untuk semak ownerUid,
        //    jadi dokumen itu mesti sudah wujud sebelum menu ditulis.
        await setDoc(doc(db, 'vendors', vendorId), { ...vendorData, ownerUid: user.uid })

        // 2) Tulis semua menu dalam satu batch (had 500 operasi, mencukupi).
        const batch = writeBatch(db)
        menu.forEach((m) => {
          const { id: itemId, ...itemData } = m
          batch.set(doc(db, 'vendors', vendorId, 'menu', withPrefix(itemId)), itemData)
        })
        await batch.commit()

        setStatus((s) => `${s}\nSeeded ${vendorId} (${menu.length} items)`)
      }
      setStatus((s) => `${s}\nDone.`)
    } catch (err) {
      setStatus(`Failed: ${err.code ?? ''} ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <h2 className="section-title">Seed my shop</h2>
      <p className="muted">Copies vendors.json into Firestore with the prefix {PREFIX}.</p>
      <button type="button" className="btn" onClick={handleSeed} disabled={busy}>
        {busy ? 'Seeding…' : 'Seed shop'}
      </button>
      <pre>{status}</pre>
    </section>
  )
}

export default SeedPage