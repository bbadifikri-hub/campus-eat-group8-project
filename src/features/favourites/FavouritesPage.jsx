// Feature : favourites
// owner : 2410319

import { useFavourites } from '../useFavourites'
import { useCart } from '../../hooks/useCart'

function FavouritesPage(){
    const { favourites, toggleFavourite } = useFavourites()
    const { addToCart } = useCart()

    if (favourites.length === 0) {
        return <section><h2 className = "section-tittle">Favourites</h2><p className="muted">No favourites yet.</p></section>
    }
    return(
        <section>
            <h2 className="section-title">Favourites</h2>
            <ul className="cart-list">
                {favourites.map((f)=>(
                    <li key={f.id} className="cart-line">
                        <p className="cart-name">{f.name} . RM {f.price.toFixed(2)}</p>
                        <button type = "button" className="btn" onClick={() => addToCart({id: f.id, name: f.name, price: f.price})}>Add to cart</button>
                        <button type="button" className="link danger" onClick={() => toggleFavourite(f)}>Remove</button>

                    </li>
                ))}
            </ul>
        </section>
    )
}
export default FavouritesPage