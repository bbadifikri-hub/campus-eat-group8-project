// Feature: Ramadan pre-order
// Owner: 2414771
import { useEffect, useState } from 'react'
import { addDoc, collection, onSnapshot, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase.js'

export function useRamadan(shopId) {
  const [slots, setSlots] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    // the feature will use live updates, returning onSnapshot's result unsubscribes on leave
    return onSnapshot(
      collection(db, 'vendors', shopId, 'slots'),
      (snap) => setSlots(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => setError(err.message),
    )
  }, [shopId])

  // vendor: create a slot { type, date, time }
  function addSlot(slot) {
    return addDoc(collection(db, 'vendors', shopId, 'slots'), slot)
  }

  // student: book a slot
  function bookSlot(slot, uid, note) {
    return addDoc(collection(db, 'preorders'), {
      shopId,
      slotId: slot.id,
      type: slot.type,
      date: slot.date,
      time: slot.time,
      note,
      studentUid: uid,
      createdAt: serverTimestamp(),
    })
  }

  return { slots, error, addSlot, bookSlot }
}