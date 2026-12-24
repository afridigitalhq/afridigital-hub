import { useNavigate } from "react-router-dom";
import GlobalExperienceShell from "../../../core/layout/global-shell/GlobalExperienceShell";
import LandingFooter from "../footer/LandingFooter";

const PLANNED = [
  "Unified canonical model connecting 2D drafting, 3D modeling, and engineering documentation",
  "Precision 2D drawing for plans, sections, details, and technical annotation",
  "3D modeling that stays connected to the same engineering model (not a disconnected export)",
  "Drawing/documentation outputs derived from the model to reduce manual rework",
  "Engineering-focused workflows designed for real project delivery, not just visual drafting"
];

const IN_PROGRESS = [
  "Engineering core and backend foundations (model/data structures, platform services, and system architecture)",
  "Product definition for the connected 2D/3D/documentation workflow",
  "Internal technical validation of the canonical-model approach"
];

export default function AfriCADOverview() {
  const navigate = useNavigate();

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
              <div className="africad-hero-icon" aria-hidden="true">📐</div>
              <div>
                <span className="africad-status-badge">UNDER DEVELOPMENT</span>
                <h1 className="africad-title">AfriCAD</h1>
                <p className="africad-tagline">
                  A standalone engineering CAD platform for connected 2D/3D design and engineering documentation.
                </p>
              </div>
            </div>
            <p className="africad-truth">
              AfriCAD is currently in active development. Its engineering core and backend are being built right now.
              There is no standalone AfriCAD app or public URL yet — this page is the official product overview on the
              AfriDigital website.
            </p>
          </section>

          <section className="africad-section">
            <h2>The engineering problem AfriCAD addresses</h2>
            <p>
              Engineering teams often work across disconnected tools: one for 2D drawings, another for 3D models, and
              separate documents for calculations, schedules, and deliverables. When the design changes, every artifact
              must be updated by hand — a slow, error-prone process that causes drawings, models, and documents to drift
              out of sync.
            </p>
            <p>
              AfriCAD is being built to close that gap. The goal is a single, connected engineering workflow where a
              change to the model can flow through to the drawings and documentation that depend on it, reducing rework
              and keeping engineering outputs consistent.
            </p>
          </section>

          <section className="africad-section">
            <h2>Direction: a connected canonical model</h2>
            <p>
              At the center of AfriCAD is the idea of a <strong>canonical engineering model</strong> — one source of
              truth that 2D drawings, 3D views, and engineering documentation all relate to. Instead of treating
              drawings, models, and documents as separate files that must be reconciled manually, AfriCAD is being
              designed so these representations stay connected to the same underlying model.
            </p>
            <p>
              This direction is intended to support practical engineering work: drafting, modeling, and producing clear
              technical documentation from a coherent, traceable model.
            </p>
          </section>

          <div className="africad-columns">
            <section className="africad-section africad-column">
              <h2>Planned capabilities</h2>
              <p className="africad-note">These describe the product direction. They are not completed features.</p>
              <ul className="africad-list">
                {PLANNED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="africad-section africad-column">
              <h2>What is being built now</h2>
              <p className="africad-note">Current, in-progress work on the platform foundation.</p>
              <ul className="africad-list africad-list-progress">
                {IN_PROGRESS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="africad-section africad-section-muted">
            <h2>Availability</h2>
            <p>
              AfriCAD does not have a standalone product URL or public release yet. As development progresses, updates
              will be shared here on AfriDigital.
            </p>
          </section>

          <section className="africad-section">
            <h2>Explore AfriDigital A2A Services</h2>
            <p>
              Discover AfriDigital's agent-to-agent service catalog and the individual A2A agents represented in the
              frontend registry.
            </p>
            <div className="africad-overview-actions">
              <button
                type="button"
                className="cta-primary"
                onClick={() => navigate("/products/a2a-services")}
              >
                Explore AfriDigital A2A Services →
              </button>
              <button
                type="button"
                className="cta-secondary"
                onClick={() => navigate("/")}
              >
                ← Back to AfriDigital
              </button>
            </div>
          </section>
        </div>

        <LandingFooter />
      </div>
    </GlobalExperienceShell>
  );
}
