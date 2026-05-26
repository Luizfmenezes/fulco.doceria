/* ============================================
   FULCO DOCERIA — Home view
   ============================================ */

function HomeView({ products, addToCart, goMenu, cartHas }) {
  const { shop, images } = useSite();
  const featured = products.filter((p) => p.featured).slice(0, 6);
  const heroRef = useRef(null);

  // Subtle parallax for floater images on hero
  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const el = heroRef.current;
        if (!el) { raf = null; return; }
        const y = window.scrollY;
        const fs = el.querySelectorAll("[data-float]");
        fs.forEach((f, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          const speed = 0.06 + i * 0.02;
          f.style.transform = `translate3d(0, ${(y * speed * dir).toFixed(1)}px, 0) rotate(${dir * (i + 1) * 1.5}deg)`;
        });
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-blob b1" />
        <div className="hero-blob b2" />
        <div className="hero-blob b3" />

        {/* Decorative whisks */}
        <WhiskDeco
          size={180}
          color="var(--blush-deep)"
          className="deco-whisk spin-slow"
          style={{ top: 80, right: -40, opacity: 0.18 }}
        />
        <WhiskDeco
          size={120}
          color="var(--gold-deep)"
          className="deco-whisk float-y"
          style={{ bottom: 40, left: -20, opacity: 0.16, transform: "rotate(15deg)" }}
        />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow reveal">
                <HeartDeco size={14} color="var(--blush-deep)" />
                Confeitaria Artesanal · {shop.brand}
              </div>
              <h1
                className="h-display reveal delay-1"
                style={{ marginTop: 18 }}
                dangerouslySetInnerHTML={{
                  __html:
                    shop.heroTitle
                    || "Doces feitos com <em>amor</em>,<br />receitas com <em>história</em>.",
                }}
              />
              <p className="lead reveal delay-2">
                {shop.heroLead
                  || "Encomendas sob medida em São Paulo. Brigadeiros gourmet, bolos, tortas e doces finos — cada criação, uma celebração."}
              </p>
              <div className="hero-ctas reveal delay-3">
                <button className="btn btn-primary" onClick={goMenu}>
                  <Icon name="shopping-bag" size={18} />
                  Ver cardápio
                  <Icon name="arrow-right" size={16} />
                </button>
                <a
                  className="btn btn-whatsapp"
                  href={`https://wa.me/${shop.phone}?text=${encodeURIComponent("Olá! Gostaria de tirar uma dúvida sobre uma encomenda.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="whatsapp" size={18} />
                  Falar agora
                </a>
              </div>
              <div className="hero-meta reveal delay-4">
                <div className="hero-stat">
                  <span className="v">
                    <CountUp end={1200} suffix="+" />
                  </span>
                  <span className="l">Encomendas</span>
                </div>
                <div className="hero-divider" />
                <div className="hero-stat">
                  <span className="v">
                    <CountUp end={4.9} decimals={1} /> ★
                  </span>
                  <span className="l">Avaliação</span>
                </div>
                <div className="hero-divider" />
                <div className="hero-stat">
                  <span className="v">
                    <CountUp end={72} suffix="h" />
                  </span>
                  <span className="l">Antecedência</span>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal-scale">
              <div className="hero-img-main">
                <img src={images.main} alt={`Doces ${shop.brand}`} />
              </div>
              <div className="hero-img-floater f1" data-float>
                <img src={images.f1} alt="" />
              </div>
              <div className="hero-img-floater f2" data-float>
                <img src={images.f2} alt="" />
              </div>
              <div className="hero-tag t1" data-float>
                <span className="dot pulse-soft"><Icon name="leaf" size={16} /></span>
                Feito artesanalmente
              </div>
              <div className="hero-tag t2" data-float>
                <span className="dot"><HeartDeco size={16} color="var(--blush-deep)" /></span>
                Receitas autorais
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <Marquee items={[
        "Brigadeiros gourmet",
        "Bolos sob encomenda",
        "Tortas finas",
        "Macarons",
        "Doces para festas",
        "Casamentos",
      ]} />

      {/* PARALLAX BAND 1 */}
      <ParallaxBand
        image={images.parallax1}
        eyebrow="Cada doce, uma história"
        title="Confeitaria que <em>celebra</em> seus momentos."
        body="De um café da tarde íntimo a um casamento de 200 convidados — produzimos pequenos lotes, com atenção a cada detalhe sensorial."
      />

      {/* FEATURED */}
      <section className="section" id="destaques">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow">Os queridinhos da casa</div>
              <h2 className="h-section" style={{ marginTop: 14 }}>
                Mais <em>desejados</em> desta semana
              </h2>
            </div>
            <button className="section-head-link" onClick={goMenu}>
              Ver cardápio completo
              <Icon name="arrow-up-right" size={14} />
            </button>
          </div>

          <div className="featured-scroll">
            {featured.map((p, i) => (
              <article
                key={p.id}
                className="feat-card reveal-scale"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <div className="feat-img">
                  <SmartImg src={p.image} alt={p.name} />
                  {p.badge && <span className="feat-badge">{p.badge}</span>}
                </div>
                <div className="feat-body">
                  <h3 className="feat-title">{p.name}</h3>
                  <p className="feat-desc">{p.description}</p>
                  <div className="feat-foot">
                    <div className="price">
                      <span className="price-unit">{p.unit}</span>
                      <Price value={p.price} />
                    </div>
                    <button
                      className={`add-btn ${cartHas(p.id) ? "is-in-cart" : ""}`}
                      onClick={(e) => addToCart(p, 1, false, e)}
                    >
                      <Icon name={cartHas(p.id) ? "check" : "plus"} size={16} stroke={2.4} />
                      {cartHas(p.id) ? "Adicionado" : "Comprar"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal">
            <div>
              <div className="eyebrow">Como funciona</div>
              <h2 className="h-section" style={{ marginTop: 14 }}>
                Do pedido à entrega, <em>simples assim</em>.
              </h2>
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 16,
            }}
            className="why-grid"
          >
            {[
              { icon: "cookie", t: "Escolha o doce", d: "Navegue pelo cardápio e adicione ao carrinho com a quantidade desejada." },
              { icon: "whatsapp", t: "Confirme no WhatsApp", d: "Finalize o pedido — geramos a mensagem completa, com endereço, total e itens." },
              { icon: "truck", t: "Receba em casa", d: "Produzimos sob encomenda com 72h de antecedência e entregamos com cuidado." },
            ].map((s, i) => (
              <div
                key={s.t}
                className="reveal"
                style={{
                  background: "var(--paper)",
                  border: "1px solid var(--line)",
                  borderRadius: 22,
                  padding: 24,
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  transitionDelay: `${i * 80}ms`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: 48, height: 48, borderRadius: 14,
                    background: i === 1 ? "#25D366" : "var(--blush-soft)",
                    color: i === 1 ? "white" : "var(--blush-deep)",
                    display: "grid", placeItems: "center", flexShrink: 0,
                  }}
                >
                  <Icon name={s.icon} size={22} />
                </div>
                <div>
                  <h4 style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 24, fontWeight: 500, margin: "0 0 6px",
                    color: "var(--chocolate-900)", letterSpacing: "-0.01em",
                  }}>
                    {String(i + 1).padStart(2, "0")}. {s.t}
                  </h4>
                  <p style={{ margin: 0, color: "var(--chocolate-500)", fontSize: 14.5, lineHeight: 1.55 }}>
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <style>{`
            @media (min-width: 700px) {
              .why-grid { grid-template-columns: repeat(3, 1fr) !important; }
            }
          `}</style>
        </div>
      </section>

      {/* PARALLAX BAND 2 + CTA */}
      <ParallaxBand
        image={images.parallax2}
        eyebrow="Encomendas para eventos"
        title="Casamentos, aniversários & corporativos com <em>capricho</em>."
        body="Solicite um orçamento personalizado. Atendemos São Paulo capital e grande SP."
      />

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div
            className="reveal"
            style={{
              background: "linear-gradient(135deg, var(--chocolate-900), var(--chocolate-800))",
              color: "var(--paper)",
              borderRadius: 28,
              padding: "40px 28px",
              display: "grid",
              gap: 24,
              alignItems: "center",
              boxShadow: "var(--shadow-pop)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <WhiskDeco
              size={220}
              color="var(--gold-soft)"
              className="deco-whisk spin-slow"
              style={{ bottom: -60, right: -40, opacity: 0.12 }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
                Próximo passo
              </div>
              <h2
                className="h-section"
                style={{ color: "var(--paper)", marginTop: 14 }}
              >
                Pronto para o seu <em style={{ color: "var(--gold-soft)" }}>próximo doce</em>?
              </h2>
              <p style={{ color: "rgba(253, 250, 244, 0.75)", marginTop: 12, fontSize: 16, lineHeight: 1.6, maxWidth: "52ch" }}>
                Veja o cardápio completo, monte sua encomenda e finalize direto no
                WhatsApp em menos de 2 minutos.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                <button className="btn btn-gold" onClick={goMenu}>
                  <Icon name="shopping-bag" size={18} />
                  Explorar o cardápio
                </button>
                <a
                  className="btn btn-ghost"
                  href={`https://wa.me/${shop.phone}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ borderColor: "rgba(232, 213, 164, 0.3)", color: "var(--gold-soft)" }}
                >
                  <Icon name="whatsapp" size={18} />
                  Conversar
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.HomeView = HomeView;
