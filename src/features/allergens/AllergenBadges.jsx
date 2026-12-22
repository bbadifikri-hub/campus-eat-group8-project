// Feature: Allergen and halal info
// Owner: 2415663

function AllergenBadges({ item }) {
  // Only use it if it really is a list
  const allergens = Array.isArray(item.allergens) ? item.allergens : []

  return (
    <p>
      {item.halal === true && <span className="tag">Halal</span>}{' '}
      {allergens.map((a) => (
        <span key={a} className="tag">Contains {a}</span>
      ))}
    </p>
  )
}

export default AllergenBadges