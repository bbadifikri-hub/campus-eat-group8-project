// Feature: Allergen and halal info
// Owner: 2415663
import { useEffect, useState } from 'react'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useMyMenu } from './useMyMenu.js'

function AllergenEditPage() {
  const { user } = useAuth()
  const { shop, items, loading, error } = useMyMenu(user.uid)
  const [choices, setChoices] = useState([])
  const [saveError, setSaveError] = useState('')

  // The list of allergens is fixed data, kept in a JSON file
  useEffect(() => {
    fetch('/data/allergens.json')
      .then((res) => res.json())
      .then((data) => setChoices(data.allergens))
      .catch(() => setChoices([]))
  }, [])

  // Change only the given fields of one menu item
  function save(itemId, changes) {
    setSaveError('')
    updateDoc(doc(db, 'vendors', shop.id, 'menu', itemId), changes).catch((err) =>
      setSaveError(err.code),
    )
  }

  function toggleAllergen(item, name) {
    const current = Array.isArray(item.allergens) ? item.allergens : []
    const next = current.includes(name)
      ? current.filter((a) => a !== name) // untick: remove it
      : [...current, name] // tick: add it
    save(item.id, { allergens: next })
  }

  if (loading) return <p className="muted">Loading…</p>
  if (error) return <p className="field-error">{error}</p>
  if (!shop) return <p className="muted">Only a shop owner can use this page.</p>

  return (
    <section>
      <h2 className="section-title">Allergens and halal: {shop.name}</h2>
      {saveError && <p className="field-error">Not saved: {saveError}</p>}

      {items.map((item) => (
        <fieldset key={item.id} className="card">
          <legend>{item.name}</legend>
          <label>
            <input
              type="checkbox"
              checked={item.halal === true}
              onChange={(e) => save(item.id, { halal: e.target.checked })}
            />{' '}
            Halal
          </label>
          <p>Contains:</p>
          {choices.map((name) => (
            <label key={name}>
              <input
                type="checkbox"
                checked={Array.isArray(item.allergens) && item.allergens.includes(name)}
                onChange={() => toggleAllergen(item, name)}
              />{' '}
              {name}{' '}
            </label>
          ))}
        </fieldset>
      ))}
    </section>
  )
}

export default AllergenEditPage