/* ============================================
   FULCO DOCERIA — Cart bottom sheet + WhatsApp checkout
   ============================================ */

function CartSheet({ open, onClose, cart, addToCart, removeFromCart, setQty, clearCart }) {
  const { shop } = useSite();
  const [mode, setMode] = useState("entrega"); // entrega | retirada
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [touched, setTouched] = useState(false);

  useBodyLock(open);

  // Reset touched when closing
  useEffect(() => { if (!open) setTouched(false); }, [open]);

  const items = cart.items;
  const subtotal = items.reduce((acc, it) => acc + it.price * it.qty, 0);
  const itemCount = items.reduce((acc, it) => acc + it.qty, 0);

  const needsAddress = mode === "entrega";
  const addressOk = !needsAddress || address.trim().length >= 10;
  const nameOk = name.trim().length >= 2;
  const canCheckout = items.length > 0 && addressOk && nameOk;

  const buildWhatsappURL = () => {
    const lines = [];
    lines.push(`*🍫 NOVO PEDIDO — ${(shop.brand || "").toUpperCase()} CONFEITARIA*`);
    lines.push("");
    lines.push(`*Cliente:* ${name.trim()}`);
    lines.push(`*Tipo:* ${mode === "entrega" ? "Entrega" : "Retirada na loja"}`);
    if (mode === "entrega") {
      lines.push(`*Endereço:* ${address.trim()}`);
    }
    lines.push("");
    lines.push("*— Itens —*");
    items.forEach((it) => {
      lines.push(
        `• ${it.qty}× ${it.name} — ${BRL(it.price)} · *${BRL(it.price * it.qty)}*`
      );
    });
    lines.push("");
    lines.push(`*Subtotal:* ${BRL(subtotal)}`);
    lines.push(`*Total:* ${BRL(subtotal)}`);
    if (notes.trim()) {
      lines.push("");
      lines.push(`*Observações:* ${notes.trim()}`);
    }
    lines.push("");
    lines.push(`_Pedido enviado pelo site ${shop.brand}_`);

    const msg = lines.join("\n");
    const encoded = encodeURIComponent(msg);
    return `https://wa.me/${shop.phone}?text=${encoded}`;
  };

  const onCheckout = (e) => {
    setTouched(true);
    if (!canCheckout) {
      e.preventDefault();
      toast(nameOk ? "Preencha o endereço completo" : "Informe seu nome");
      return;
    }
    fireConfetti(36);
    toast("Abrindo WhatsApp…");
    // Let the link open
  };

  return (
    <React.Fragment>
      <div className={`sheet-overlay ${open ? "is-open" : ""}`} onClick={onClose} />
      <aside
        className={`sheet ${open ? "is-open" : ""}`}
        role="dialog"
        aria-label="Carrinho"
        aria-hidden={!open}
      >
        <div className="sheet-handle" />
        <div className="sheet-head">
          <div>
            <h2>Seu carrinho</h2>
            <span className="sub">
              {itemCount === 0 ? "Vazio" : `${itemCount} ${itemCount === 1 ? "item" : "itens"}`}
            </span>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Fechar carrinho">
            <Icon name="x" size={22} />
          </button>
        </div>

        <div className="sheet-body">
          {items.length === 0 ? (
            <div className="empty" style={{ padding: "40px 0 20px" }}>
              <div className="empty-icon"><Icon name="shopping-bag" size={28} /></div>
              <h3>Carrinho vazio</h3>
              <p>Adicione alguns docinhos para começar.</p>
            </div>
          ) : (
            <React.Fragment>
              <div>
                {items.map((it) => (
                  <div key={it.id} className="cart-item">
                    <div className="cart-item-img">
                      <SmartImg src={it.image} alt={it.name} />
                    </div>
                    <div className="cart-item-meta">
                      <span className="cart-item-title">{it.name}</span>
                      <span style={{ fontSize: 12, color: "var(--chocolate-500)" }}>
                        {it.unit}
                      </span>
                      <Price value={it.price * it.qty} />
                    </div>
                    <div className="cart-item-side">
                      <Quantity
                        value={it.qty}
                        onChange={(n) => setQty(it.id, n)}
                        min={1}
                      />
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(it.id)}
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ height: 18 }} />

              <div className="address-block">
                <div className="delivery-toggle" role="tablist">
                  <button
                    role="tab"
                    aria-selected={mode === "entrega"}
                    className={mode === "entrega" ? "is-active" : ""}
                    onClick={() => setMode("entrega")}
                  >
                    <Icon name="truck" size={14} style={{ marginRight: 6, verticalAlign: "-3px" }} />
                    Entrega
                  </button>
                  <button
                    role="tab"
                    aria-selected={mode === "retirada"}
                    className={mode === "retirada" ? "is-active" : ""}
                    onClick={() => setMode("retirada")}
                  >
                    <Icon name="shopping-bag" size={14} style={{ marginRight: 6, verticalAlign: "-3px" }} />
                    Retirada
                  </button>
                </div>

                <div className="field">
                  <label className="label" htmlFor="cart-name">
                    Seu nome <span className="required-dot">*</span>
                  </label>
                  <input
                    id="cart-name"
                    className="input"
                    placeholder="Como devemos te chamar?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    inputMode="text"
                    style={touched && !nameOk ? { borderColor: "var(--berry)" } : undefined}
                  />
                </div>

                {needsAddress && (
                  <div className="field">
                    <label className="label" htmlFor="cart-address">
                      <Icon name="map-pin" size={12} style={{ marginRight: 4, verticalAlign: "-1px" }} />
                      Endereço completo de entrega <span className="required-dot">*</span>
                    </label>
                    <textarea
                      id="cart-address"
                      className="input"
                      placeholder="Rua, número, complemento, bairro e CEP"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      autoComplete="street-address"
                      style={touched && !addressOk ? { borderColor: "var(--berry)" } : undefined}
                    />
                    <div className="field-hint">
                      Atendemos São Paulo capital e grande SP. Confirmamos taxa via WhatsApp.
                    </div>
                  </div>
                )}

                {!needsAddress && (
                  <div className="field">
                    <div
                      style={{
                        background: "var(--cream)",
                        borderRadius: 14,
                        padding: 14,
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                      }}
                    >
                      <Icon name="map-pin" size={18} style={{ color: "var(--gold-deep)", marginTop: 2 }} />
                      <div style={{ fontSize: 13, lineHeight: 1.5 }}>
                        <strong style={{ color: "var(--chocolate-900)" }}>Retirada na loja</strong>
                        <br />
                        <span style={{ color: "var(--chocolate-500)" }}>
                          {shop.address}
                          <br />
                          {shop.openHours}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="field">
                  <label className="label" htmlFor="cart-notes">
                    Observações (opcional)
                  </label>
                  <textarea
                    id="cart-notes"
                    className="input"
                    placeholder="Data desejada, alergias, mensagem no cartão…"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>
            </React.Fragment>
          )}
        </div>

        {items.length > 0 && (
          <div className="sheet-foot">
            <div className="cart-totals">
              <div className="row">
                <span>Subtotal</span>
                <span>{BRL(subtotal)}</span>
              </div>
              <div className="row">
                <span>{mode === "entrega" ? "Taxa de entrega" : "Retirada"}</span>
                <span style={{ color: "var(--chocolate-500)" }}>
                  {mode === "entrega" ? "a combinar" : "—"}
                </span>
              </div>
              <div className="row total">
                <span>Total</span>
                <span className="total-value">{BRL(subtotal)}</span>
              </div>
            </div>
            <a
              className="btn btn-whatsapp btn-block"
              href={buildWhatsappURL()}
              target="_blank"
              rel="noreferrer"
              onClick={onCheckout}
              aria-disabled={!canCheckout}
              style={!canCheckout ? { opacity: 0.6, filter: "saturate(0.8)" } : undefined}
            >
              <Icon name="whatsapp" size={20} />
              Finalizar no WhatsApp
            </a>
            <button
              onClick={clearCart}
              style={{
                width: "100%",
                marginTop: 10,
                padding: "10px",
                fontSize: 12,
                fontWeight: 600,
                letter: "0.06em",
                color: "var(--chocolate-500)",
              }}
            >
              Esvaziar carrinho
            </button>
          </div>
        )}
      </aside>
    </React.Fragment>
  );
}

window.CartSheet = CartSheet;
