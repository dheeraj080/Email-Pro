'use client';

import React from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  FileCode2,
  Monitor,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CodeBlock } from './code-block';

const AUTHORING_CODE = `export function WelcomeEmail() {
  return (
    <Container className="rounded-2xl bg-white p-10">
      <Heading className="text-3xl text-zinc-900">
        Welcome aboard, Alex.
      </Heading>
      <Button
        href="/workspace"
        className="rounded-lg bg-zinc-900 px-5 py-3"
      >
        Open your workspace
      </Button>
    </Container>
  );
}`;

export function FeatureBento() {
  return (
    <section id="workflow" className="lp-section lp-features" aria-labelledby="lp-workflow-title">
      <div className="lp-shell">
        <div className="lp-features-head">
          <div>
            <p className="lp-eyebrow">
              <span className="lp-eyebrow-line" aria-hidden="true" />
              Workflow
            </p>
            <h2 id="lp-workflow-title" className="lp-h2">
              Everything between an idea
              <br className="lp-br-desktop" /> and a safe send.
            </h2>
          </div>
          <p className="lp-lead">
            A focused toolkit for the unglamorous parts of email: rendering,
            compatibility, payload limits, and the last-mile copy polish.
          </p>
        </div>

        <div className="lp-bento">
          <article className="lp-bento-card is-narrow">
            <div className="lp-bento-top">
              <span className="lp-bento-icon"><Code2 size={15} /></span>
              <span className="lp-bento-index lp-mono">01 / Author</span>
            </div>
            <h3 className="lp-bento-title">Real React. Real TypeScript.</h3>
            <p className="lp-bento-text">
              Compose modular layouts with the React Email components you already know.
              Clean JSX in, no table-slicing by hand.
            </p>
            <div className="lp-bento-visual" aria-hidden="true">
              <div className="lp-visual-dark lp-authoring">
                <div className="lp-visual-bar">
                  <span className="lp-visual-dots"><span /><span /><span /></span>
                  <span className="lp-visual-file lp-mono">welcome.tsx</span>
                  <span className="lp-visual-badge lp-mono">TSX</span>
                </div>
                <CodeBlock code={AUTHORING_CODE} className="lp-authoring-code" />
              </div>
            </div>
          </article>

          <article className="lp-bento-card is-wide">
            <div className="lp-bento-top">
              <span className="lp-bento-icon"><Cpu size={15} /></span>
              <span className="lp-bento-index lp-mono">02 / Render</span>
            </div>
            <h3 className="lp-bento-title">Live preview, actually isolated.</h3>
            <p className="lp-bento-text">
              Your browser never executes template code. Every preview is compiled on the
              server, then streamed into a sandboxed frame with scripts blocked.
            </p>
            <div className="lp-bento-visual" aria-hidden="true">
              <div className="lp-visual-dark lp-pipeline">
                <div className="lp-pipe">
                  <div className="lp-pipe-node">
                    <span className="lp-pipe-icon"><FileCode2 size={14} /></span>
                    <span className="lp-pipe-kicker lp-mono">Input</span>
                    <strong>welcome.tsx</strong>
                    <span className="lp-pipe-meta">React Email · TSX</span>
                  </div>
                  <div className="lp-pipe-link" />
                  <div className="lp-pipe-node is-active">
                    <span className="lp-pipe-icon"><Cpu size={14} /></span>
                    <span className="lp-pipe-kicker lp-mono">Execute</span>
                    <strong>Disposable worker</strong>
                    <span className="lp-pipe-meta">Fresh process per render</span>
                  </div>
                  <div className="lp-pipe-link" />
                  <div className="lp-pipe-node">
                    <span className="lp-pipe-icon"><Monitor size={14} /></span>
                    <span className="lp-pipe-kicker lp-mono">Output</span>
                    <strong>Sandboxed HTML</strong>
                    <span className="lp-pipe-meta">Scripts blocked</span>
                  </div>
                </div>
                <div className="lp-pipe-caption lp-mono">
                  <span className="lp-green-dot" />
                  400 ms debounce · server-compiled HTML · no browser eval
                </div>
              </div>
            </div>
          </article>

          <article className="lp-bento-card is-wide">
            <div className="lp-bento-top">
              <span className="lp-bento-icon"><ShieldCheck size={15} /></span>
              <span className="lp-bento-index lp-mono">03 / Deliver</span>
            </div>
            <h3 className="lp-bento-title">Catch Gmail clipping early.</h3>
            <p className="lp-bento-text">
              Gmail clips messages once the HTML passes 102 KB. A live payload readout shows
              exactly where your compiled email stands — with room to spare before the limit.
            </p>
            <div className="lp-bento-visual" aria-hidden="true">
              <div className="lp-visual-dark lp-guard">
                <div className="lp-guard-head">
                  <div>
                    <span className="lp-guard-label lp-mono">Compiled HTML payload</span>
                    <div className="lp-guard-value">
                      42.1 <span>KB</span>
                    </div>
                  </div>
                  <span className="lp-guard-badge">
                    <ShieldCheck size={12} />
                    Safe margin
                  </span>
                </div>

                <div className="lp-meter">
                  <div className="lp-meter-track">
                    <div className="lp-meter-fill" />
                    <div className="lp-meter-warn" />
                    <div className="lp-meter-clip" />
                  </div>
                  <div className="lp-meter-scale lp-mono">
                    <span>0</span>
                    <span className="lp-meter-scale-warn">80 warn</span>
                    <span>102 KB clip</span>
                  </div>
                </div>

                <div className="lp-guard-foot">
                  <span className="lp-guard-safe">
                    <span className="lp-green-dot" />
                    Under the Gmail clipping limit
                  </span>
                  <span className="lp-mono">Sample payload</span>
                </div>
              </div>
            </div>
          </article>

          <article className="lp-bento-card is-narrow">
            <div className="lp-bento-top">
              <span className="lp-bento-icon"><Sparkles size={15} /></span>
              <span className="lp-bento-index lp-mono">04 / Assist</span>
            </div>
            <h3 className="lp-bento-title">AI help, on your own key.</h3>
            <p className="lp-bento-text">
              Bring a Gemini API key, stored only in this browser. Tighten copy and explore
              alternative wording without leaving the editor.
            </p>
            <div className="lp-bento-visual" aria-hidden="true">
              <div className="lp-visual-dark lp-ai">
                <div className="lp-ai-head">
                  <span className="lp-ai-title">
                    <Sparkles size={13} />
                    Gemini copilot
                  </span>
                  <span className="lp-ai-key lp-mono">BYOK</span>
                </div>

                <div className="lp-ai-prompt">
                  <span className="lp-ai-role lp-mono">You</span>
                  <p>Tighten this onboarding email and suggest three subject lines.</p>
                </div>

                <div className="lp-ai-reply">
                  <span className="lp-ai-role lp-mono">Gemini</span>
                  <span className="lp-ai-label lp-mono">Subject line</span>
                  <p className="lp-ai-subject">Your workspace is ready, Alex</p>
                  <div className="lp-ai-chips">
                    <span>Shorter</span>
                    <span>Warmer</span>
                    <span>More direct</span>
                  </div>
                </div>

                <div className="lp-ai-input">
                  <span>Ask for a rewrite…</span>
                  <span className="lp-ai-send"><ArrowRight size={12} /></span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
