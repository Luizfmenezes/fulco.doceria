/* ============================================
   FULCO DOCERIA — Shared components
   ============================================ */

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ---------- Quantity selector ----------
function Quantity({ value, onChange, min = 1, max = 99, size = "md", inverse = false }) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));
  return (
    <div className={`qty ${size === "lg" ? "qty-lg" : ""} ${inverse ? "qty-inverse" : ""}`}>
      <button onClick={dec} aria-label="Diminuir">
        <Icon name="minus" size={size === "lg" ? 16 : 14} />
      </button>
      <span className="v">{value}</span>
      <button onClick={inc} aria-label="Aumentar">
        <Icon name="plus" size={size === "lg" ? 16 : 14} />
      </button>
    </div>
  );
}

// ---------- Price ----------
function Price({ value, size = "md" }) {
  const { v } = splitBRL(value);
  return (
    <span className="price-value" style={size === "lg" ? { fontSize: 32 } : undefined}>
      <span className="c">R$</span>{v}
    </span>
  );
}

// ---------- Toast (singleton via custom event) ----------
function ToastHost() {
  const [msg, setMsg] = useState(null);
  const timer = useRef();
  useEffect(() => {
    const onToast = (e) => {
      setMsg(e.detail);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(null), 2400);
    };
    window.addEventListener("toast", onToast);
    return () => window.removeEventListener("toast", onToast);
  }, []);
  return (
    <div className={`toast ${msg ? "is-show" : ""}`} role="status" aria-live="polite">
      <span className="dot">
        <Icon name="check" size={14} stroke={3} />
      </span>
      <span>{msg || ""}</span>
    </div>
  );
}
const toast = (m) => window.dispatchEvent(new CustomEvent("toast", { detail: m }));

// ---------- Image with graceful fallback ----------
function SmartImg({ src, alt, className }) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div className="admin-empty-image" style={{ width: "100%", height: "100%" }}>
        <Icon name="image" size={28} />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt || ""}
      loading="lazy"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

// ---------- Parallax band ----------
function ParallaxBand({ image, eyebrow, title, body }) {
  const bgRef = useRef(null);
  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const el = bgRef.current;
        if (!el) { raf = null; return; }
        const rect = el.parentElement.getBoundingClientRect();
        const vh = window.innerHeight;
        // Move bg slowly relative to scroll position of section
        const progress = (rect.top - vh) / (rect.height + vh);
        const offset = -progress * 80; // -80..0 px range roughly
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        raf = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section className="parallax">
      <div
        ref={bgRef}
        className="parallax-bg"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="parallax-content fade-up">
        <div className="eyebrow">{eyebrow}</div>
        <h2 dangerouslySetInnerHTML={{ __html: title }} />
        <p>{body}</p>
      </div>
    </section>
  );
}

// ---------- Confirm dialog (lightweight) ----------
function ConfirmDialog({ open, title, body, confirmLabel = "Confirmar", onConfirm, onCancel, danger }) {
  return (
    <div className={`modal-overlay ${open ? "is-open" : ""}`} onClick={onCancel}>
      <div className="modal" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
        </div>
        <div className="modal-body">
          <p style={{ margin: 0, color: "var(--chocolate-700)", fontSize: 15, lineHeight: 1.55 }}>
            {body}
          </p>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
          <button
            className="btn"
            style={
              danger
                ? { background: "var(--berry)", color: "white" }
                : { background: "var(--chocolate-900)", color: "var(--gold-soft)" }
            }
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- Body scroll lock ----------
function useBodyLock(active) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [active]);
}

// ---------- Scroll reveal ----------
function useReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = document.querySelectorAll(".reveal, .reveal-scale");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

