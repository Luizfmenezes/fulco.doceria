/* ============================================
   FULCO DOCERIA — Admin panel (CRUD)
   ============================================ */

const EMPTY_PRODUCT = {
  id: "",
  name: "",
  category: "brigadeiros",
  price: "",
  unit: "unidade",
  description: "",
  image: "",
  badge: "",
  featured: false,
};

function ProductForm({ open, initial, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const isEdit = !!initial?.id;

  useEffect(() => {
    if (open) {
      setForm(initial ? { ...EMPTY_PRODUCT, ...initial, price: String(initial.price ?? "") } : EMPTY_PRODUCT);
    }
  }, [open, initial]);

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const priceNum = parseFloat(String(form.price).replace(",", "."));
  const valid =
    form.name.trim().length >= 2 &&
    !isNaN(priceNum) && priceNum > 0 &&
    form.category &&
    form.description.trim().length >= 4;

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      price: Math.round(priceNum * 100) / 100,
      image: form.image.trim(),
      badge: form.badge.trim(),
      unit: form.unit.trim() || "unidade",
    });
  };

  return (
    <div className={`modal-overlay ${open ? "is-open" : ""}`} onClick={onCancel}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        style={{ maxWidth: 620 }}
      >
        <div className="modal-head">
          <h3>{isEdit ? "Editar produto" : "Novo produto"}</h3>
          <button type="button" className="icon-btn" onClick={onCancel} aria-label="Fechar">
            <Icon name="x" size={20} />
          </button>
        </div>
        <div className="modal-body">
          {/* Live preview */}
          <div className="preview-card">
            <div className="preview-card-img">
              <SmartImg src={form.image} alt="Pré-visualização" />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: "var(--chocolate-900)", lineHeight: 1.1 }}>
                {form.name || "Nome do produto"}
              </div>
              <div className="meta">
                {CATEGORIES.find((c) => c.id === form.category)?.name || form.category} ·{" "}
                {priceNum > 0 ? BRL(priceNum) : "R$ 0,00"} · {form.unit || "unidade"}
              </div>
            </div>
          </div>

          <div className="field">
            <label className="label" htmlFor="f-name">Nome do produto <span className="required-dot">*</span></label>
            <input
              id="f-name"
              className="input"
              placeholder="Ex: Brigadeiro Belga"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="grid-2 field">
            <div>
              <label className="label" htmlFor="f-cat">Categoria <span className="required-dot">*</span></label>
              <select
                id="f-cat"
                className="input"
                value={form.category}
                onChange={(e) => set("category", e.target.value)}
              >
                {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="f-price">Preço (R$) <span className="required-dot">*</span></label>
              <input
                id="f-price"
                className="input"
                type="text"
                inputMode="decimal"
                placeholder="0,00"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2 field">
            <div>
              <label className="label" htmlFor="f-unit">Unidade</label>
              <input
                id="f-unit"
                className="input"
                placeholder="Ex: unidade, fatia, bolo médio"
                value={form.unit}
                onChange={(e) => set("unit", e.target.value)}
              />
            </div>
            <div>
              <label className="label" htmlFor="f-badge">Selo (opcional)</label>
              <input
                id="f-badge"
                className="input"
                placeholder="Ex: Novo, Mais vendido"
                value={form.badge}
                onChange={(e) => set("badge", e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label className="label" htmlFor="f-desc">Descrição <span className="required-dot">*</span></label>
            <textarea
              id="f-desc"
              className="input"
              placeholder="Ingredientes principais, característica marcante…"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="f-img">URL da imagem</label>
            <input
              id="f-img"
              className="input"
              type="url"
              placeholder="https://…"
              value={form.image}
              onChange={(e) => set("image", e.target.value)}
              inputMode="url"
            />
            <div className="field-hint">Use uma URL pública (Unsplash, seu CDN, etc).</div>
          </div>

          <div className="field">
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 14px",
                borderRadius: 12,
                background: "var(--cream)",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => set("featured", e.target.checked)}
                style={{ width: 18, height: 18, accentColor: "var(--gold-deep)" }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "var(--chocolate-900)" }}>
                  Destacar na home
                </div>
                <div style={{ fontSize: 12, color: "var(--chocolate-500)" }}>
                  Aparecerá na seção "Mais desejados"
                </div>
              </div>
            </label>
          </div>
        </div>
        <div className="modal-foot">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
          <button
            type="submit"
            className="btn"
            disabled={!valid}
            style={{
              background: valid ? "var(--chocolate-900)" : "var(--chocolate-300)",
              color: "var(--gold-soft)",
              cursor: valid ? "pointer" : "not-allowed",
            }}
          >
            <Icon name="check" size={18} stroke={2.4} />
            {isEdit ? "Salvar alterações" : "Adicionar produto"}
          </button>
        </div>
      </form>
    </div>
  );
}

