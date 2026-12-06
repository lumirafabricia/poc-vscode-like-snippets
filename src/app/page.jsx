'use client'

/*
I want the layout to be simple a view for current snippets, 
a playground to test and log events via snippets
i want a button that will open up the snippet creation window
for now snippet will have some basic formatting and a play json option for workflow with custom xml tags
basic formatting means adding tags headings date or created at timestamp  bullets and todo kind of lists and emojis (really important)

*/


// import Image from "next/image";
// import db 
const THEMES = [
  { id: 'lunar-ivory', label: 'Lunar Ivory' },
  { id: 'ocean-teal', label: 'Ocean Teal' },
  { id: 'crimson-dusk', label: 'Crimson Dusk' },
  { id: 'amethyst-mist', label: 'Amethyst Mist' },
  { id: 'solar-amber', label: 'Solar Amber' },
  { id: 'frosted-nebula', label: 'Frosted Nebula' },
];


// import SnippetPopupCard from "../components/SnippetPopupCard";
// import db from "../database_sqlite/dbcon";
import { useCallback, useEffect, useState } from 'react';
// export default function Home() {
//   let sni = db.prepare("select * from snippets;").all()
//   return (
//     <>
//     <SnippetPopupCard/>

//     </>
//   );
// }

const STORAGE_KEY = 'demo-theme';

// A self-contained SVG placeholder so the image card always renders something,
// even with no network. The gradient picks up accent-like tones.
const PLACEHOLDER_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='420'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%234FD1C5'/%3E%3Cstop offset='1' stop-color='%232C7A77'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='420' fill='url(%23g)'/%3E%3Ctext x='320' y='225' font-family='Georgia, serif' font-size='30' fill='white' text-anchor='middle' opacity='0.9'%3EEditorial%3C/text%3E%3C/svg%3E";

// -----------------------------------------------------------------------------
// Page
// ----------------------------------------------------------------------------

