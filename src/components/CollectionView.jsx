import ProductCard from "./ProductCard";
import CutoutImage from "./CutoutImage";

function CollectionView({
  collection,
  products,
  categoryFilter,
  categories,
  wishlistedIds,
  onSelectCategory,
  onBack,
  onOpenProduct,
  onQuickAdd,
  onToggleWishlist,
}) {
  const leadProduct = products[0];

  return (
    <section className="collection-view">
      <div className="collection-view__intro">
        <button className="brutal-button brutal-button--ghost" type="button" onClick={onBack}>
          Back to shop
        </button>
        <div>
          <p className="eyebrow">{collection.label}</p>
          <h1>{collection.title}</h1>
          <p>{collection.description}</p>
        </div>
      </div>

      <div className="collection-hero">
        <article className="collection-hero__story">
          <p className="eyebrow">Collection focus</p>
          <h2>{collection.spotlight}</h2>
          <div className="collection-points">
            {collection.notes.map((note) => (
              <div className="collection-point" key={note}>
                {note}
              </div>
            ))}
          </div>
        </article>

        {leadProduct ? (
          <article className="collection-hero__feature">
            <div className="collection-hero__media">
              <CutoutImage
                src={leadProduct.image}
                alt={leadProduct.name}
                className="collection-hero__image"
                mode={leadProduct.imageMode}
              />
            </div>
            <div className="collection-hero__meta">
              <span>{leadProduct.tag}</span>
              <strong>{leadProduct.name}</strong>
              <p>
                {leadProduct.category} / ${leadProduct.price}
              </p>
            </div>
          </article>
        ) : null}
      </div>

      <div className="collection-toolbar">
        <div className="collection-filter-row">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-pill ${categoryFilter === category ? "is-active" : ""}`}
              type="button"
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="collection-toolbar__note">
          <strong>{products.length}</strong>
          <span>pieces in this collection</span>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            wishlisted={wishlistedIds.includes(product.id)}
            onOpen={onOpenProduct}
            onQuickAdd={onQuickAdd}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </div>
    </section>
  );
}

export default CollectionView;
