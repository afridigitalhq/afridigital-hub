import { useNavigate, useSearchParams } from "react-router-dom";
import GlobalExperienceShell from "../../../core/layout/global-shell/GlobalExperienceShell";
import LandingFooter from "../footer/LandingFooter";
import A2AAgentRegistry from "../../../admin/a2a/registry/A2AAgentRegistry";

const BACKEND_DEPENDENCIES = [
  "A2A telemetry endpoint (/api/a2a/dashboard-telemetry) used by the admin A2A dashboard: server availability, response contract and authorization cannot be verified in this repository.",
  "Live A2A agent enablement, claims, wallets and runtime metrics: only frontend registry values are available here; live values require the backend.",
  "Authentication and authorization for A2A operations: this repository contains no verified backend authentication contract for agent execution."
];

export default function AfriDigitalA2AOverview() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const agents = A2AAgentRegistry.list();
  const requestedId = searchParams.get("agent");
  const selectedAgent = agents.find((agent) => agent.id === requestedId) || null;
  const selectedId = selectedAgent ? selectedAgent.id : null;

  const updateSelectedAgent = (agentId) => {
    const nextParams = new URLSearchParams(searchParams);
    if (agentId) {
      nextParams.set("agent", agentId);
    } else if (nextParams.has("agent")) {
      nextParams.delete("agent");
    } else {
      return;
    }
    setSearchParams(nextParams);
  };

  const selectAgent = (agentId) => {
    updateSelectedAgent(selectedId === agentId ? null : agentId);
  };

  return (
    <GlobalExperienceShell>
      <div className="africad-overview-page">
        <div className="africad-overview-shell">
          <button
            type="button"
            className="africad-back-link"
            onClick={() => navigate("/")}
          >
            ← Back to AfriDigital
          </button>

          <section className="africad-hero">
            <p className="africad-eyebrow">AfriDigital Product</p>
            <div className="africad-hero-top">
              <div className="africad-hero-icon" aria-hidden="true">🤝</div>
              <div>
                <span className="africad-status-badge">FRONTEND DISCOVERY</span>
                <h1 className="africad-title">AfriDigital A2A Services</h1>
                <p className="africad-tagline">
                  Discover AfriDigital's agent-to-agent service catalog and the individual A2A agents represented in the frontend registry.
                </p>
              </div>
            </div>
            <p className="africad-truth">
              Agent identity, directory entries and frontend capability states are verifiable in this repository. Backend endpoints,
              agent enablement, runtime metrics and authentication for A2A operations cannot be verified here and require backend confirmation.
            </p>
          </section>

          <section className="africad-section">
            <h2>Discover individual A2A agents</h2>
            <p>
              Select an agent to expand its overview, frontend capability state and backend dependency notes.
            </p>

            <div className="ecosystem-service-grid a2a-agent-discovery-grid">
              {agents.map((agent) => (
                <article
                  key={agent.id}
                  className={[
                    "ecosystem-service-card",
                    "ecosystem-service-card-clickable",
                    "a2a-agent-discovery-card",
                    selectedId === agent.id ? "a2a-agent-discovery-card-active" : ""
                  ].filter(Boolean).join(" ")}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedId === agent.id}
                  onClick={() => selectAgent(agent.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectAgent(agent.id);
                    }
                  }}
                >
                  <div className="ecosystem-service-icon" aria-hidden="true">
                    {agent.icon || "🤖"}
                  </div>
                  <span className="ecosystem-product-badge a2a-agent-status-badge">
                    {agent.status || "UNKNOWN"}
                  </span>
                  <h3>{agent.name}</h3>
                  <p className="ecosystem-service-tagline">{agent.description}</p>
                  <p className="ecosystem-product-cta">
                    {selectedId === agent.id ? "Close agent overview ↑" : "View agent overview →"}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {selectedAgent && (
            <section className="africad-section a2a-agent-detail-panel" aria-live="polite">
              <div className="a2a-agent-detail-head">
                <div className="a2a-agent-detail-icon" aria-hidden="true">
                  {selectedAgent.icon || "🤖"}
                </div>
                <div>
                  <p className="africad-eyebrow">A2A AGENT OVERVIEW</p>
                  <h2>{selectedAgent.name}</h2>
                  <p>{selectedAgent.description}</p>
                </div>
              </div>

              <div className="africad-columns">
                <section className="africad-section a2a-detail-subpanel">
                  <h3>Frontend capability state</h3>
                  <ul className="africad-list">
                    <li>Agent ID: {selectedAgent.id}</li>
                    <li>Directory status: {selectedAgent.status || "—"}</li>
                    <li>
                      Registered capability:{" "}
                      {selectedAgent.capabilities?.length
                        ? selectedAgent.capabilities.join(", ")
                        : "None verified in frontend"}
                    </li>
                    <li>
                      Frontend discovery:{" "}
                      {selectedAgent.frontendCapability || "CATALOG ENTRY"}
                    </li>
                    <li>Claim: {selectedAgent.claimStatus || "Unknown"}</li>
                    <li>Verification: {selectedAgent.verification || "Not verified"}</li>
                  </ul>
                </section>

                <section className="africad-section a2a-detail-subpanel">
                  <h3>Backend dependency</h3>
                  <p>
                    {selectedAgent.backendAvailability === "UNVERIFIED" || !selectedAgent.capabilities?.length
                      ? "Unverified in this repository: no backend endpoint, enablement or authentication contract can be confirmed for this agent."
                      : "Backend availability cannot be verified in this repository, even though the frontend registry declares a capability for this agent."}
                  </p>
                  <p>
                    Live A2A metrics are unavailable in the frontend catalog.
                  </p>
                </section>
              </div>

              <div className="africad-overview-actions">
                <button
                  type="button"
                  className="cta-primary"
                  onClick={() => navigate("/auth")}
                >
                  Sign in to AfriDigital →
                </button>
                {selectedAgent.key === "afriforex" && (
                  <button
                    type="button"
                    className="cta-secondary"
                    onClick={() => navigate("/user/forex")}
                  >
                    Open AfriForex →
                  </button>
                )}
                <button
                  type="button"
                  className="cta-secondary"
                  onClick={() => updateSelectedAgent(null)}
                >
                  ← Back to A2A agents
                </button>
              </div>
            </section>
          )}

          <section className="africad-section">
            <h2>Backend dependencies not verifiable in this repository</h2>
            <ul className="africad-list">
              {BACKEND_DEPENDENCIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="africad-section africad-section-muted">
            <h2>Next steps</h2>
            <p>
              Explore the AfriCAD flagship overview, or sign in to reach the authenticated AfriDigital experience.
            </p>
            <div className="africad-overview-actions">
              <button
                type="button"
                className="cta-primary"
                onClick={() => navigate("/auth")}
              >
                Sign in to AfriDigital →
              </button>
              <button
                type="button"
                className="cta-secondary"
                onClick={() => navigate("/products/africad")}
              >
                Explore AfriCAD →
              </button>
            </div>
          </section>
        </div>

        <LandingFooter />
      </div>
    </GlobalExperienceShell>
  );
}
