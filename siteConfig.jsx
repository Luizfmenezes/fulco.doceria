/* ============================================
   FULCO DOCERIA — Site configuration (admin)
   Brand, contact, social, hero images
   ============================================ */

function ImageField({ label, value, onChange, hint, aspect = "1/1" }) {
  const fileRef = useRef(null);
  const [localUrl, setLocalUrl] = useState(value || "");

  useEffect(() => { setLocalUrl(value || ""); }, [value]);

  const onPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast("Imagem muito grande (máx 2MB)");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onChange(reader.result);
      toast("Imagem carregada");
    };
    reader.readAsDataURL(file);
  };

  const commitUrl = () => {
    if (localUrl !== value) onChange(localUrl);
  };

  return (
    <div className="field">
      <div className="label">{label}</div>
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            width: 80,
            aspectRatio: aspect,
            borderRadius: 12,
            overflow: "hidden",
            background: "var(--cream)",
            border: "1.5px solid var(--line)",
            flexShrink: 0,
          }}
        >
          <SmartImg src={value} alt={label} />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
          <input
            className="input"
            placeholder="https://… ou faça upload"
            value={localUrl}
            onChange={(e) => setLocalUrl(e.target.value)}
            onBlur={commitUrl}
            type="url"
            inputMode="url"
            style={{ padding: "10px 12px", fontSize: 13 }}
          />
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => fileRef.current?.click()}
              style={{ flex: 1 }}
            >
              <Icon name="image" size={14} />
              Upload
            </button>
            {value && (
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: "rgba(184, 92, 92, 0.1)", color: "var(--berry)" }}
                onClick={() => { setLocalUrl(""); onChange(""); }}
                aria-label="Limpar imagem"
              >
                <Icon name="x" size={14} />
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onPick}
            style={{ display: "none" }}
          />
        </div>
      </div>
      {hint && <div className="field-hint">{hint}</div>}
    </div>
  );
}

