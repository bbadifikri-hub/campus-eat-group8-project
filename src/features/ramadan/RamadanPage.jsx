// Feature: Ramadan pre-order
// Owner: 2414771
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useRamadan } from './useRamadan.js'

function RamadanPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { slots, error, addSlot, bookSlot } = useRamadan(id)
  const [isOwner, setIsOwner] = useState(false)
  const [type, setType] = useState('iftar')
  const [form, setForm] = useState({ date: '', time: '' })
  const [note, setNote] = useState('')
  const [message, setMessage] = useState('')
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    getDoc(doc(db, 'vendors', id))
      .then((s) => setIsOwner(s.data()?.ownerUid === user.uid))
      .catch(() => setIsOwner(false))
  }, [id, user.uid])

  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  async function run(action, success) {
    try {
      await action()
      setMessage(success)
    } catch (err) {
      setMessage(`Failed: ${err.message}`)
    }
  }

  function handleAdd(event) {
    event.preventDefault()
    if (!form.date || !form.time) return setMessage('Choose a date and time.')
    run(() => addSlot({ type, ...form }), 'Slot added.')
  }

  const shown = slots.filter((s) => s.type === type)

  return (
    <section>
      <h2 className="section-title">Ramadan pre-order</h2>
      {!online && <p className="muted">You are offline. Booking is disabled.</p>}
      {error && <p className="field-error">{error}</p>}

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="iftar">Iftar</option>
        <option value="sahur">Sahur</option>
      </select>

      {isOwner && (
        <form className="card form" onSubmit={handleAdd}>
          <h3>Add a slot</h3>
          <input type="date" value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <input type="time" value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })} />
          <button type="submit" className="btn" disabled={!online}>Add slot</button>
        </form>
      )}

      <label htmlFor="note">What would you like?</label>
      <input id="note" value={note} onChange={(e) => setNote(e.target.value)} />

      {shown.length === 0 && <p className="muted">No slots yet.</p>}
      {shown.map((slot) => (
        <div key={slot.id} className="card">
          <p>{slot.date} at {slot.time}</p>
          <button type="button" className="btn" disabled={!online || !note.trim()}
            onClick={() => run(() => bookSlot(slot, user.uid, note.trim()), 'Booked!')}>
            Book
          </button>
        </div>
      ))}
      <p>{message}</p>
    </section>
  )
}

export default RamadanPage