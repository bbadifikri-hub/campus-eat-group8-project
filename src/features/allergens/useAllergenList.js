// Feature: Allergen and halal info
// Owner: 2415663
import { useEffect, useState } from 'react'

// Fixed list, loaded over HTTP so the service worker can cache it later
export function useAllergenList() {
  const [allergens, setAllergens] = useState([])

  useEffect(() => {
    fetch('/data/allergens.json')
      .then((res) => res.json())
      .then((data) => setAllergens(data.allergens))
      .catch(() => setAllergens([])) // offline and never loaded before
  }, [])

  return allergens
}