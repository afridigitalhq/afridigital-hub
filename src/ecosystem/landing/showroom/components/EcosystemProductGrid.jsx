import { useNavigate } from "react-router-dom";
import LandingShowroomRegistry from "../../registry/LandingShowroomRegistry";
import A2AAgentRegistry from "../../../../admin/a2a/registry/A2AAgentRegistry";
import afriaiWhatsappBusinessIcon from "../../../../assets/images/afriai-whatsapp-business.png";

const PRODUCT_ICONS = Object.freeze({
  afriaiwhatsappbusiness: afriaiWhatsappBusinessIcon,
  africad: "📐",
  afridigitala2a: "🤝",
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

const FEATURED_AGENT_KEYS = Object.freeze(["afriaicommand", "afriaicoder", "afriintel"]);
const FEATURED_AGENTS = Object.freeze(
  A2AAgentRegistry.list().filter((agent) => FEATURED_AGENT_KEYS.includes(agent.key))
);

const PRODUCT_LINKS = Object.freeze({
  africad: "/products/africad",
  afridigitala2a: "/products/a2a-services",
  ...Object.fromEntries(
    FEATURED_AGENTS.map((agent) => [
      agent.id,
      `/products/a2a-services?agent=${encodeURIComponent(agent.id)}`
    ])
  )
});

function ProductCard({ product, primary = false }) {
  const navigate = useNavigate();
  const link = PRODUCT_LINKS[product.id];
  const icon = PRODUCT_ICONS[product.id] || product.icon || "✦";
  const isClickable = Boolean(link);
  const isA2AAgent = product.frontendCapability === "DISCOVERABLE";

  return (
    <article
      className={[
        "ecosystem-service-card",
        primary ? "ecosystem-service-card-primary" : "",
        product.id === "afridigitala2a" || isA2AAgent ? "ecosystem-service-card-a2a" : "",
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
        {(product.badge || product.status) && (
          <span className="ecosystem-product-badge">{product.badge || product.status}</span>
        )}
        <h3>{product.name}</h3>

        {(product.tagline || product.description) && (
          <p className="ecosystem-service-tagline">
            {product.tagline || product.description}
          </p>
        )}
        {isClickable && (
          <p className="ecosystem-product-cta">
            {isA2AAgent ? "View agent overview →" : "View product overview →"}
          </p>
        )}
      </div>
    </article>
  );
}
export default function EcosystemProductGrid() {
  const {
    primaryFlagship,
    a2aServices,
    flagship,
    tier2
  } = LandingShowroomRegistry;

  return (
    <section className="ecosystem-showroom-groups">

      <section className="showroom-group showroom-primary-flagship">
        <h2>⭐ Primary Flagship</h2>
        <ProductCard product={primaryFlagship} primary />
        <ProductCard product={a2aServices} primary />
        <div className="ecosystem-service-grid showroom-a2a-agent-grid">
          {FEATURED_AGENTS.map((agent) => (
            <ProductCard key={agent.id} product={agent} />
          ))}
        </div>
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
