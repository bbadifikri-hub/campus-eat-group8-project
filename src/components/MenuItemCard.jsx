import AllergenBadges from '../features/allergens/AllergenBadges.jsx'

// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd, isFavourite, onToggleFavourite}) {
  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <AllergenBadges item={item} />
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
      {onToggleFavourite && (
      <button type="button" aria-pressed={isFavourite}
        aria-label={isFavourite ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}
        onClick={onToggleFavourite}>
        {isFavourite ? '♥' : '♡'}
      </button>
      )}
    </article>
  )
}

export default MenuItemCard
