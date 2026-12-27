// Feature: Easy ordering (OKU) · owner <matric>
// One tap puts every item from an old order back in the cart.
import { useNavigate } from "react-router";
import { useCart } from "../../hooks/useCart.js";

function OrderAgainButton({ order }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  function handleClick() {
    order.lines.forEach((line) => {
      for (let i = 0; i < line.qty; i++) addToCart(line.item);
    });
    navigate("/cart");
  }

  return (
    <button type="button" className="btn" onClick={handleClick}>
      Order again
    </button>
  );
}

export default OrderAgainButton;
