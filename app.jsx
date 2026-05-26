/* ============================================
   FULCO DOCERIA — App root
   ============================================ */

const STORAGE_KEYS = {
  shop: "naju_shop_v1",
  images: "naju_images_v1",
  products: "naju_products_v1",
};

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
};

function App() {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.products);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) return arr;
      }
    } catch {}
    return INITIAL_PRODUCTS;
  });
  const [shop, setShop] = useState(() => loadJSON(STORAGE_KEYS.shop, SHOP));
  const [images, setImages] = useState(() => loadJSON(STORAGE_KEYS.images, HERO_IMAGES));

  const [cartItems, setCartItems] = useState([]);
  const [view, setView] = useState("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const brandTaps = useRef({ count: 0, timer: null });
  const brandHold = useRef({ timer: null });

  useReveal();

  // Persist to localStorage
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.shop, JSON.stringify(shop)); } catch {}
  }, [shop]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.images, JSON.stringify(images)); } catch {}
  }, [images]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); } catch {}
  }, [products]);

  // Hidden admin access:
  useEffect(() => {
    const checkHash = () => {
      const h = window.location.hash.toLowerCase();
      if (h === "#admin" || h === "#naju-admin") {
        setIsAdmin(true);
        setView("admin");
        setCartOpen(false);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);

    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        setIsAdmin(true);
        setView("admin");
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("hashchange", checkHash);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const onBrandTap = () => {
    if (isAdmin) return;
    brandTaps.current.count += 1;
    clearTimeout(brandTaps.current.timer);
    brandTaps.current.timer = setTimeout(() => {
      brandTaps.current.count = 0;
    }, 2000);
    const el = document.querySelector('.brand-mark');
    if (el) {
      el.classList.remove('is-tapping');
      void el.offsetWidth;
      el.classList.add('is-tapping');
    }
    if (brandTaps.current.count >= 5) {
      brandTaps.current.count = 0;
      setIsAdmin(true);
      setView("admin");
      setCartOpen(false);
      toast("Modo admin ativado");
    } else if (brandTaps.current.count === 1 && view !== "home") {
      goHome();
    }
  };

  const startBrandHold = () => {
    if (isAdmin) return;
    clearTimeout(brandHold.current.timer);
    brandHold.current.timer = setTimeout(() => {
      setIsAdmin(true);
      setView("admin");
      setCartOpen(false);
      toast("Modo admin ativado");
      if (navigator.vibrate) navigator.vibrate(40);
    }, 2000);
  };
  const cancelBrandHold = () => {
    clearTimeout(brandHold.current.timer);
  };

  // --- Cart helpers ---
  const cartHas = (id) => cartItems.some((it) => it.id === id);
  const cartQty = (id) => cartItems.find((it) => it.id === id)?.qty || 0;

  const addToCart = (product, delta = 1, absolute = false, evt = null) => {
    if (evt && evt.currentTarget) {
      const src = evt.currentTarget.closest('.pcard, .feat-card');
      const imgEl = src ? src.querySelector('.pcard-img img, .feat-img img') : null;
      if (imgEl) flyToCart(imgEl, imgEl.src);
    }
    setCartItems((items) => {
      const existing = items.find((it) => it.id === product.id);
      if (existing) {
        const newQty = absolute ? existing.qty + delta : existing.qty + delta;
        if (newQty <= 0) return items.filter((it) => it.id !== product.id);
        return items.map((it) =>
          it.id === product.id ? { ...it, qty: newQty } : it
        );
      }
      const fresh = products.find((p) => p.id === product.id) || product;
      const initialQty = Math.max(1, delta);
      toast(`${fresh.name} adicionado`);
      return [
        ...items,
        {
          id: fresh.id,
          name: fresh.name,
          price: fresh.price,
          image: fresh.image,
          unit: fresh.unit,
          qty: initialQty,
        },
      ];
    });
  };

  const removeFromCart = (id) =>
    setCartItems((items) => items.filter((it) => it.id !== id));

  const setQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCartItems((items) =>
      items.map((it) => (it.id === id ? { ...it, qty } : it))
    );
  };

  const clearCart = () => setCartItems([]);

  // Sync cart item names/images when admin edits product
  useEffect(() => {
    setCartItems((items) => {
      let changed = false;
      const next = items.map((it) => {
        const p = products.find((x) => x.id === it.id);
        if (!p) { changed = true; return null; }
        if (p.name !== it.name || p.price !== it.price || p.image !== it.image || p.unit !== it.unit) {
          changed = true;
          return { ...it, name: p.name, price: p.price, image: p.image, unit: p.unit };
        }
        return it;
      }).filter(Boolean);
      return changed ? next : items;
    });
  }, [products]);

  // --- CRUD ---
  const addProduct = (data) => {
    const id = `p${Date.now()}`;
    setProducts((arr) => [{ ...data, id }, ...arr]);
  };
  const updateProduct = (id, data) =>
    setProducts((arr) => arr.map((p) => (p.id === id ? { ...p, ...data, id } : p)));
  const deleteProduct = (id) =>
    setProducts((arr) => arr.filter((p) => p.id !== id));

  const resetSite = () => {
    setShop(SHOP);
    setImages(HERO_IMAGES);
    toast("Configurações restauradas");
  };

  const totalQty = cartItems.reduce((a, it) => a + it.qty, 0);

  const exitAdmin = () => {
    setIsAdmin(false);
    setView("home");
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  const goMenu = () => {
    setView("menu");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goHome = () => {
    setView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  const igHref = shop.instagramUrl
    || (shop.instagram ? `https://instagram.com/${shop.instagram.replace(/^@/, "")}` : "#");

  return (
    <SiteContext.Provider value={{ shop, images }}>
    <div className="app">
      {/* TOPBAR */}
      <header className="topbar">
        <div className="container topbar-inner">
          <div
            className="brand"
            onClick={isAdmin ? exitAdmin : onBrandTap}
            onMouseDown={startBrandHold}
            onMouseUp={cancelBrandHold}
            onMouseLeave={cancelBrandHold}
            onTouchStart={startBrandHold}
            onTouchEnd={cancelBrandHold}
            onTouchCancel={cancelBrandHold}
            role="button"
            tabIndex={0}
            aria-label={shop.brand}
          >
            <div className="brand-mark">
              <img src={shop.logo} alt={`${shop.brand} logo`} />
            </div>
            <div className="brand-text">
              <div className="brand-name">{shop.brand}</div>
              <div className="brand-sub">{isAdmin ? "Painel · Sair" : shop.brandSub}</div>
            </div>
          </div>

          {!isAdmin && (
            <nav className="desktop-nav">
              <button
                className={view === "home" ? "is-active" : ""}
                onClick={goHome}
              >
                Início
              </button>
              <button
                className={view === "menu" ? "is-active" : ""}
                onClick={goMenu}
              >
                Cardápio
              </button>
              <a
                href={`https://wa.me/${shop.phone}`}
                target="_blank"
                rel="noreferrer"
                style={{ padding: "10px 18px", borderRadius: 999, fontSize: 14, fontWeight: 600, color: "var(--chocolate-700)", textDecoration: "none" }}
              >
                Contato
              </a>
            </nav>
          )}

          <div className="top-actions">
            {!isAdmin && (
              <button
                className={`icon-btn ${cartOpen ? "is-active" : ""}`}
                onClick={() => setCartOpen(true)}
                aria-label={`Abrir carrinho (${totalQty})`}
                data-cart-target
              >
                <Icon name="shopping-bag" size={20} />
                {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main style={{ flex: 1 }}>
        {view === "home" && !isAdmin && (
          <HomeView
            products={products}
            addToCart={addToCart}
            goMenu={goMenu}
            cartHas={cartHas}
          />
        )}
        {view === "menu" && !isAdmin && (
          <MenuView
            products={products}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            cartHas={cartHas}
            cartQty={cartQty}
          />
        )}
        {view === "admin" && isAdmin && (
          <AdminView
            products={products}
            onAdd={addProduct}
            onUpdate={updateProduct}
            onDelete={deleteProduct}
            exitAdmin={exitAdmin}
            shop={shop}
            images={images}
            onShopChange={setShop}
            onImagesChange={setImages}
            onResetSite={resetSite}
          />
        )}
      </main>

      {/* FOOTER */}
      {!isAdmin && (
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <h4>{shop.brand}</h4>
                <p>
                  Confeitaria artesanal especializada em doces gourmet por
                  encomenda. Produção em pequenos lotes com ingredientes
                  selecionados e muito carinho.
                </p>
                <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                  <a
                    href={`https://wa.me/${shop.phone}`}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn"
                    style={{ background: "rgba(232, 213, 164, 0.15)", color: "var(--gold-soft)" }}
                    aria-label="WhatsApp"
                  >
                    <Icon name="whatsapp" size={18} />
                  </a>
                  <a
                    href={igHref}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn"
                    style={{ background: "rgba(232, 213, 164, 0.15)", color: "var(--gold-soft)" }}
                    aria-label="Instagram"
                  >
                    <Icon name="instagram" size={18} />
                  </a>
                </div>
              </div>
              <div>
                <h4>Contato</h4>
                <ul>
                  <li><Icon name="phone" size={16} />{shop.phoneDisplay}</li>
                  <li><Icon name="map-pin" size={16} />{shop.address}</li>
                  <li><Icon name="instagram" size={16} />{shop.instagram}</li>
                </ul>
              </div>
              <div>
                <h4>Funcionamento</h4>
                <ul>
                  <li><Icon name="clock" size={16} />{shop.openHours}</li>
                  <li><Icon name="shield-check" size={16} />Encomendas com 72h de antecedência</li>
                  <li><Icon name="truck" size={16} />Entrega em São Paulo e região</li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 {shop.brand} · Feito com cacau e carinho</span>
              <span>Confeitaria artesanal · São Paulo</span>
            </div>
          </div>
        </footer>
      )}

      {/* BOTTOM NAV (mobile) — no admin button */}
      {!isAdmin && (
        <nav className="bottom-nav" aria-label="Navegação principal">
          <button
            className={view === "home" ? "is-active" : ""}
            onClick={goHome}
            aria-label="Início"
          >
            <Icon name="home" size={22} />
            <span className="label">Início</span>
          </button>
          <button
            className={view === "menu" ? "is-active" : ""}
            onClick={goMenu}
            aria-label="Cardápio"
          >
            <Icon name="cookie" size={22} />
            <span className="label">Cardápio</span>
          </button>
          <a
            className="wa-link"
            href={`https://wa.me/${shop.phone}?text=${encodeURIComponent("Olá! Vim pelo site e gostaria de fazer um pedido.")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <Icon name="whatsapp" size={22} />
            <span className="label">WhatsApp</span>
          </a>
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Carrinho"
            style={{ position: "relative" }}
            data-cart-target
          >
            <Icon name="shopping-bag" size={22} />
            <span className="label">Carrinho</span>
            {totalQty > 0 && <span className="nav-badge">{totalQty}</span>}
          </button>
        </nav>
      )}

      {/* Admin bottom bar */}
      {isAdmin && (
        <nav className="bottom-nav" aria-label="Sair">
          <button
            className="is-active"
            onClick={exitAdmin}
          >
            <Icon name="log-out" size={22} />
            <span className="label">Voltar ao site</span>
          </button>
        </nav>
      )}

      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={{ items: cartItems }}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        setQty={setQty}
        clearCart={clearCart}
      />

      <ToastHost />
    </div>
    </SiteContext.Provider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