// ---------- Count up number ----------
function CountUp({ end, duration = 1400, prefix = "", suffix = "", decimals = 0, trigger }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) { setStarted(true); io.disconnect(); }
      },
      { threshold: 0.5 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started && !trigger) return;
    let raf;
    const start = performance.now();
    const animate = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(end * eased);
      if (t < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [started, trigger, end, duration]);

  const display = decimals > 0
    ? val.toFixed(decimals).replace(".", ",")
    : Math.round(val).toLocaleString("pt-BR");

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

// ---------- Marquee ----------
function Marquee({ items }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((it, i) => (
          <span className="marquee-item" key={i}>
            <span>{it}</span>
            <span className="sep" />
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------- Whisk decorative SVG (inspired by logo) ----------
function WhiskDeco({ size = 80, color = "currentColor", className = "", style }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 100 100"
      fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className={className} style={style}
      aria-hidden="true"
    >
      <path d="M50 18 L50 56" />
      <ellipse cx="50" cy="70" rx="14" ry="18" />
      <path d="M50 52 Q40 60 40 70 Q40 80 50 86" />
      <path d="M50 52 Q60 60 60 70 Q60 80 50 86" />
      <path d="M50 52 Q44 62 46 72 Q48 82 50 86" />
      <path d="M50 52 Q56 62 54 72 Q52 82 50 86" />
      <path d="M44 20 Q56 20 56 14" />
    </svg>
  );
}

// ---------- Heart deco ----------
function HeartDeco({ size = 16, color = "currentColor", style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  );
}

// ---------- Fly-to-cart visual ----------
function flyToCart(sourceEl, imgSrc) {
  const target = document.querySelector('[data-cart-target]');
  if (!sourceEl || !target) return;
  const sRect = sourceEl.getBoundingClientRect();
  const tRect = target.getBoundingClientRect();

  const ghost = document.createElement('div');
  ghost.className = 'fly-ghost';
  ghost.style.left = sRect.left + 'px';
  ghost.style.top = sRect.top + 'px';
  ghost.style.width = sRect.width + 'px';
  ghost.style.height = sRect.height + 'px';
  ghost.style.opacity = '1';
  const img = document.createElement('img');
  img.src = imgSrc || '';
  img.onerror = () => { img.style.background = 'var(--blush)'; };
  ghost.appendChild(img);
  document.body.appendChild(ghost);

  // Force reflow then animate
  requestAnimationFrame(() => {
    const tx = tRect.left + tRect.width/2 - (sRect.left + sRect.width/2);
    const ty = tRect.top + tRect.height/2 - (sRect.top + sRect.height/2);
    ghost.style.transform = `translate(${tx}px, ${ty}px) scale(0.15) rotate(20deg)`;
    ghost.style.opacity = '0';
  });
  setTimeout(() => {
    ghost.remove();
    // bump badge
    document.querySelectorAll('.cart-badge, .nav-badge').forEach((b) => {
      b.classList.remove('is-bump');
      void b.offsetWidth;
      b.classList.add('is-bump');
    });
  }, 720);
}

// ---------- Confetti ----------
function fireConfetti(count = 28) {
  const host = document.createElement('div');
  host.className = 'confetti';
  document.body.appendChild(host);
  const colors = ['#C8A24B', '#E8B5BE', '#CFE3D4', '#F8D9B6', '#E0D4EC', '#B85C5C'];
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.style.left = Math.random() * 100 + '%';
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = (Math.random() * 0.6) + 's';
    s.style.animationDuration = (1.8 + Math.random() * 1.6) + 's';
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    host.appendChild(s);
  }
  setTimeout(() => host.remove(), 3200);
}

// ---------- Site context ----------
const SiteContext = React.createContext({ shop: {}, images: {} });
const useSite = () => React.useContext(SiteContext);

Object.assign(window, {
  Quantity,
  Price,
  ToastHost,
  toast,
  SmartImg,
  ParallaxBand,
  ConfirmDialog,
  useBodyLock,
  useReveal,
  CountUp,
  Marquee,
  WhiskDeco,
  HeartDeco,
  flyToCart,
  fireConfetti,
  SiteContext,
  useSite,
});
