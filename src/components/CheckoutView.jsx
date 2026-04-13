function CheckoutView({ items, subtotal, onBack, onPlaceOrder, orderPlaced }) {
  const hasItems = items.length > 0;
  const shipping = subtotal > 150 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <section className="checkout-view">
      <div className="checkout-view__intro">
        <button className="brutal-button brutal-button--ghost" type="button" onClick={onBack}>
          BACK TO SHOP
        </button>
        <div>
          <p className="eyebrow">Secure Checkout</p>
          <h1>FAST DETAILS. CLEAN FINISH.</h1>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={onPlaceOrder}>
          <section className="checkout-card">
            <h2>Shipping</h2>
            <div className="checkout-grid">
              <label>
                Full Name
                <input type="text" placeholder="Avery Raw" required />
              </label>
              <label>
                Email
                <input type="email" placeholder="drop@rawclaw.com" required />
              </label>
              <label className="checkout-grid__full">
                Street Address
                <input type="text" placeholder="221 Poster Alley" required />
              </label>
              <label>
                City
                <input type="text" placeholder="Mumbai" required />
              </label>
              <label>
                Postal Code
                <input type="text" placeholder="400001" required />
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <h2>Payment</h2>
            <div className="checkout-grid">
              <label className="checkout-grid__full">
                Card Number
                <input type="text" inputMode="numeric" placeholder="4242 4242 4242 4242" required />
              </label>
              <label>
                Expiry
                <input type="text" placeholder="12/28" required />
              </label>
              <label>
                CVV
                <input type="password" placeholder="123" required />
              </label>
            </div>
          </section>

          <button className="brutal-button brutal-button--primary checkout-submit" type="submit" disabled={!hasItems}>
            PLACE ORDER
          </button>

          {orderPlaced ? (
            <div className="checkout-success">
              <strong>ORDER CONFIRMED.</strong>
              <p>Your pieces are reserved and the order details are ready for fulfilment.</p>
            </div>
          ) : null}
        </form>

        <aside className="checkout-sidebar">
          <section className="checkout-card">
            <h2>Order Summary</h2>
            <div className="checkout-items">
              {hasItems ? (
                items.map((item) => (
                  <div className="checkout-item" key={`${item.id}-${item.size}`}>
                    <div>
                      <strong>{item.name}</strong>
                      <span>
                        {item.size} x {item.quantity}
                      </span>
                    </div>
                    <strong>${item.price * item.quantity}</strong>
                  </div>
                ))
              ) : (
                <div className="checkout-empty">
                  <strong>Your bag is empty.</strong>
                  <p>Add a few pieces before placing your order.</p>
                </div>
              )}
            </div>
          </section>

          <section className="checkout-card checkout-card--totals">
            <div className="checkout-total-line">
              <span>Subtotal</span>
              <strong>${subtotal}</strong>
            </div>
            <div className="checkout-total-line">
              <span>Shipping</span>
              <strong>{shipping === 0 ? "FREE" : `$${shipping}`}</strong>
            </div>
            <div className="checkout-total-line checkout-total-line--final">
              <span>Total</span>
              <strong>${total}</strong>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}

export default CheckoutView;
