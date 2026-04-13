import { useEffect, useMemo, useState } from "react";
import CartDrawer from "./components/CartDrawer";
import CheckoutView from "./components/CheckoutView";
import CollectionView from "./components/CollectionView";
import CutoutImage from "./components/CutoutImage";
import FilterPanel from "./components/FilterPanel";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import { collections, products, storeHighlights, testimonials } from "./data/products";

const allLabel = "All";
const heroProductIds = [
  "precision-gray-jacket",
  "midnight-leather-jacket",
  "noir-essential-tee",
  "obsidian-rail-shirt",
];

function toggleSelection(currentList, value) {
  if (value === allLabel) {
    return [allLabel];
  }

  const withoutAll = currentList.filter((item) => item !== allLabel);
  const nextList = withoutAll.includes(value)
    ? withoutAll.filter((item) => item !== value)
    : [...withoutAll, value];

  return nextList.length > 0 ? nextList : [allLabel];
}

function App() {
  const [filters, setFilters] = useState({
    categories: [allLabel],
    sizes: [allLabel],
    vibes: [allLabel],
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [featuredProduct, setFeaturedProduct] = useState(products[0]);
  const [detailProduct, setDetailProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(products[0].sizes.includes("M") ? "M" : products[0].sizes[0]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [currentView, setCurrentView] = useState("shop");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeCollection, setActiveCollection] = useState(null);
  const [collectionCategory, setCollectionCategory] = useState(allLabel);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroProducts = useMemo(
    () =>
      heroProductIds
        .map((id) => products.find((product) => product.id === id))
        .filter(Boolean),
    [],
  );

  const heroProduct = heroProducts[heroIndex] ?? products[0];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        filters.categories.includes(allLabel) || filters.categories.includes(product.category);
      const sizeMatch =
        filters.sizes.includes(allLabel) || product.sizes.some((size) => filters.sizes.includes(size));
      const vibeMatch = filters.vibes.includes(allLabel) || filters.vibes.includes(product.vibe);

      return categoryMatch && sizeMatch && vibeMatch;
    });
  }, [filters]);

  const collectionBaseProducts = useMemo(() => {
    if (!activeCollection) {
      return [];
    }

    return products.filter((product) => activeCollection.productIds.includes(product.id));
  }, [activeCollection]);

  const collectionCategories = useMemo(() => {
    if (!activeCollection) {
      return [allLabel];
    }

    return [allLabel, ...new Set(collectionBaseProducts.map((product) => product.category))];
  }, [activeCollection, collectionBaseProducts]);

  const collectionProducts = useMemo(() => {
    if (!activeCollection) {
      return [];
    }

    return collectionBaseProducts.filter(
      (product) => collectionCategory === allLabel || product.category === collectionCategory,
    );
  }, [activeCollection, collectionBaseProducts, collectionCategory]);

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((count, item) => count + item.quantity, 0),
    [cartItems],
  );

  useEffect(() => {
    if (currentView === "shop" && !filteredProducts.some((product) => product.id === featuredProduct.id)) {
      const fallbackProduct = filteredProducts[0] ?? products[0];
      setFeaturedProduct(fallbackProduct);
      setSelectedSize(fallbackProduct.sizes.includes("M") ? "M" : fallbackProduct.sizes[0]);
    }
  }, [currentView, featuredProduct, filteredProducts]);

  useEffect(() => {
    if (currentView !== "shop" || heroProducts.length < 2) {
      return undefined;
    }

    const slider = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroProducts.length);
    }, 1800);

    return () => {
      window.clearInterval(slider);
    };
  }, [currentView, heroProducts.length]);

  function handleOpenProduct(product) {
    setFeaturedProduct(product);
    setDetailProduct(product);
    setSelectedSize(product.sizes.includes("M") ? "M" : product.sizes[0]);
  }

  function handleOpenCollection(collection) {
    const leadProduct = products.find((product) => collection.productIds.includes(product.id)) ?? products[0];

    setActiveCollection(collection);
    setCollectionCategory(allLabel);
    setCurrentView("collection");
    setFeaturedProduct(leadProduct);
    setSelectedSize(leadProduct.sizes.includes("M") ? "M" : leadProduct.sizes[0]);
    setDetailProduct(null);
    setMobileFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAddToCart(product, size) {
    const safeSize = size || (product.sizes.includes("M") ? "M" : product.sizes[0]);

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id && item.size === safeSize);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id && item.size === safeSize
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          size: safeSize,
          image: product.image,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  }

  function handleUpdateQty(id, size, nextQuantity) {
    if (nextQuantity <= 0) {
      handleRemoveItem(id, size);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id && item.size === size ? { ...item, quantity: nextQuantity } : item,
      ),
    );
  }

  function handleRemoveItem(id, size) {
    setCartItems((currentItems) => currentItems.filter((item) => !(item.id === id && item.size === size)));
  }

  function handlePlaceOrder(event) {
    event.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    setOrderPlaced(true);
  }

  function handleGoToCheckout() {
    setCurrentView("checkout");
    setCartOpen(false);
    setOrderPlaced(false);
    setDetailProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleBackToShop() {
    setCurrentView("shop");
    setActiveCollection(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleNavigateToSection(sectionId) {
    setCurrentView("shop");
    setActiveCollection(null);
    setTimeout(() => {
      const target = document.getElementById(sectionId);

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  }

  return (
    <div className="app-shell">
      <div className="bg-shape bg-shape--red" />
      <div className="bg-shape bg-shape--yellow" />
      <div className="bg-shape bg-shape--violet" />

      <header className="site-header">
        <button className="brand-mark" type="button" onClick={() => handleNavigateToSection("top")}>
          RAWCLAW
        </button>

        <nav className="site-nav">
          <button type="button" onClick={() => handleNavigateToSection("shop")}>
            SHOP
          </button>
          <button type="button" onClick={() => handleNavigateToSection("collections")}>
            COLLECTIONS
          </button>
          <button type="button" onClick={() => handleNavigateToSection("voices")}>
            VOICES
          </button>
        </nav>

        <div className="header-actions">
          <button className="header-chip" type="button" onClick={() => handleNavigateToSection("shop")}>
            NEW ARRIVALS
          </button>
          <button className="header-chip header-chip--cart" type="button" onClick={() => setCartOpen(true)}>
            CART / {cartCount}
          </button>
        </div>
      </header>

      {currentView === "checkout" ? (
        <CheckoutView
          items={cartItems}
          subtotal={subtotal}
          onBack={handleBackToShop}
          onPlaceOrder={handlePlaceOrder}
          orderPlaced={orderPlaced}
        />
      ) : currentView === "collection" && activeCollection ? (
        <CollectionView
          collection={activeCollection}
          products={collectionProducts}
          categoryFilter={collectionCategory}
          categories={collectionCategories}
          wishlistedIds={wishlist}
          onSelectCategory={setCollectionCategory}
          onBack={handleBackToShop}
          onOpenProduct={handleOpenProduct}
          onQuickAdd={handleAddToCart}
          onToggleWishlist={(id) =>
            setWishlist((current) =>
              current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
            )
          }
        />
      ) : (
        <main id="top">
          <section className="hero">
            <div className="hero__content">
              <p className="eyebrow">Neo-brutalist streetwear</p>
              <h1>LOUD LOOK. CLEAN FLOW.</h1>
              <p className="hero__lede">
                Bold blocks, hard shadows, and statement product pages built for quick browsing, confident
                buying, and strong daily rotation pieces.
              </p>

              <div className="hero__actions">
                <button
                  className="brutal-button brutal-button--primary"
                  type="button"
                  onClick={() => handleNavigateToSection("shop")}
                >
                  SHOP NOW
                </button>
                <button
                  className="brutal-button brutal-button--ghost"
                  type="button"
                  onClick={() => handleOpenCollection(collections[0])}
                >
                  VIEW COLLECTIONS
                </button>
              </div>

              <div className="hero-stickers">
                <span>NEW DROP</span>
                <span>AUTO ROTATING LOOKS</span>
                <span>FREE SHIPPING OVER $150</span>
                <span>EASY RETURNS</span>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero-card hero-card--main">
                <article className="hero-carousel__panel" key={heroProduct.id} aria-live="polite">
                  <CutoutImage
                    src={heroProduct.heroImage ?? heroProduct.image}
                    alt={heroProduct.name}
                    className="hero-card__image"
                    mode={heroProduct.heroImageMode ?? heroProduct.imageMode}
                  />
                  <div className="hero-carousel__content">
                    <div className="hero-carousel__heading">
                      <p>{heroProduct.tag}</p>
                      <h2>{heroProduct.name}</h2>
                    </div>
                    <ul className="hero-carousel__details">
                      {heroProduct.details.slice(0, 2).map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </article>

                <div className="hero-carousel__nav" aria-label="Featured item selector">
                  {heroProducts.map((product, index) => (
                    <button
                      key={product.id}
                      className={`hero-carousel__dot ${index === heroIndex ? "is-active" : ""}`}
                      type="button"
                      aria-label={`Show ${product.name}`}
                      onClick={() => setHeroIndex(index)}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hero__aside">
                <div className="hero-card hero-card--floating">
                  <span>HOT PRICE</span>
                  <strong>${heroProduct.price}</strong>
                </div>

                <div className="hero-card hero-card--note">
                  <span>WHY IT WORKS</span>
                  <strong>{heroProduct.fit}</strong>
                  <p className="hero-card__caption">{heroProduct.description}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="marquee" aria-label="promotional messages">
            <div className="marquee__track">
              <span>NEW ARRIVALS</span>
              <span>REAL PRODUCT PHOTOS</span>
              <span>FREE SHIPPING OVER $150</span>
              <span>EASY RETURNS</span>
              <span>SECURE CHECKOUT</span>
              <span>NEW ARRIVALS</span>
              <span>REAL PRODUCT PHOTOS</span>
              <span>FREE SHIPPING OVER $150</span>
            </div>
          </section>

          <section className="shop-section" id="shop">
            <div className="section-heading">
              <div>
                <p className="eyebrow">CORE DROP</p>
                <h2>Best Sellers / Fresh Picks</h2>
              </div>
              <p>Filter by category, size, or mood and move straight from the product grid into the bag.</p>
            </div>

            <div className="catalog-layout">
              <FilterPanel
                filters={filters}
                mobileOpen={mobileFiltersOpen}
                onToggleMobile={() => setMobileFiltersOpen((current) => !current)}
                onToggleCategory={(value) =>
                  setFilters((current) => ({
                    ...current,
                    categories: toggleSelection(current.categories, value),
                  }))
                }
                onToggleSize={(value) =>
                  setFilters((current) => ({
                    ...current,
                    sizes: toggleSelection(current.sizes, value),
                  }))
                }
                onToggleVibe={(value) =>
                  setFilters((current) => ({
                    ...current,
                    vibes: toggleSelection(current.vibes, value),
                  }))
                }
                productCount={filteredProducts.length}
              />

              <div className="catalog-content">
                <div className="catalog-banner">
                  <strong>{filteredProducts.length} PIECES READY TO SHOP</strong>
                  <span>Fast filtering, clean product cards, and quick add actions built for conversion.</span>
                </div>

                <div className="product-grid">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      wishlisted={wishlist.includes(product.id)}
                      onOpen={handleOpenProduct}
                      onQuickAdd={handleAddToCart}
                      onToggleWishlist={(id) =>
                        setWishlist((current) =>
                          current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
                        )
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="benefits-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Store Promise</p>
                <h2>Built To Sell Better</h2>
              </div>
              <p>Everything shoppers expect from a modern clothing store, without losing the brand personality.</p>
            </div>

            <div className="benefits-grid">
              {storeHighlights.map((item, index) => (
                <article className={`benefit-card benefit-card--${index}`} key={item.title}>
                  <span>{item.title}</span>
                  <strong>{item.value}</strong>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="collections-section" id="collections">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Shop By Collection</p>
                <h2>Featured Collections</h2>
              </div>
              <p>Open a collection page to shop a full mood with the right pieces already grouped together.</p>
            </div>

            <div className="collections-grid">
              {collections.map((collection, index) => (
                <button
                  className={`collection-card collection-card--${index} collection-card--link`}
                  key={collection.slug}
                  type="button"
                  onClick={() => handleOpenCollection(collection)}
                >
                  <p>{collection.label}</p>
                  <h3>{collection.title}</h3>
                  <span>{collection.blurb}</span>
                  <strong className="collection-card__cta">SHOP COLLECTION</strong>
                </button>
              ))}
            </div>
          </section>

          <section className="voices-section" id="voices">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Social Proof</p>
                <h2>What The Crowd Says</h2>
              </div>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <article className={`testimonial-card testimonial-card--${index}`} key={testimonial.author}>
                  <p>"{testimonial.quote}"</p>
                  <span>{testimonial.author}</span>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <p>Software developed by Jaydeep Singh Rathore</p>
        <div className="site-footer__actions">
          <span>Free shipping over $150</span>
          <button className="header-chip header-chip--cart" type="button" onClick={handleGoToCheckout}>
            CHECKOUT
          </button>
        </div>
      </footer>

      <ProductDetail
        product={detailProduct}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
        onAddToCart={handleAddToCart}
        onClose={() => setDetailProduct(null)}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onCheckout={handleGoToCheckout}
        subtotal={subtotal}
      />
    </div>
  );
}

export default App;
