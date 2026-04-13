const categories = ["All", "Outerwear", "Tops", "Bottoms", "Knitwear"];
const sizes = ["XS", "S", "M", "L", "XL"];
const vibes = ["All", "Drop", "Utility", "Graphic", "Editorial"];

function FilterGroup({ title, options, selected, onToggle, type = "pill" }) {
  return (
    <div className="filter-group">
      <p className="filter-group__title">{title}</p>
      <div className={`filter-group__options filter-group__options--${type}`}>
        {options.map((option) => {
          const active = selected.includes(option);

          if (type === "checkbox") {
            return (
              <button
                key={option}
                className={`filter-checkbox ${active ? "is-active" : ""}`}
                type="button"
                onClick={() => onToggle(option)}
              >
                <span className="filter-checkbox__square" aria-hidden="true" />
                <span>{option}</span>
              </button>
            );
          }

          return (
            <button
              key={option}
              className={`filter-pill ${active ? "is-active" : ""}`}
              type="button"
              onClick={() => onToggle(option)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FilterPanel({
  filters,
  mobileOpen,
  onToggleMobile,
  onToggleCategory,
  onToggleSize,
  onToggleVibe,
  productCount,
}) {
  return (
    <>
      <button className="filters-toggle brutal-button brutal-button--violet" type="button" onClick={onToggleMobile}>
        FILTERS / {productCount}
      </button>

      <aside className={`filters-panel ${mobileOpen ? "is-open" : ""}`}>
        <div className="filters-panel__header">
          <div>
            <p className="eyebrow">STYLE CONTROL</p>
            <h2>BUILD YOUR RACK</h2>
          </div>
          <button className="filters-close" type="button" onClick={onToggleMobile}>
            CLOSE
          </button>
        </div>

        <FilterGroup
          title="Category"
          options={categories}
          selected={filters.categories}
          onToggle={onToggleCategory}
          type="checkbox"
        />

        <FilterGroup title="Size" options={sizes} selected={filters.sizes} onToggle={onToggleSize} />

        <FilterGroup title="Mood" options={vibes} selected={filters.vibes} onToggle={onToggleVibe} />

        <div className="filters-panel__note">
          <p>STACK THE ENERGY AROUND THE PRODUCT, NOT ON TOP OF IT.</p>
        </div>
      </aside>

      {mobileOpen ? <button className="filters-backdrop" type="button" onClick={onToggleMobile} /> : null}
    </>
  );
}

export default FilterPanel;
