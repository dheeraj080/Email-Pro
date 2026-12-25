'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight, Github, KeyRound } from 'lucide-react';
import { Brand } from './brand';

interface ClosingProps {
  onStart: () => void;
  onBrowseAll: () => void;
  onOpenKey: () => void;
  hasApiKey: boolean;
}

export function Closing({ onStart, onBrowseAll, onOpenKey, hasApiKey }: ClosingProps) {
  return (
    <>
      <section className="lp-cta" aria-labelledby="lp-cta-title">
        <div className="lp-cta-bg" aria-hidden="true">
          <div className="lp-cta-grid" />
          <div className="lp-cta-glow" />
        </div>

        <div className="lp-shell lp-cta-inner">
          <span className="lp-cta-orb" aria-hidden="true" />
          <p className="lp-eyebrow lp-eyebrow-center">
            <span className="lp-eyebrow-line" aria-hidden="true" />
            Start building
            <span className="lp-eyebrow-line lp-eyebrow-line-flip" aria-hidden="true" />
          </p>
          <h2 id="lp-cta-title" className="lp-cta-title">
            <span>Your next email</span>
            <span className="lp-cta-title-sub">starts here.</span>
          </h2>
          <p className="lp-cta-sub">
            Open the editor and start from a blank canvas or a production-ready blueprint.
            No account required.
          </p>
          <div className="lp-cta-actions">
            <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" onClick={onStart}>
              Open the editor
              <ArrowRight size={16} className="lp-btn-arrow" />
            </button>
            <button type="button" className="lp-btn lp-btn-secondary lp-btn-lg" onClick={onBrowseAll}>
              Browse blueprints
            </button>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-shell">
          <div className="lp-footer-grid">
            <div className="lp-footer-brand">
              <a
                href="#top"
                className="lp-brand"
                aria-label="Email.Pro home"
                onClick={(event) => {
                  event.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <Brand />
              </a>
              <p className="lp-footer-blurb">
                A focused workbench for building, previewing, and shipping React Email
                templates with confidence.
              </p>
              <p className="lp-footer-note">
                <span className="lp-green-dot" aria-hidden="true" />
                Runs without an account
              </p>
            </div>

            <div className="lp-footer-col">
              <h3>Product</h3>
              <a href="#workflow" className="lp-foot-link">Workflow</a>
              <a href="#blueprints" className="lp-foot-link">Blueprints</a>
              <a href="#architecture" className="lp-foot-link">Architecture</a>
            </div>

            <div className="lp-footer-col">
              <h3>Resources</h3>
              <a
                href="https://react.email"
                target="_blank"
                rel="noreferrer"
                className="lp-foot-link"
              >
                React Email
                <ArrowUpRight size={12} />
              </a>
              <a
                href="https://github.com/dheeraj080/Email-Pro"
                target="_blank"
                rel="noreferrer"
                className="lp-foot-link"
              >
                <Github size={13} />
                GitHub
              </a>
              <a
                href="https://github.com/dheeraj080/Email-Pro#readme"
                target="_blank"
                rel="noreferrer"
                className="lp-foot-link"
              >
                Documentation
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="lp-footer-col">
              <h3>Workspace</h3>
              <button type="button" className="lp-foot-link" onClick={onStart}>
                Open editor
                <ArrowRight size={12} />
              </button>
              <button type="button" className="lp-foot-link" onClick={onBrowseAll}>
                Blueprint gallery
              </button>
              <button type="button" className="lp-foot-link" onClick={onOpenKey}>
                <KeyRound size={12} />
                {hasApiKey ? 'Gemini key connected' : 'Configure Gemini key'}
              </button>
            </div>
          </div>

          <div className="lp-footer-bottom">
            <span>© 2026 Email.Pro. Built for React Email.</span>
            <span className="lp-mono">Design systems for the inbox.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
