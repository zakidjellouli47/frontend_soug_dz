import { useState, useEffect } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────
// Primary: deep teal-blue (trust, professionalism)
// Accent: amber-orange (CTA, Algeria warmth)
// Base: clean white with subtle grays

const PRODUCTS = [
  { id: 1, name: "Burnous Kabyle Premium", category: "Mode", origin: "Tizi Ouzou", price: 12500, oldPrice: 15000, rating: 4.9, reviews: 142, badge: "Promo", emoji: "🧥" },
  { id: 2, name: "Robe Haik Brodée", category: "Mode", origin: "Constantine", price: 8900, oldPrice: null, rating: 4.8, reviews: 89, badge: "Nouveau", emoji: "👘" },
  { id: 3, name: "Poterie Kabyle Set", category: "Maison", origin: "Béjaïa", price: 3200, oldPrice: 4000, rating: 4.7, reviews: 203, badge: "Promo", emoji: "🏺" },
  { id: 4, name: "Parfum Musc Algérien", category: "Beauté", origin: "Ghardaïa", price: 5600, oldPrice: null, rating: 5.0, reviews: 67, badge: null, emoji: "🌸" },
  { id: 5, name: "Bijoux Berbères Set", category: "Bijoux", origin: "Tamanrasset", price: 18000, oldPrice: 22000, rating: 4.9, reviews: 318, badge: "Top vente", emoji: "💍" },
  { id: 6, name: "Huile d'Argan Pure", category: "Beauté", origin: "Tlemcen", price: 1800, oldPrice: null, rating: 4.6, reviews: 412, badge: "Top vente", emoji: "🫙" },
  { id: 7, name: "Tapis Msila Noué", category: "Maison", origin: "M'Sila", price: 24500, oldPrice: null, rating: 4.8, reviews: 55, badge: null, emoji: "🪮" },
  { id: 8, name: "Chéchia Traditionnelle", category: "Mode", origin: "Alger", price: 2200, oldPrice: 2800, rating: 4.5, reviews: 178, badge: "Promo", emoji: "🎩" },
];

const CATEGORIES = [
  { name: "Mode & Vêtements", emoji: "👗", count: 2140, color: "#EFF6FF", border: "#BFDBFE" },
  { name: "Électronique", emoji: "📱", count: 890, color: "#F0FDF4", border: "#BBF7D0" },
  { name: "Maison & Déco", emoji: "🏠", count: 1320, color: "#FFF7ED", border: "#FED7AA" },
  { name: "Beauté & Santé", emoji: "✨", count: 560, color: "#FDF4FF", border: "#E9D5FF" },
  { name: "Bijoux & Artisanat", emoji: "💎", count: 740, color: "#FFFBEB", border: "#FDE68A" },
  { name: "Alimentation", emoji: "🫐", count: 430, color: "#F0FDF4", border: "#BBF7D0" },
];

const BANNER_SLIDES = [
  { title: "Livraison gratuite", sub: "Pour toute commande > 5000 DZD", bg: "#0F4C81", accent: "#F59E0B", tag: "Offre spéciale" },
  { title: "Paiement à la livraison", sub: "Disponible dans les 58 wilayas", bg: "#064E3B", accent: "#34D399", tag: "Sans carte bancaire" },
  { title: "Vendeurs vérifiés", sub: "Chaque vendeur est contrôlé par notre équipe", bg: "#1E1B4B", accent: "#818CF8", tag: "Achetez en confiance" },
];

// ─── HELPERS ──────────────────────────────────────────────────────
function formatPrice(n) {
  return n.toLocaleString("fr-DZ") + " DZD";
}

