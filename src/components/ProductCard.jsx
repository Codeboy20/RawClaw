import CutoutImage from "./CutoutImage";

function ProductCard({
  product,
  index,
  wishlisted,
  onOpen,
  onQuickAdd,
  onToggleWishlist,
}) {
  const defaultSize = product.sizes.includes("M") ? "M" : product.sizes[0];

  return (
    <article className={`product-card product-card--${index % 3}`}>
      <button
        className="wishlist-button"
        type="button"
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => onToggleWishlist(product.id)}
      >
        {wishlisted ? "SAVED" : "SAVE"}
      </button>

      <div className="product-card__badge">{product.tag}</div>

      <button className="product-card__image-wrap" type="button" onClick={() => onOpen(product)}>
        <CutoutImage
          src={product.image}
          alt={product.name}
          className="product-card__image"
          mode={product.imageMode}
        />
      </button>

      <div className="product-card__body">
        <button className="product-card__title" type="button" onClick={() => onOpen(product)}>
          {product.name}
        </button>

        <div className="product-card__meta">
          <span>{product.category}</span>
          <span>{product.palette}</span>
        </div>

        <div className="product-card__footer">
          <div className="price-chip">${product.price}</div>
          <button
            className="brutal-button brutal-button--primary"
            type="button"
            onClick={() => onQuickAdd(product, defaultSize)}
          >
            GRAB IT NOW
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
