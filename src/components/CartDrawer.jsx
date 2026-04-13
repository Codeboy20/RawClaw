import CutoutImage from "./CutoutImage";

function CartDrawer({ open, items, onClose, onUpdateQty, onRemove, onCheckout, subtotal }) {
  return (
    <>
      <aside className={`cart-drawer ${open ? "is-open" : ""}`}>
        <div className="cart-drawer__header">
          <div>
            <p className="eyebrow">BAG STATUS</p>
            <h2>Your Cart</h2>
          </div>
          <button className="filters-close" type="button" onClick={onClose}>
            CLOSE
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>NO PIECES INSIDE YET.</p>
            <span>Add a product to start your order.</span>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {items.map((item) => (
                <article className="cart-item" key={`${item.id}-${item.size}`}>
                  <CutoutImage src={item.image} alt={item.name} className="cart-item__image" />

                  <div className="cart-item__body">
                    <div className="cart-item__heading">
                      <h3>{item.name}</h3>
                      <button className="link-button" type="button" onClick={() => onRemove(item.id, item.size)}>
                        REMOVE
                      </button>
                    </div>

                    <p>
                      {item.size} / ${item.price}
                    </p>

                    <div className="cart-item__controls">
                      <button type="button" onClick={() => onUpdateQty(item.id, item.size, item.quantity - 1)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => onUpdateQty(item.id, item.size, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>SUBTOTAL</span>
                <strong>${subtotal}</strong>
              </div>
              <div>
                <span>SHIPPING</span>
                <strong>FREE OVER $150</strong>
              </div>
              <button className="brutal-button brutal-button--primary cart-summary__button" type="button" onClick={onCheckout}>
                GO TO CHECKOUT
              </button>
            </div>
          </>
        )}
      </aside>

      {open ? <button className="filters-backdrop" type="button" onClick={onClose} aria-label="Close cart" /> : null}
    </>
  );
}

export default CartDrawer;