export default function Home() {
  const [theme, setTheme] = useState('lunar-ivory');
  const [selected, setSelected] = useState(false);

  // Sync from <html data-theme> / localStorage on mount.
  useEffect(() => {
    const stored =
      typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    const initial =
      stored ??
      document.documentElement.getAttribute('data-theme') ??
      'lunar-ivory';
    setTheme(initial);
  }, []);

  const applyTheme = useCallback((id) => {
    document.documentElement.setAttribute('data-theme', id);
    window.localStorage.setItem(STORAGE_KEY, id);
    setTheme(id);
  }, []);

  return (
    <main className="application-container">
      {/* ----------------------------------------------------------------- */}
      {/* Header + theme selector                                            */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <header className="application-stack">
          <span className="application-marker" aria-hidden="true" />
          <h1 className="application-display">Application Design System</h1>
          <p className="application-secondary-text">
            A fantasy-editorial × futuristic 2.5D interface kit. Six themes,
            token-driven, switchable at runtime.
          </p>
        </header>

        {/* Theme selector — segmented control of application-button */}
        <div
          className="application-inline-container"
          role="radiogroup"
          aria-label="Theme"
        >
          {THEMES.map((t) => {
            const isActive = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className="application-button"
                data-variant={isActive ? 'primary' : 'secondary'}
                role="radio"
                aria-checked={isActive}
                onClick={() => applyTheme(t.id)}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Typography                                                         */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Typography</h2>
        <div className="application-surface-panel">
          <p className="application-display">Display</p>
          <p className="application-heading-1">Heading One</p>
          <p className="application-heading-2">Heading Two</p>
          <p className="application-heading-3">Heading Three</p>
          <p className="application-heading-4">Heading Four</p>
          <p className="application-subheading">Subheading</p>
          <p className="application-body">
            Body text — clean sans for paragraphs. This reads comfortably across
            long-form content and degrades gracefully to the system stack.
          </p>
          <p className="application-body-small">Body small for denser layouts.</p>
          <p className="application-secondary-text">Secondary text, lower emphasis.</p>
          <p className="application-muted-text">Muted text, supporting context.</p>
          <p className="application-caption">Caption — small annotations.</p>
          <p className="application-metadata">METADATA · 0.6875rem</p>
          <span className="application-inline-label">Inline label</span>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Inline elements                                                    */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Inline Elements</h2>
        <div className="application-surface-panel">
          <div className="application-inline-container">
            <span className="application-tag">Tag</span>
            <span className="application-tag">Another tag</span>
            <span className="application-badge">Default</span>
            <span className="application-badge" data-variant="success">
              Success
            </span>
            <span className="application-badge" data-variant="warning">
              Warning
            </span>
            <span className="application-badge" data-variant="danger">
              Danger
            </span>
            <span className="application-badge" data-variant="info">
              Info
            </span>
          </div>

          <hr className="application-divider" />

          <div className="application-inline-container">
            <span className="application-status-indicator" data-status="success" />
            <span className="application-status-indicator" data-status="warning" />
            <span className="application-status-indicator" data-status="danger" />
            <span className="application-status-indicator" data-status="info" />
            <span className="application-status-indicator" data-status="accent" />
            <span className="application-status-indicator" />
            <span className="application-inline-label">Vertical divider</span>
            <span className="application-divider" data-orientation="vertical" />
            <span className="application-marker" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Buttons                                                            */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Buttons</h2>
        <div className="application-surface-panel">
          <div className="application-inline-container">
            <button type="button" className="application-button">
              Primary
            </button>
            <button type="button" className="application-button" data-variant="secondary">
              Secondary
            </button>
            <button type="button" className="application-button" data-variant="tertiary">
              Tertiary
            </button>
            <button type="button" className="application-button" data-variant="subtle">
              Subtle
            </button>
            <button type="button" className="application-button" disabled>
              Disabled
            </button>
            <button type="button" className="application-icon-button" aria-label="Star">
              ★
            </button>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Forms                                                              */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Forms</h2>
        <div className="application-surface-panel">
          <label className="application-stack">
            <span className="application-inline-label">Name</span>
            <input className="application-input" type="text" placeholder="Ada Lovelace" />
          </label>

          <label className="application-stack">
            <span className="application-inline-label">Email (invalid example)</span>
            <input
              className="application-input"
              type="email"
              defaultValue="not-an-email"
              data-invalid="true"
            />
          </label>

          <label className="application-stack">
            <span className="application-inline-label">Message</span>
            <textarea
              className="application-textarea"
              placeholder="Write something thoughtful…"
            />
          </label>

          <label className="application-stack">
            <span className="application-inline-label">Mood</span>
            <span className="application-select-wrapper">
              <select className="application-select" defaultValue="contemplative">
                <option value="contemplative">Contemplative</option>
                <option value="luminous">Luminous</option>
                <option value="stormy">Stormy</option>
              </select>
            </span>
          </label>

          <div className="application-inline-container">
            <label className="application-inline-container">
              <input className="application-checkbox" type="checkbox" defaultChecked />
              <span className="application-body-small">Subscribe</span>
            </label>
            <label className="application-inline-container">
              <input className="application-toggle" type="checkbox" defaultChecked />
              <span className="application-body-small">Notifications</span>
            </label>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Cards                                                              */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Cards</h2>

        <div className="application-grid">
          {/* Basic card */}
          <article className="application-card">
            <h3 className="application-heading-4">Basic Card</h3>
            <p className="application-body-small">
              A resting surface with a soft elevation and a gentle hover lift.
            </p>
          </article>

          {/* Content card */}
          <article className="application-content-card">
            <h3 className="application-heading-3">Content Card</h3>
            <p className="application-body">
              More generous padding for long-form or featured content. The body
              text wraps comfortably and keeps a readable measure.
            </p>
            <span className="application-tag">Featured</span>
          </article>

          {/* Compact card */}
          <article className="application-compact-card">
            <span className="application-metadata">COMPACT</span>
            <p className="application-body-small">Tight layout for lists and dense grids.</p>
          </article>

          {/* Elevated card */}
          <article className="application-elevated-card">
            <h3 className="application-heading-4">Elevated Card</h3>
            <p className="application-body-small">
              Lifted off the canvas with a deeper shadow and a brighter surface.
            </p>
          </article>

          {/* Image card */}
          <article className="application-image-card">
            <div className="application-card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PLACEHOLDER_IMG} alt="Decorative gradient placeholder" />
            </div>
            <div className="application-card-body">
              <h3 className="application-heading-4">Image Card</h3>
              <p className="application-body-small">Full-bleed media above a padded body.</p>
            </div>
          </article>

          {/* Preview card — 2.5D tilt */}
          <article className="application-preview-card">
            <span className="application-marker" aria-hidden="true" />
            <h3 className="application-heading-4">Preview Card</h3>
            <p className="application-body-small">
              Tilts at rest and straightens on hover — the 2.5D signature.
            </p>
          </article>

          {/* Selectable card */}
          <article
            className="application-card"
            data-state={selected ? 'selected' : undefined}
          >
            <h3 className="application-heading-4">Selectable Card</h3>
            <p className="application-body-small">
              Toggle the selected state to see the accent ring.
            </p>
            <button
              type="button"
              className="application-button"
              data-variant={selected ? 'primary' : 'secondary'}
              onClick={() => setSelected((v) => !v)}
            >
              {selected ? 'Selected' : 'Select'}
            </button>
          </article>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Panels & containers                                                */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Panels &amp; Containers</h2>

        <div className="application-grid">
          {/* Surface panel */}
          <div className="application-surface-panel">
            <h3 className="application-heading-4">Surface Panel</h3>
            <p className="application-body-small">A standard themed surface, elevation 2.</p>
          </div>

          {/* Elevated panel */}
          <div className="application-elevated-panel">
            <h3 className="application-heading-4">Elevated Panel</h3>
            <p className="application-body-small">Brighter surface, deeper shadow.</p>
          </div>

          {/* Scrollable panel */}
          <div className="application-scrollable-panel">
            <h3 className="application-heading-4">Scrollable Panel</h3>
            {Array.from({ length: 12 }).map((_, i) => (
              <p key={i} className="application-body-small">
                Item #{i + 1} — scrolls within a bounded height.
              </p>
            ))}
          </div>
        </div>

        {/* Floating panel — needs a positioned ancestor */}
        <div 
        // style={{ position: 'relative', minHeight: '8rem' }}
        >
          <div className="application-floating-panel">
            <span className="application-metadata">FLOATING · LAYER 4</span>
            <p className="application-body-small">
              A frosted surface that floats above content via the central z-index
              system.
            </p>
          </div>
        </div>

        <p className="application-caption">
          Tip: every component reads theme tokens via CSS variables, so toggling
          the theme above re-skins the whole page instantly.
        </p>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Composed utilities (aggr pattern: gradient → layer → shape)        */}
      {/* ----------------------------------------------------------------- */}
      <section className="application-content-section">
        <h2 className="application-heading-2">Composed Utilities</h2>
        <p className="application-secondary-text">
          Atomic classes built from building-block mixins in{' '}
          <code>aggr.scss</code>. One class per element —{' '}
          <code>gr2-l2-round</code> = gradient + depth tier + rounded shape.
          Each re-skins with the active theme automatically.
        </p>

        <div className="application-grid">
          {/* gr2-l2-round — accent gradient + elevated tier + round */}
          <div className="gr2-l2-round">
            <div 
            // style={{ padding: 'var(--spacing-lg)' }}
            >
              <span
                className="application-inline-label"
              >
                gr2-l2-round
              </span>
              <p
                className="application-body-small"
              >
                gradient · elevated tier · round
              </p>
            </div>
          </div>

          {/* gr4-l2-cut — surface gradient + elevated tier + corner cut */}
          <div className="gr4-l2-cut">
            <div 
            // style={{ padding: 'var(--spacing-lg)' }}
            >
              <span className="application-inline-label">gr4-l2-cut</span>
              <p className="application-body-small">
                surface gradient · elevated · cut corner
              </p>
            </div>
          </div>

          {/* gr1-l1-pill — accent gradient + content tier + pill */}
          <div className="gr1-l1-pill">
            <div
              // style={{
              //   padding: 'var(--spacing-xs) var(--spacing-md)',
              //   color: 'var(--accent-contrast)',
              // }}
            >
              <span className="application-inline-label">gr1-l1-pill</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
