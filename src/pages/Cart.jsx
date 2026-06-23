import CartItem from '../components/CartItem.jsx';

function Cart({
  cartItems,
  totalItems,
  totalPrice,
  onUpdateQuantity, // 1. Accept the new prop here
  onRemoveFromCart,
  onContinueShopping,
}) {
  const formattedTotal = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(totalPrice);

  return (
    <section className="page-section">
      <div className="page-heading compact">
        <p className="eyebrow">Shopping cart</p>
        <h1>Your selected products</h1>
        <p>Review product quantities, subtotals, and the full cart price.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty.</h2>
          <p>Add a product from the home page to see it here.</p>
          <button type="button" onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity} // 2. Pass it down to CartItem
                onRemoveFromCart={onRemoveFromCart}
              />
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Total items</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="summary-row">
              <span>Total price</span>
              <strong>{formattedTotal}</strong>
            </div>
            <button type="button">Checkout</button>
            <button
              className="secondary-button"
              type="button"
              onClick={onContinueShopping}
            >
              Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;