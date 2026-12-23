import { useNavigate } from "react-router-dom";
import LandingShowroomRegistry from "../../registry/LandingShowroomRegistry";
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

const PRODUCT_LINKS = Object.freeze({
  africad: "/products/africad"
});

function ProductCard({ product, primary = false }) {
  const navigate = useNavigate();
  const link = PRODUCT_LINKS[product.id];
  const icon = PRODUCT_ICONS[product.id] || "✦";
  const isClickable = Boolean(link);

  return (
    <article
      className={[
        "ecosystem-service-card",
        primary ? "ecosystem-service-card-primary" : "",
        isClickable ? "ecosystem-service-card-clickable" : ""
      ].filter(Boolean).join(" ")}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={isClickable ? () => navigate(link) : undefined}
      onKeyDown={isClickable ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navigate(link); } } : undefined}
    >
      <div className="ecosystem-service-icon">
        {product.id === "afriaiwhatsappbusiness" ? (
          <img src={icon} alt={product.name} />
        ) : (
          icon
        )}
      </div>

      <div className={
        product.id === "afriaiwhatsappbusiness"
          ? "afriai-whatsapp-business-card-content"
          : undefined
      }>
        {product.badge && <span className="ecosystem-product-badge">{product.badge}</span>}
        <h3>{product.name}</h3>

        {product.tagline && (
          <p className="ecosystem-service-tagline">
            {product.tagline}
          </p>
        )}
        {isClickable && <p className="ecosystem-product-cta">View product overview →</p>}
      </div>
    </article>
  );
}
export default function EcosystemProductGrid() {
  const {
    primaryFlagship,
    flagship,
    tier2
  } = LandingShowroomRegistry;

  return (
    <section className="ecosystem-showroom-groups">

      <section className="showroom-group showroom-primary-flagship">
        <h2>⭐ Primary Flagship</h2>
        <ProductCard product={primaryFlagship} primary />
      </section>

      <section className="showroom-group showroom-flagship-products">
        <h2>Flagship Products</h2>
        <div className="ecosystem-service-grid">
          {flagship.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="showroom-group showroom-tier2-products">
        <h2>Tier 2 Products</h2>
        <div className="ecosystem-service-grid">
          {tier2.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </section>
  );
}
