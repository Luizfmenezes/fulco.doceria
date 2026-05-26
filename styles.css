/* ============================================
   FULCO DOCERIA — Menu / Cardápio view
   ============================================ */

function MenuView({ products, addToCart, removeFromCart, cartQty, cartHas }) {
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [favs, setFavs] = useState(() => new Set());

  const toggleFav = (id) => {
    setFavs((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCat !== "all" && p.category !== activeCat) return false;
      if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, activeCat, query]);

  const counts = useMemo(() => {
    const c = { all: products.length };
    for (const p of products) c[p.category] = (c[p.category] || 0) + 1;
    return c;
  }, [products]);

  return (
    <div>
      <section className="menu-hero">
        <div className="container">
          <div className="fade-up">
            <div className="eyebrow">Nosso cardápio</div>
            <h1 className="h-section" style={{ marginTop: 14 }}>
              Escolha seu <em>doce favorito</em>.
            </h1>
            <p className="lead" style={{ marginTop: 12 }}>
              {products.length} criações artesanais. Produção sob encomenda com 72h de antecedência.
            </p>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 8 }}>
        <div className="search-row fade-up" style={{ animationDelay: "60ms" }}>
          <Icon name="search" size={18} style={{ color: "var(--chocolate-500)" }} />
          <input
            type="search"
            placeholder="Buscar por nome ou ingrediente…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            inputMode="search"
            enterKeyHint="search"
          />
          {query && (
            <button
              className="icon-btn"
              style={{ background: "transparent", color: "var(--chocolate-500)" }}
              onClick={() => setQuery("")}
              aria-label="Limpar busca"
            >
              <Icon name="x" size={18} />
            </button>
          )}
        </div>
      </section>

      <div className="container" style={{ position: "relative" }}>
        <div className="cat-scroller" role="tablist">
          {CATEGORIES.map((c) => {
            const count = counts[c.id] || 0;
            if (c.id !== "all" && count === 0) return null;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={activeCat === c.id}
                className={`cat-chip ${activeCat === c.id ? "is-active" : ""}`}
                onClick={() => setActiveCat(c.id)}
              >
                {c.name}
                <span className="count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section className="container" style={{ paddingTop: 8, paddingBottom: 64 }}>
        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon"><Icon name="search" size={28} /></div>
            <h3>Nada por aqui</h3>
            <p>Tente outra categoria ou termo de busca.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((p, i) => {
              const inCart = cartHas(p.id);
              const q = cartQty(p.id);
              const cat = CATEGORIES.find((c) => c.id === p.category)?.name || p.category;
              return (
                <article
                  key={p.id}
                  className="pcard reveal-scale"
                  style={{ transitionDelay: `${(i % 8) * 50}ms` }}
                >
                  <div className="pcard-img">
                    <SmartImg src={p.image} alt={p.name} />
                    <span className="pcard-cat">{cat}</span>
                    <button
                      className={`pcard-fav ${favs.has(p.id) ? "is-fav" : ""}`}
                      onClick={() => toggleFav(p.id)}
                      aria-label="Favoritar"
                    >
                      <Icon
                        name="heart"
                        size={16}
                        style={{
                          fill: favs.has(p.id) ? "currentColor" : "none",
                        }}
                      />
                    </button>
                  </div>
                  <div className="pcard-body">
                    <h3 className="pcard-title">{p.name}</h3>
                    <p className="pcard-desc">{p.description}</p>
                    <div className="pcard-foot">
                      <div className="price">
                        <span className="price-unit">{p.unit}</span>
                        <Price value={p.price} />
                      </div>
                      {inCart ? (
                        <Quantity
                          value={q}
                          onChange={(n) => {
                            if (n < 1) removeFromCart(p.id);
                            else addToCart(p, n - q, true);
                          }}
                          min={0}
                        />
                      ) : (
                        <button
                          className="add-btn"
                          onClick={(e) => addToCart(p, 1, false, e)}
                          aria-label={`Adicionar ${p.name} ao carrinho`}
                        >
                          <Icon name="plus" size={16} stroke={2.4} />
                          Adicionar
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

window.MenuView = MenuView;