function Stars({ rating }) {
  return (
    <span style={{ color: "#F59E0B", fontSize: 12, letterSpacing: 1 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

function Badge({ text }) {
  const colors = {
    "Promo": { bg: "#FEE2E2", color: "#DC2626" },
    "Nouveau": { bg: "#DCFCE7", color: "#16A34A" },
    "Top vente": { bg: "#FEF3C7", color: "#D97706" },
  };
  const c = colors[text] || { bg: "#F3F4F6", color: "#6B7280" };
  return (
    <span style={{ background: c.bg, color: c.color, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 3, letterSpacing: "0.04em" }}>
      {text}
    </span>
  );
}

// ─── TOP BAR ──────────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{ background: "#0F4C81", color: "#fff", fontSize: 12, padding: "6px 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>🇩🇿 Livraison dans toutes les <strong>58 wilayas</strong></span>
        <div style={{ display: "flex", gap: 20 }}>
          <span style={{ cursor: "pointer", opacity: 0.85 }}>Télécharger l'appli</span>
          <span style={{ cursor: "pointer", opacity: 0.85 }}>Vendre sur SOUQ.DZ</span>
          <span style={{ cursor: "pointer", opacity: 0.85 }}>Aide</span>
        </div>
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────
function Navbar() {
  const [search, setSearch] = useState("");
  const [cartCount] = useState(3);

  return (
    <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", gap: 20 }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, cursor: "pointer" }}>
          <div style={{ width: 38, height: 38, background: "#0F4C81", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 18, fontFamily: "Georgia, serif" }}>S</span>
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: "#0F4C81", letterSpacing: "-0.5px", lineHeight: 1.1 }}>SOUQ<span style={{ color: "#F59E0B" }}>.DZ</span></div>
            <div style={{ fontSize: 9, color: "#9CA3AF", letterSpacing: "0.15em", fontFamily: "monospace" }}>الجزائر</div>
          </div>
        </div>

        {/* Search bar */}
        <div style={{ flex: 1, display: "flex", maxWidth: 680 }}>
          <select style={{ border: "2px solid #0F4C81", borderRight: "none", borderRadius: "6px 0 0 6px", padding: "0 10px", fontSize: 13, color: "#374151", background: "#F9FAFB", cursor: "pointer", outline: "none", minWidth: 130 }}>
            <option>Toutes catégories</option>
            <option>Mode</option>
            <option>Électronique</option>
            <option>Maison</option>
            <option>Beauté</option>
          </select>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un produit, une marque..."
            style={{ flex: 1, border: "2px solid #0F4C81", borderLeft: "none", borderRight: "none", padding: "10px 14px", fontSize: 14, outline: "none", color: "#111" }}
          />
          <button style={{ background: "#F59E0B", border: "none", borderRadius: "0 6px 6px 0", padding: "0 20px", cursor: "pointer", display: "flex", alignItems: "center" }}>
            <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }}>
          {/* Account */}
          <button style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#374151", fontWeight: 500 }}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Connexion
          </button>

          {/* Cart */}
          <button style={{ background: "#F59E0B", border: "none", borderRadius: 6, padding: "8px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#fff", fontWeight: 700, position: "relative" }}>
            <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Panier
            <span style={{ background: "#0F4C81", color: "#fff", fontSize: 11, fontWeight: 800, borderRadius: 10, padding: "1px 6px", minWidth: 18, textAlign: "center" }}>{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Category nav */}
      <div style={{ borderTop: "1px solid #F3F4F6", background: "#FAFAFA" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", display: "flex", gap: 0, overflowX: "auto" }}>
          {["Toutes les offres", "Mode", "Électronique", "Maison & Déco", "Beauté", "Bijoux & Artisanat", "Alimentation", "Sport", "Enfants"].map((cat, i) => (
            <button key={cat} style={{ background: i === 0 ? "#0F4C81" : "none", color: i === 0 ? "#fff" : "#374151", border: "none", padding: "10px 16px", fontSize: 13, fontWeight: i === 0 ? 700 : 500, cursor: "pointer", whiteSpace: "nowrap", borderBottom: i === 0 ? "none" : "2px solid transparent", transition: "all 0.15s" }}
              onMouseEnter={e => { if (i !== 0) { e.target.style.color = "#0F4C81"; e.target.style.borderBottomColor = "#0F4C81"; } }}
              onMouseLeave={e => { if (i !== 0) { e.target.style.color = "#374151"; e.target.style.borderBottomColor = "transparent"; } }}>
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HERO BANNER ──────────────────────────────────────────────────
function HeroBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % BANNER_SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const slide = BANNER_SLIDES[active];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 12, maxWidth: 1280, margin: "16px auto", padding: "0 20px" }}>

      {/* Main banner */}
      <div style={{ background: slide.bg, borderRadius: 8, padding: "40px 48px", minHeight: 220, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden", transition: "background 0.5s" }}>
        {/* Decorative circle */}
        <div style={{ position: "absolute", right: -40, top: -40, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", right: 40, bottom: -60, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

        <span style={{ background: slide.accent, color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 4, display: "inline-block", marginBottom: 14, letterSpacing: "0.05em", width: "fit-content" }}>
          {slide.tag}
        </span>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: "#fff", marginBottom: 10, letterSpacing: "-0.5px", lineHeight: 1.2 }}>
          {slide.title}
        </h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 24 }}>{slide.sub}</p>
        <button style={{ background: slide.accent, color: "#fff", border: "none", borderRadius: 6, padding: "11px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer", width: "fit-content" }}>
          Découvrir →
        </button>

        {/* Dots */}
        <div style={{ position: "absolute", bottom: 16, left: 48, display: "flex", gap: 6 }}>
          {BANNER_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ width: i === active ? 24 : 8, height: 8, borderRadius: 4, background: i === active ? slide.accent : "rgba(255,255,255,0.3)", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
          ))}
        </div>
      </div>

      {/* Side banners */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ background: "#FEF3C7", borderRadius: 8, padding: "20px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", cursor: "pointer" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#D97706", letterSpacing: "0.05em", marginBottom: 6 }}>PAIEMENT LIVRAISON</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937", lineHeight: 1.3 }}>Payez à la réception</div>
          </div>
          <div style={{ fontSize: 24 }}>💵</div>
        </div>
        <div style={{ background: "#ECFDF5", borderRadius: 8, padding: "20px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", cursor: "pointer" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#059669", letterSpacing: "0.05em", marginBottom: 6 }}>VENDEURS VÉRIFIÉS</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937", lineHeight: 1.3 }}>Achetez en toute confiance</div>
          </div>
          <div style={{ fontSize: 24 }}>✅</div>
        </div>
      </div>
    </div>
  );
}

// ─── TRUST BAR ────────────────────────────────────────────────────
function TrustBar() {
  const items = [
    { icon: "🚚", title: "Livraison 58 wilayas", sub: "Partout en Algérie" },
    { icon: "💵", title: "Paiement à la livraison", sub: "Sans carte bancaire" },
    { icon: "🔄", title: "Retour 30 jours", sub: "Remboursement garanti" },
    { icon: "🔒", title: "Achat sécurisé", sub: "Vendeurs contrôlés" },
    { icon: "📞", title: "Support 7j/7", sub: "Équipe algérienne" },
  ];
  return (
    <div style={{ background: "#fff", borderTop: "1px solid #F3F4F6", borderBottom: "1px solid #F3F4F6" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "14px 20px", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0 }}>
        {items.map((item, i) => (
          <div key={item.title} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderRight: i < 4 ? "1px solid #F3F4F6" : "none", justifyContent: "center" }}>
            <span style={{ fontSize: 22 }}>{item.icon}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{item.title}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SECTION HEADER ───────────────────────────────────────────────
function SectionHeader({ title, sub, link = "Voir tout" }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111827", letterSpacing: "-0.3px" }}>{title}</h2>
        {sub && <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>{sub}</p>}
      </div>
      <button style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, padding: "6px 14px", fontSize: 13, fontWeight: 600, color: "#0F4C81", cursor: "pointer" }}>
        {link} →
      </button>
    </div>
  );
}

// ─── CATEGORY GRID ────────────────────────────────────────────────
function CategoryGrid() {
  return (
    <div style={{ maxWidth: 1280, margin: "24px auto", padding: "0 20px" }}>
      <SectionHeader title="Explorez par catégorie" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
        {CATEGORIES.map(cat => (
          <div key={cat.name} style={{ background: cat.color, border: `1px solid ${cat.border}`, borderRadius: 8, padding: "18px 12px", textAlign: "center", cursor: "pointer", transition: "transform 0.15s, box-shadow 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{cat.emoji}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#111827", lineHeight: 1.3, marginBottom: 4 }}>{cat.name}</div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>{cat.count.toLocaleString()} articles</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────
function ProductCard({ product }) {
  const [inCart, setInCart] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;

  return (
    <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column", transition: "box-shadow 0.2s, transform 0.2s", cursor: "pointer" }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>

      {/* Image area */}
      <div style={{ background: "#F9FAFB", height: 160, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <span style={{ fontSize: 64 }}>{product.emoji}</span>

        {/* Badges */}
        <div style={{ position: "absolute", top: 8, left: 8, display: "flex", flexDirection: "column", gap: 4 }}>
          {product.badge && <Badge text={product.badge} />}
          {discount && (
            <span style={{ background: "#DC2626", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 3 }}>
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button onClick={e => { e.stopPropagation(); setWishlisted(w => !w); }}
          style={{ position: "absolute", top: 8, right: 8, background: "#fff", border: "1px solid #E5E7EB", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 14 }}>
          {wishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: "12px 14px", flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{product.category} · {product.origin}</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", lineHeight: 1.35 }}>{product.name}</div>

        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 11, color: "#6B7280" }}>({product.reviews})</span>
        </div>

        <div style={{ marginTop: "auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
            <span style={{ fontSize: 17, fontWeight: 800, color: "#111827" }}>{formatPrice(product.price)}</span>
          </div>
          {product.oldPrice && (
            <span style={{ fontSize: 12, color: "#9CA3AF", textDecoration: "line-through" }}>{formatPrice(product.oldPrice)}</span>
          )}
        </div>

        <div style={{ fontSize: 11, color: "#059669", fontWeight: 600 }}>✓ Livraison disponible · Paiement à la livraison</div>

        <button onClick={() => setInCart(c => !c)}
          style={{ marginTop: 8, width: "100%", background: inCart ? "#0F4C81" : "#F59E0B", color: "#fff", border: "none", borderRadius: 6, padding: "9px 0", fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "background 0.2s" }}>
          {inCart ? "✓ Ajouté au panier" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  );
}

// ─── PRODUCTS GRID ────────────────────────────────────────────────
function ProductsGrid() {
  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "8px 20px 24px" }}>
      <SectionHeader title="Produits populaires" sub="Sélectionnés par notre équipe algérienne" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

// ─── PROMO BANNER ─────────────────────────────────────────────────
function PromoBanner() {
  return (
    <div style={{ maxWidth: 1280, margin: "8px auto 24px", padding: "0 20px" }}>
      <div style={{ background: "linear-gradient(135deg, #0F4C81 0%, #1E3A5F 100%)", borderRadius: 10, padding: "32px 48px", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 32 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#F59E0B", letterSpacing: "0.08em", marginBottom: 10 }}>POUR LES VENDEURS ALGÉRIENS</div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#fff", marginBottom: 8, letterSpacing: "-0.3px" }}>
            Vendez vos produits à toute l'Algérie
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 20, maxWidth: 520 }}>
            Tableau de bord complet, gestion des stocks, analytics en temps réel. Commencez gratuitement aujourd'hui.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["📦 Gestion commandes", "📊 Analytics", "💳 Paiements auto", "🤝 Support dédié"].map(f => (
              <span key={f} style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)", background: "rgba(255,255,255,0.1)", padding: "5px 12px", borderRadius: 4 }}>{f}</span>
            ))}
          </div>
        </div>
        <button style={{ background: "#F59E0B", color: "#fff", border: "none", borderRadius: 8, padding: "14px 32px", fontSize: 15, fontWeight: 800, cursor: "pointer", whiteSpace: "nowrap" }}>
          Devenir vendeur →
        </button>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#111827", color: "#fff", marginTop: 40 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 20px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 1fr 1fr", gap: 40, marginBottom: 32 }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <div style={{ width: 34, height: 34, background: "#0F4C81", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontWeight: 900, fontSize: 16, fontFamily: "Georgia, serif" }}>S</span>
              </div>
              <span style={{ fontWeight: 800, fontSize: 17, color: "#fff" }}>SOUQ<span style={{ color: "#F59E0B" }}>.DZ</span></span>
            </div>
            <p style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.7 }}>
              La marketplace algérienne de confiance. Produits locaux, livraison nationale.
            </p>
            <div style={{ marginTop: 16, fontSize: 12, color: "#6B7280" }}>🇩🇿 Fièrement algérien</div>
          </div>

          {[
            { title: "Boutique", links: ["Tous les produits", "Nouveautés", "Meilleures ventes", "Promotions"] },
            { title: "Vendeurs", links: ["Devenir vendeur", "Mon espace vendeur", "Politique vendeur", "Frais & commissions"] },
            { title: "Aide & Contact", links: ["Centre d'aide / FAQ", "Suivi de commande", "Retours & remboursements", "Contactez-nous"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#F9FAFB", marginBottom: 14, letterSpacing: "0.04em" }}>{col.title.toUpperCase()}</div>
              {col.links.map(l => (
                <div key={l} style={{ fontSize: 13, color: "#9CA3AF", marginBottom: 9, cursor: "pointer" }}
                  onMouseEnter={e => e.target.style.color = "#F59E0B"}
                  onMouseLeave={e => e.target.style.color = "#9CA3AF"}>
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #1F2937", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "#6B7280" }}>© 2025 SOUQ.DZ — Tous droits réservés</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Conditions d'utilisation", "Confidentialité", "Cookies"].map(l => (
              <span key={l} style={{ fontSize: 12, color: "#6B7280", cursor: "pointer" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F3F4F6", fontFamily: "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif" }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
      <TopBar />
      <Navbar />
      <TrustBar />
      <HeroBanner />
      <CategoryGrid />
      <ProductsGrid />
      <PromoBanner />
      <Footer />
    </div>
  );
}