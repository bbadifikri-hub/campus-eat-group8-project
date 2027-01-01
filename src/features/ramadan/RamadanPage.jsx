// Feature: Ramadan pre-order
// Owner: 2414771
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import './ramadan.css'
import { useAuth } from '../../hooks/useAuth.js'
import { useVendors } from '../../hooks/useVendors.js'
import { useRamadan } from './useRamadan.js'
import { useMyPreorders } from './useMyPreorders.js'

const HOURS = {
  sahur: { min: '04:00', max: '05:30', label: '4:00 am to 5:30 am' },
  iftar: { min: '18:00', max: '20:00', label: '6:00 pm to 8:00 pm' },
}

function RamadanPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const popup = useRef(null)
  const [warning, setWarning] = useState('')
  const { user } = useAuth()
  const { vendors, loading } = useVendors()
  const { slots, error, addSlot, bookSlot } = useRamadan(id)
  const preorders = useMyPreorders()
  const [type, setType] = useState('iftar')
  const [form, setForm] = useState({ date: '', time: '' })
  const [itemName, setItemName] = useState('')
  const [message, setMessage] = useState('')
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  if (loading) return <p className="muted">Loading…</p>

  const shop = vendors.find((v) => v.id === id)
  if (!shop) return <p>Shop not found. <Link to="/">Back to vendors</Link></p>

  const isOwner = shop.ownerUid === user.uid
  const menu = shop.menu.filter((item) => item.available)
  const { min, max, label } = HOURS[type]
  // hide slots this user has already booked
  const booked = (s) => preorders.some((p) =>
    p.shopId === id && p.type === s.type && p.date === s.date && p.time === s.time)

  const shown = slots
    .filter((s) => s.type === type && s.time >= min && s.time <= max && !booked(s))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))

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
    if (form.time < min || form.time > max) {
        setWarning(`Time must be from ${label}.`)
        popup.current.showModal()
        return
    }
    if (slots.some((s) => s.type === type && s.date === form.date && s.time === form.time)) {
      setWarning('That slot already exists.')
      popup.current.showModal()
      return
    }
    run(() => addSlot({ type, ...form }), 'Slot added.')
  }

  async function handleBook(slot) {
    try {
      await bookSlot(slot, user.uid, itemName)
      navigate('/orders')
    } catch (err) {
      setMessage(`Failed: ${err.message}`)
    }
  }

  return (
    <section className="ramadan">
      <p><Link to={`/vendor/${id}`}>← {shop.name}</Link></p>
      <h2 className="section-title">Ramadan pre-order</h2>
      {!online && <p className="muted">You are offline. Booking is disabled.</p>}
      {error && <p className="field-error">{error}</p>}

      <div className="card form">
        <label htmlFor="type">Meal</label>
        <select id="type" value={type}
          onChange={(e) => { setType(e.target.value); setMessage('') }}>
          <option value="iftar">Iftar</option>
          <option value="sahur">Sahur</option>
        </select>
        <p className="muted">Pickup from {label}</p>

        <label htmlFor="item">Menu item</label>
        <select id="item" value={itemName} onChange={(e) => setItemName(e.target.value)}>
          <option value="">Select…</option>
          {menu.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name} (RM {item.price.toFixed(2)})
            </option>
          ))}
        </select>
      </div>

      {isOwner && (
        <form className="card form" onSubmit={handleAdd} noValidate>
          <h3>Add a slot</h3>
          <input type="date" value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <input type="time" min={min} max={max} value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })} />
          <button type="submit" className="btn" disabled={!online}>Add slot</button>
        </form>
      )}

      {shown.length === 0 && <p className="muted">No slots yet.</p>}
      {shown.map((slot) => (
        <div key={slot.id} className="card">
          <p>{slot.date} at {slot.time}</p>
          <button type="button" className="btn" disabled={!online || !itemName}
            onClick={() => handleBook(slot)}>
            Book
          </button>
        </div>
      ))}
      <p>{message}</p>

      <dialog ref={popup} className="popup">
        <p className="field-error">{warning}</p>
        <button type="button" className="btn" onClick={() => popup.current.close()}>OK</button>
      </dialog>
    </section>
  )
}

export default RamadanPage