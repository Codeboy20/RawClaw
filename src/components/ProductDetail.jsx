import CutoutImage from "./CutoutImage";

function ProductDetail({ product, selectedSize, onSelectSize, onAddToCart, onClose }) {
  if (!product) {
    return null;
  }

  return (
    <div className="detail-overlay">
      <button className="detail-overlay__backdrop" type="button" onClick={onClose} aria-label="Close product view" />

      <section className="product-detail">
        <button className="product-detail__close" type="button" onClick={onClose}>
          CLOSE
        </button>

        <div className="product-detail__gallery">
          <div className="rotated-badge">STAR {product.review}</div>
          <div className="stock-sticker">ONLY {product.stock} LEFT</div>
          <CutoutImage
            src={product.image}
            alt={product.name}
            className="product-detail__image"
            mode={product.imageMode}
          />
        </div>

        <div className="product-detail__content">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>

          <div className="detail-price-block">
            <span>DROP PRICE</span>
            <strong>${product.price}</strong>
          </div>

          <p className="detail-description">{product.description}</p>

          <div className="detail-facts">
            <div>
              <span>FIT</span>
              <strong>{product.fit}</strong>
            </div>
            <div>
              <span>FABRIC</span>
              <strong>{product.fabric}</strong>
            </div>
            <div>
              <span>COLOR</span>
              <strong>{product.palette}</strong>
            </div>
          </div>

          <div className="size-selector">
            <p className="size-selector__label">SELECT SIZE</p>
            <div className="size-selector__buttons">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`size-button ${selectedSize === size ? "is-active" : ""}`}
                  type="button"
                  onClick={() => onSelectSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <ul className="detail-points">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <div className="product-detail__actions">
            <button
              className="brutal-button brutal-button--primary"
              type="button"
              onClick={() => onAddToCart(product, selectedSize)}
            >
              ADD TO CART
            </button>
            <button className="brutal-button brutal-button--ghost" type="button" onClick={onClose}>
              KEEP BROWSING
            </button>
          </div>

          <div className="product-detail__sticky-mobile">
            <span>{selectedSize ? `SIZE ${selectedSize}` : "PICK A SIZE"}</span>
            <button
              className="brutal-button brutal-button--primary"
              type="button"
              onClick={() => onAddToCart(product, selectedSize)}
            >
              ADD ${product.price}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;