function SiteConfig({ shop, images, onShopChange, onImagesChange, onReset }) {
  const setShop = (key, value) => onShopChange({ ...shop, [key]: value });
  const setImage = (key, value) => onImagesChange({ ...images, [key]: value });

  // Auto-format phone display when phone changes
  const onPhoneChange = (raw) => {
    const digits = raw.replace(/\D/g, "");
    onShopChange({
      ...shop,
      phone: digits,
      phoneDisplay: formatPhoneDisplay(digits) || shop.phoneDisplay,
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* MARCA */}
      <ConfigSection
        icon="sparkles"
        title="Identidade da marca"
        subtitle="Nome exibido no topo, rodapé e mensagens"
      >
        <ImageField
          label="Logo (círculo do topo)"
          value={shop.logo}
          onChange={(v) => setShop("logo", v)}
          hint="Use uma imagem quadrada. PNG ou JPG."
          aspect="1/1"
        />
        <div className="grid-2 field">
          <div>
            <label className="label">Nome da marca</label>
            <input
              className="input"
              value={shop.brand || ""}
              onChange={(e) => setShop("brand", e.target.value)}
              placeholder="Ex: Naju Fulco"
            />
          </div>
          <div>
            <label className="label">Subtítulo</label>
            <input
              className="input"
              value={shop.brandSub || ""}
              onChange={(e) => setShop("brandSub", e.target.value)}
              placeholder="Ex: Confeitaria"
            />
          </div>
        </div>
      </ConfigSection>

      {/* CONTATO */}
      <ConfigSection
        icon="phone"
        title="Contato"
        subtitle="WhatsApp, telefone, endereço e horários"
      >
        <div className="grid-2 field">
          <div>
            <label className="label">
              <Icon name="whatsapp" size={11} style={{ verticalAlign: -1, marginRight: 3, color: "#25D366" }} />
              WhatsApp (apenas números)
            </label>
            <input
              className="input"
              value={shop.phone || ""}
              onChange={(e) => onPhoneChange(e.target.value)}
              placeholder="5511943988612"
              inputMode="numeric"
            />
            <div className="field-hint">DDI + DDD + número, sem espaços</div>
          </div>
          <div>
            <label className="label">Telefone (exibição)</label>
            <input
              className="input"
              value={shop.phoneDisplay || ""}
              onChange={(e) => setShop("phoneDisplay", e.target.value)}
              placeholder="(11) 94398-8612"
            />
          </div>
        </div>

        <div className="field">
          <label className="label">
            <Icon name="instagram" size={11} style={{ verticalAlign: -1, marginRight: 3 }} />
            Instagram (@usuário)
          </label>
          <input
            className="input"
            value={shop.instagram || ""}
            onChange={(e) => setShop("instagram", e.target.value)}
            placeholder="@najufulco.confeitaria"
          />
        </div>

        <div className="field">
          <label className="label">URL do Instagram</label>
          <input
            className="input"
            value={shop.instagramUrl || ""}
            onChange={(e) => setShop("instagramUrl", e.target.value)}
            placeholder="https://instagram.com/najufulco.confeitaria"
            type="url"
          />
          <div className="field-hint">Link completo do perfil (opcional)</div>
        </div>

        <div className="field">
          <label className="label">
            <Icon name="map-pin" size={11} style={{ verticalAlign: -1, marginRight: 3 }} />
            Endereço
          </label>
          <textarea
            className="input"
            value={shop.address || ""}
            onChange={(e) => setShop("address", e.target.value)}
            placeholder="Bairro, cidade, ou endereço completo"
            rows={2}
          />
        </div>

        <div className="field">
          <label className="label">
            <Icon name="clock" size={11} style={{ verticalAlign: -1, marginRight: 3 }} />
            Horário de funcionamento
          </label>
          <input
            className="input"
            value={shop.openHours || ""}
            onChange={(e) => setShop("openHours", e.target.value)}
            placeholder="Terça a sábado · 10h às 19h"
          />
        </div>
      </ConfigSection>

      {/* IMAGENS DA HOME */}
      <ConfigSection
        icon="image"
        title="Imagens da página inicial"
        subtitle="Foto principal do hero, miniaturas flutuantes e parallax"
      >
        <ImageField
          label="Foto principal do hero"
          value={images.main}
          onChange={(v) => setImage("main", v)}
          hint="A foto grande dentro do banner inicial."
          aspect="4/5"
        />
        <div className="grid-2">
          <ImageField
            label="Mini foto flutuante 1"
            value={images.f1}
            onChange={(v) => setImage("f1", v)}
            aspect="1/1"
          />
          <ImageField
            label="Mini foto flutuante 2"
            value={images.f2}
            onChange={(v) => setImage("f2", v)}
            aspect="1/1"
          />
        </div>
        <ImageField
          label="Banner parallax 1 (meio da página)"
          value={images.parallax1}
          onChange={(v) => setImage("parallax1", v)}
          hint="Imagem panorâmica que aparece com efeito parallax."
          aspect="16/9"
        />
        <ImageField
          label="Banner parallax 2 (perto do fim)"
          value={images.parallax2}
          onChange={(v) => setImage("parallax2", v)}
          aspect="16/9"
        />
      </ConfigSection>

      {/* MENSAGENS */}
      <ConfigSection
        icon="message-circle"
        title="Textos da home"
        subtitle="Personalize o título e descrição do hero"
      >
        <div className="field">
          <label className="label">Título principal (use &lt;em&gt; para destaque dourado)</label>
          <textarea
            className="input"
            value={shop.heroTitle || ""}
            onChange={(e) => setShop("heroTitle", e.target.value)}
            placeholder="Doces feitos com <em>amor</em>,&#10;receitas com <em>história</em>."
            rows={2}
          />
        </div>
        <div className="field">
          <label className="label">Subtítulo do hero</label>
          <textarea
            className="input"
            value={shop.heroLead || ""}
            onChange={(e) => setShop("heroLead", e.target.value)}
            placeholder="Encomendas sob medida em São Paulo…"
            rows={2}
          />
        </div>
      </ConfigSection>

      {/* RESET */}
      <div
        style={{
          background: "rgba(184, 92, 92, 0.06)",
          border: "1px dashed rgba(184, 92, 92, 0.3)",
          borderRadius: 16,
          padding: 18,
          display: "flex",
          gap: 14,
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div style={{ fontWeight: 700, color: "var(--chocolate-900)", fontSize: 14 }}>
            Restaurar configurações
          </div>
          <div style={{ fontSize: 12.5, color: "var(--chocolate-500)", marginTop: 2 }}>
            Volta marca, contato e imagens para os valores originais.
          </div>
        </div>
        <button
          className="btn btn-sm"
          style={{ background: "rgba(184, 92, 92, 0.1)", color: "var(--berry)" }}
          onClick={onReset}
        >
          <Icon name="trash-2" size={14} />
          Restaurar padrão
        </button>
      </div>
    </div>
  );
}

function ConfigSection({ icon, title, subtitle, children }) {
  return (
    <div
      style={{
        background: "var(--paper)",
        border: "1px solid var(--line)",
        borderRadius: 22,
        padding: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 14,
          alignItems: "flex-start",
          marginBottom: 20,
          paddingBottom: 16,
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div
          style={{
            width: 40, height: 40, borderRadius: 12,
            background: "var(--blush-soft)",
            color: "var(--blush-deep)",
            display: "grid", placeItems: "center",
            flexShrink: 0,
          }}
        >
          <Icon name={icon} size={18} />
        </div>
        <div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 22, fontWeight: 600,
              color: "var(--chocolate-900)",
              margin: 0, lineHeight: 1.1, letterSpacing: "-0.01em",
            }}
          >
            {title}
          </h3>
          {subtitle && (
            <p style={{ fontSize: 13, color: "var(--chocolate-500)", margin: "4px 0 0" }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}

function formatPhoneDisplay(digits) {
  // Brazilian format: +55 (11) 94398-8612 — keep simple
  if (!digits) return "";
  const d = digits.replace(/\D/g, "");
  if (d.length === 13) {
    // 55 + DD + 9XXXXXXXX
    return `(${d.slice(2, 4)}) ${d.slice(4, 9)}-${d.slice(9)}`;
  }
  if (d.length === 12) {
    return `(${d.slice(2, 4)}) ${d.slice(4, 8)}-${d.slice(8)}`;
  }
  if (d.length === 11) {
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }
  if (d.length === 10) {
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  }
  return d;
}

window.SiteConfig = SiteConfig;
