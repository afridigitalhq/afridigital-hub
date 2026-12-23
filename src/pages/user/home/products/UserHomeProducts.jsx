import { useNavigate } from "react-router-dom";
import LandingShowroomRegistry from "../../../../ecosystem/landing/registry/LandingShowroomRegistry";
import afriaiWhatsappBusinessIcon from "../../../../assets/images/afriai-whatsapp-business.png";

const PRODUCT_ICONS = Object.freeze({
  afriaiwhatsappbusiness: afriaiWhatsappBusinessIcon,
  africad: "📐",
  africommerce: "🛒",
  afridesign: "🎨",
  africctv: "📹",
  afrieducation: "🎓",
  afrisports: "⚽",
  afriforex: "📈",
  afriboost: "🚀",
  afriwork: "💼",
  afritracker: "📍",
  afriticking: "🎟️",
  afrilove: "❤️"
});

function UserHomeProductCard({ product, primary = false }) {
  const navigate = useNavigate();
  const icon = PRODUCT_ICONS[product.id] || "✦";
  const route = product.id === "africctv" ? "/user/africctv"
    : product.id === "afrisports" ? "/user/sports"
    : product.id === "afriforex" ? "/user/forex"
    : product.id === "africad" ? "/products/africad"
    : null;

  return (
    <article
      onClick={route ? () => navigate(route) : undefined}
      role={route ? "button" : undefined}
      tabIndex={route ? 0 : undefined}
      onKeyDown={route ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navigate(route); } } : undefined}
      className={[
        "user-home-product-card",
        primary ? "user-home-product-card-primary" : "",
        route ? "user-home-product-card-clickable" : ""
      ].filter(Boolean).join(" ")}
    >
      <div className="user-home-product-icon">
        {product.id === "afriaiwhatsappbusiness" ? (
          <img src={icon} alt={product.name} />
        ) : (
          icon
        )}
      </div>

      {product.badge && <span className="user-home-product-badge">{product.badge}</span>}
      <h4>{product.name}</h4>

      {product.tagline && <p>{product.tagline}</p>}
      {route && <p className="user-home-product-link">View overview →</p>}
    </article>
  );
}

function ProductGroup({ title, products, primary = false }) {
  return (
    <section className="user-home-product-group">
      <h3>{title}</h3>

      <div className="user-home-product-grid">
        {products.map(product => (
          <UserHomeProductCard
            key={product.id}
            product={product}
            primary={primary}
          />
        ))}
      </div>
    </section>
  );
}

export default function UserHomeProducts() {
  const {
    primaryFlagship,
    flagship,
    tier2
  } = LandingShowroomRegistry;

  return (
    <section className="user-home-products">

      <ProductGroup
        title="⭐ Primary Flagship"
        products={[primaryFlagship]}
        primary
      />

      <ProductGroup
        title="Flagship Products"
        products={flagship}
      />

      <ProductGroup
        title="Tier 2 Products"
        products={tier2}
      />
    </section>
  );
}
