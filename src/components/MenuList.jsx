import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useFavourites} from '../features/favourites/useFavourites.js'

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items, vendorId }) {
  const { addToCart } = useCart()
  const { favourites, toggleFavourite} = useFavourites()
  
  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} 
        item={item} 
        onAdd={addToCart}
        isFavourite={favourites.some((f) => f.id === item.id)}
        onToggleFavourite={()=> toggleFavourite({...item, vendorId})} 
        />
      ))}
    </div>
  )
}

export default MenuList
