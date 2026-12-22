// Feature: Allergen and halal info
// Owner: 2415663
import { useState } from 'react'
import MenuList from '../../components/MenuList.jsx'
import { useAllergenList } from './useAllergenList.js'

// MenuList with tick boxes above it. Other props are passed straight on.
function AllergenFilteredMenu({ items, ...rest }) {
  const choices = useAllergenList()
  const [avoid, setAvoid] = useState([])

  function toggle(name) {
    setAvoid((current) =>
      current.includes(name) ? current.filter((a) => a !== name) : [...current, name],
    )
  }

  // While filtering, also hide items with no allergen info: unknown is not safe
  const shown =
    avoid.length === 0
      ? items
      : items.filter(
          (item) =>
            Array.isArray(item.allergens) && !item.allergens.some((a) => avoid.includes(a)),
        )

  return (
    <>
      <p>
        Hide items containing:{' '}
        {choices.map((name) => (
          <label key={name}>
            <input type="checkbox" checked={avoid.includes(name)} onChange={() => toggle(name)} />{' '}
            {name}{' '}
          </label>
        ))}
      </p>
      {avoid.length > 0 && (
        <p className="muted">
          Showing {shown.length} of {items.length} items. Items without allergen info are hidden.
          Please confirm with the shop.
        </p>
      )}
      <MenuList {...rest} items={shown} />
    </>
  )
}

export default AllergenFilteredMenu