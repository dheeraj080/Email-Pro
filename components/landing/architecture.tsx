import React from 'react';
import { Cpu, FileCode2, Monitor, Terminal } from 'lucide-react';
import { CodeBlock } from './code-block';

const ARCH_SNIPPET = `export default function Welcome() {
  return (
    <Container className="p-10">
      <Button href="/start">
        Open workspace
      </Button>
    </Container>
  );
}`;

const ARCH_FACTS = [
  { value: '500 KB', label: 'Maximum template input' },
  { value: '2.5 s', label: 'Hard timeout per render' },
  { value: '128 MB', label: 'Worker heap ceiling' },
  { value: 'None', label: 'Template code run in your browser' },
];

export function Architecture() {
  return (
    <section id="architecture" className="lp-section lp-architecture" aria-labelledby="arch-title">
      <div className="lp-shell">
        <div className="lp-section-head">
          <p className="lp-eyebrow">
            <span className="lp-eyebrow-line" aria-hidden="true" />
            Architecture
          </p>
          <h2 id="arch-title" className="lp-h2">
            Server-rendered by design.
          </h2>
          <p className="lp-lead lp-lead-center">
            Template code never runs in your browser. Every preview is compiled in a
            disposable worker, then streamed as HTML into a sandboxed frame.
          </p>
        </div>

        <div className="lp-visual-dark lp-arch-panel">
          <div className="lp-arch-bar">
            <span className="lp-arch-bar-left">
              <Terminal size={13} />
              render pipeline
            </span>
            <span className="lp-arch-live lp-mono">
              <span className="lp-green-dot" />
              Isolated
            </span>
          </div>

          <div className="lp-arch-flow">
            <div className="lp-arch-node">
              <div className="lp-arch-node-top">
                <span className="lp-arch-step lp-mono">01 · Input</span>
                <span className="lp-arch-icon"><FileCode2 size={15} /></span>
              </div>
              <h3 className="lp-arch-node-title">welcome.tsx</h3>
              <p className="lp-arch-node-text">
                A React Email component, authored in TSX with typed props.
              </p>
              <div className="lp-arch-node-foot">
                <CodeBlock code={ARCH_SNIPPET} className="lp-arch-snippet" />
              </div>
            </div>

            <div className="lp-arch-link" aria-hidden="true" />

            <div className="lp-arch-node is-active">
              <div className="lp-arch-node-top">
                <span className="lp-arch-step lp-mono">02 · Execute</span>
                <span className="lp-arch-icon"><Cpu size={15} /></span>
              </div>
              <h3 className="lp-arch-node-title">Disposable worker</h3>
              <p className="lp-arch-node-text">
                A fresh process compiles each render, then terminates immediately.
              </p>
              <div className="lp-arch-node-foot">
                <div className="lp-arch-chips lp-mono">
                  <span>2.5 s timeout</span>
                  <span>128 MB heap</span>
                  <span>Network stripped</span>
                </div>
              </div>
            </div>

            <div className="lp-arch-link" aria-hidden="true" />

            <div className="lp-arch-node">
              <div className="lp-arch-node-top">
                <span className="lp-arch-step lp-mono">03 · Output</span>
                <span className="lp-arch-icon"><Monitor size={15} /></span>
              </div>
              <h3 className="lp-arch-node-title">Sandboxed preview</h3>
              <p className="lp-arch-node-text">
                Server-compiled HTML streams into an iframe with scripts blocked.
              </p>
              <div className="lp-arch-node-foot">
                <div className="lp-arch-output lp-mono">
                  <div><span className="lp-green-dot" />iframe · srcDoc</div>
                  <div><span className="lp-arch-dot" />allow-same-origin only</div>
                  <div><span className="lp-arch-dot" />allow-scripts omitted</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl className="lp-arch-facts">
          {ARCH_FACTS.map((fact) => (
            <div key={fact.label} className="lp-arch-fact">
              <dt className="lp-arch-fact-value">{fact.value}</dt>
              <dd className="lp-arch-fact-label">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