function AdminView({ products, onAdd, onUpdate, onDelete, exitAdmin, shop, images, onShopChange, onImagesChange, onResetSite }) {
  const [tab, setTab] = useState("products"); // products | site
  const [editing, setEditing] = useState(null); // null | "new" | productId
  const [confirmId, setConfirmId] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredProducts = useMemo(() => {
    if (filter === "all") return products;
    return products.filter((p) => p.category === filter);
  }, [products, filter]);

  const editingProduct =
    editing === "new" ? null : products.find((p) => p.id === editing);

  const onSave = (data) => {
    if (editing === "new") {
      onAdd(data);
      toast("Produto adicionado");
    } else {
      onUpdate(editing, data);
      toast("Produto atualizado");
    }
    setEditing(null);
  };

  const confirmProduct = products.find((p) => p.id === confirmId);

  return (
    <div className="admin">
      <div className="container">
        <div className="admin-head fade-up">
          <div>
            <div className="eyebrow"><Icon name="settings" size={12} style={{marginRight:2,verticalAlign:"-1px"}}/> Painel administrativo</div>
            <h1 className="h-section" style={{ marginTop: 14 }}>
              {tab === "products" ? <span>Gerencie o <em>cardápio</em></span> : <span>Configurar <em>o site</em></span>}
            </h1>
            <p className="lead" style={{ marginTop: 8 }}>
              {tab === "products"
                ? `${products.length} produtos cadastrados. Alterações refletem instantaneamente no site.`
                : "Personalize marca, contatos, redes sociais e imagens da página inicial."}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="btn btn-ghost btn-sm" onClick={exitAdmin}>
              <Icon name="log-out" size={16} />
              Sair do admin
            </button>
            {tab === "products" && (
              <button className="btn btn-primary btn-sm" onClick={() => setEditing("new")}>
                <Icon name="plus" size={16} stroke={2.4} />
                Novo produto
              </button>
            )}
          </div>
        </div>

        {/* TABS */}
        <div
          style={{
            display: "inline-flex",
            background: "var(--cream)",
            padding: 4,
            borderRadius: 999,
            marginBottom: 28,
            gap: 4,
          }}
        >
          <button
            onClick={() => setTab("products")}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              color: tab === "products" ? "var(--gold-soft)" : "var(--chocolate-700)",
              background: tab === "products" ? "var(--chocolate-900)" : "transparent",
              transition: "all 200ms ease",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Icon name="cookie" size={15} />
            Produtos
            <span
              style={{
                background: tab === "products" ? "rgba(232,213,164,0.2)" : "var(--paper)",
                color: tab === "products" ? "var(--gold-soft)" : "var(--chocolate-500)",
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 999,
              }}
            >
              {products.length}
            </span>
          </button>
          <button
            onClick={() => setTab("site")}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              color: tab === "site" ? "var(--gold-soft)" : "var(--chocolate-700)",
              background: tab === "site" ? "var(--chocolate-900)" : "transparent",
              transition: "all 200ms ease",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Icon name="settings" size={15} />
            Site & contato
          </button>
        </div>

        {tab === "site" && (
          <SiteConfig
            shop={shop}
            images={images}
            onShopChange={onShopChange}
            onImagesChange={onImagesChange}
            onReset={onResetSite}
          />
        )}

        {tab === "products" && (
          <React.Fragment>
        {/* Stats row */}
        <div
          className="fade-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 12,
            marginBottom: 28,
          }}
        >
          <style>{`
            @media (min-width: 700px) {
              .admin-stats { grid-template-columns: repeat(4, 1fr) !important; }
            }
          `}</style>
          <div className="admin-stats" style={{ display: "contents" }}>
            <StatCard icon="package" label="Produtos" value={products.length} />
            <StatCard icon="sparkles" label="Em destaque" value={products.filter((p) => p.featured).length} />
            <StatCard icon="cookie" label="Categorias" value={new Set(products.map((p) => p.category)).size} />
            <StatCard
              icon="credit-card"
              label="Ticket médio"
              value={
                products.length
                  ? BRL(products.reduce((a, p) => a + Number(p.price || 0), 0) / products.length)
                  : "—"
              }
              isMoney
            />
          </div>
        </div>

        {/* Filter chips */}
        <div className="cat-scroller" style={{ margin: "0 -20px 20px" }}>
          {CATEGORIES.map((c) => {
            const count = c.id === "all"
              ? products.length
              : products.filter((p) => p.category === c.id).length;
            if (c.id !== "all" && count === 0) return null;
            return (
              <button
                key={c.id}
                className={`cat-chip ${filter === c.id ? "is-active" : ""}`}
                onClick={() => setFilter(c.id)}
              >
                {c.name} <span className="count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Product list */}
        {filteredProducts.length === 0 ? (
          <div className="empty">
            <div className="empty-icon"><Icon name="package" size={28} /></div>
            <h3>Nenhum produto</h3>
            <p>Adicione um novo doce para começar.</p>
            <button className="btn btn-primary" onClick={() => setEditing("new")} style={{ marginTop: 16 }}>
              <Icon name="plus" size={16} stroke={2.4} />
              Adicionar produto
            </button>
          </div>
        ) : (
          <div>
            {filteredProducts.map((p, i) => {
              const cat = CATEGORIES.find((c) => c.id === p.category)?.name || p.category;
              return (
                <div
                  key={p.id}
                  className="admin-card fade-up"
                  style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                >
                  <div className="admin-card-img">
                    <SmartImg src={p.image} alt={p.name} />
                  </div>
                  <div className="admin-card-meta">
                    <span className="admin-card-cat">{cat}</span>
                    <span className="admin-card-name">{p.name}</span>
                    <div className="admin-card-row">
                      <Price value={p.price} />
                      <span style={{ color: "var(--chocolate-300)" }}>·</span>
                      <span>{p.unit}</span>
                      {p.featured && (
                        <React.Fragment>
                          <span style={{ color: "var(--chocolate-300)" }}>·</span>
                          <span className="tag tag-gold"><Icon name="sparkles" size={10} /> Destaque</span>
                        </React.Fragment>
                      )}
                    </div>
                  </div>
                  <div className="admin-card-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => setEditing(p.id)}
                    >
                      <Icon name="edit-3" size={14} />
                      Editar
                    </button>
                    <button
                      className="btn btn-sm"
                      style={{
                        background: "rgba(184, 92, 92, 0.1)",
                        color: "var(--berry)",
                      }}
                      onClick={() => setConfirmId(p.id)}
                      aria-label="Excluir"
                    >
                      <Icon name="trash-2" size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
          </React.Fragment>
        )}
      </div>

      <ProductForm
        open={editing !== null}
        initial={editingProduct}
        onSave={onSave}
        onCancel={() => setEditing(null)}
      />

      <ConfirmDialog
        open={confirmId !== null}
        title="Excluir produto?"
        body={
          confirmProduct
            ? `Tem certeza que deseja excluir "${confirmProduct.name}"? Esta ação não pode ser desfeita.`
            : ""
        }
        confirmLabel="Excluir"
        danger
        onConfirm={() => {
          onDelete(confirmId);
          toast("Produto removido");
          setConfirmId(null);
        }}
        onCancel={() => setConfirmId(null)}
      />
    </div>
  );
}

function StatCard({ icon, label, value, isMoney }) {
  return (
    <div
      style={{
        background: "var(--paper)",
        border: "1px solid var(--line)",
        borderRadius: 18,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div
        style={{
          width: 36, height: 36, borderRadius: 10,
          background: "var(--cream)", color: "var(--gold-deep)",
          display: "grid", placeItems: "center",
        }}
      >
        <Icon name={icon} size={18} />
      </div>
      <div>
        <div style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--chocolate-500)", fontWeight: 700 }}>
          {label}
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: isMoney ? 22 : 28,
            fontWeight: 600,
            color: "var(--chocolate-900)",
            lineHeight: 1.1,
            marginTop: 4,
            letterSpacing: "-0.01em",
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

window.AdminView = AdminView;
