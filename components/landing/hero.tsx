'use client';

import React, { useState } from 'react';
import { ArrowRight, Monitor, Smartphone } from 'lucide-react';
import { CodeBlock } from './code-block';

const WELCOME_CODE = `import {
  Body, Button, Container, Heading, Html, Text,
} from "@react-email/components";

export default function WelcomeEmail() {
  return (
    <Html>
      <Body className="bg-zinc-100 font-sans">
        <Container className="rounded-2xl bg-white p-10">
          <Text className="text-xs tracking-widest text-zinc-500">
            EMAIL.PRO
          </Text>
          <Heading className="text-3xl text-zinc-900">
            Welcome aboard, Alex.
          </Heading>
          <Text className="text-zinc-500">
            Your workspace is ready. Build email
            that renders everywhere.
          </Text>
          <Button href="https://email.pro" className="bg-zinc-900">
            Open your workspace
          </Button>
        </Container>
      </Body>
    </Html>
  );
}`;

function EnvelopeMark() {
  return (
    <svg viewBox="0 0 20 20" fill="none" width="13" height="13" aria-hidden="true">
      <rect x="2.2" y="4.2" width="15.6" height="11.6" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.2 6.4 10 11.1l6.8-4.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProductStage() {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="lp-stage">
      <div className="lp-stage-chrome">
        <div className="lp-stage-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="lp-stage-title">
          <span className="lp-stage-prism" aria-hidden="true" />
          Email.Pro Studio
        </div>
        <div className="lp-stage-status">
          <span className="lp-live-dot" aria-hidden="true" />
          Rendered in isolation
        </div>
      </div>

      <div className="lp-stage-body">
        <div className="lp-code-pane" aria-hidden="true">
          <div className="lp-pane-head">
            <span className="lp-pane-label">welcome.tsx</span>
            <span className="lp-pane-meta">TSX</span>
          </div>
          <CodeBlock code={WELCOME_CODE} lineNumbers className="lp-hero-code" />
          <div className="lp-code-foot">
            <span>React Email</span>
            <span>Auto-render · 400 ms</span>
          </div>
        </div>

        <div className="lp-preview-pane" role="region" aria-label="Rendered email preview">
          <div className="lp-pane-head lp-preview-head">
            <span className="lp-pane-label">Live preview</span>
            <div className="lp-device-toggle" role="group" aria-label="Preview width">
              <button
                type="button"
                className="lp-device-btn"
                aria-pressed={device === 'desktop'}
                aria-label="Desktop preview"
                title="Desktop preview"
                onClick={() => setDevice('desktop')}
              >
                <Monitor size={13} />
              </button>
              <button
                type="button"
                className="lp-device-btn"
                aria-pressed={device === 'mobile'}
                aria-label="Mobile preview"
                title="Mobile preview"
                onClick={() => setDevice('mobile')}
              >
                <Smartphone size={13} />
              </button>
            </div>
          </div>

          <div className="lp-preview-canvas">
            <div className={`lp-email-shell ${device === 'mobile' ? 'is-mobile' : ''}`}>
              <article className="lp-email" aria-label="Example rendered welcome email">
                <header className="lp-email-top">
                  <div className="lp-email-brand">
                    <span className="lp-email-mark">
                      <EnvelopeMark />
                    </span>
                    <span>
                      Email<span className="lp-email-brand-suffix">.Pro</span>
                    </span>
                  </div>
                  <span className="lp-email-tag lp-mono">Onboarding</span>
                </header>

                <div className="lp-email-body">
                  <p className="lp-email-kicker lp-mono">Welcome aboard</p>
                  <h3 className="lp-email-title">Your workspace is ready, Alex.</h3>
                  <p className="lp-email-text">
                    Write email as React components, preview the real render, and catch Gmail
                    clipping before you send.
                  </p>
                  <div className="lp-email-cta">
                    <span>Open your workspace</span>
                    <ArrowRight size={13} />
                  </div>
                </div>

                <div className="lp-email-points">
                  <div>
                    <span className="lp-email-num lp-mono">01</span>
                    <span>Write in TSX</span>
                  </div>
                  <div>
                    <span className="lp-email-num lp-mono">02</span>
                    <span>Preview live</span>
                  </div>
                  <div>
                    <span className="lp-email-num lp-mono">03</span>
                    <span>Export HTML</span>
                  </div>
                </div>

                <p className="lp-email-foot">
                  You&apos;re receiving this because you created an Email.Pro workspace.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface HeroProps {
  onStart: () => void;
}

export function Hero({ onStart }: HeroProps) {
  return (
    <section id="top" className="lp-hero" aria-labelledby="lp-hero-title">
      <div className="lp-hero-bg" aria-hidden="true">
        <div className="lp-hero-grid" />
        <div className="lp-hero-glow" />
        <div className="lp-hero-beam" />
      </div>

      <div className="lp-shell lp-hero-inner">
        <div className="lp-hero-copy">

          <h1 id="lp-hero-title" className="lp-hero-title lp-rise" style={{ animationDelay: '100ms' }}>
            <span className="lp-hero-title-line">Write email in React.</span>
            <span className="lp-hero-title-line lp-hero-title-sub">See exactly what ships.</span>
          </h1>

          <p className="lp-hero-sub lp-rise" style={{ animationDelay: '170ms' }}>
            Email.Pro is the high-fidelity workbench for building, previewing, and
            pressure-testing React Email templates — before they reach an inbox.
          </p>

          <div className="lp-hero-actions lp-rise" style={{ animationDelay: '230ms' }}>
            <button type="button" className="lp-btn lp-btn-primary lp-btn-lg" onClick={onStart}>
              Start building
              <ArrowRight size={16} className="lp-btn-arrow" />
            </button>
            <a href="#blueprints" className="lp-btn lp-btn-secondary lp-btn-lg">
              Explore blueprints
            </a>
          </div>
        </div>

        <div className="lp-stage-wrap lp-rise" style={{ animationDelay: '320ms' }}>
          <ProductStage />
        </div>
      </div>
    </section>
  );
}
