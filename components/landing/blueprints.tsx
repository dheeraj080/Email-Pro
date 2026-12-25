'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TEMPLATES } from '@/lib/templates';
import { OFFICIAL_REACT_EMAIL_METRICS } from '@/components/template-showcase';
import { TemplateThumb } from './template-thumb';

const CATEGORIES = ['All', 'Transactional', 'Marketing', 'System'] as const;
type Category = (typeof CATEGORIES)[number];

interface BlueprintsProps {
  onOpenTemplate: (templateId: string) => void;
  onBrowseAll: () => void;
}

export function Blueprints({ onOpenTemplate, onBrowseAll }: BlueprintsProps) {
  const [category, setCategory] = useState<Category>('All');

  const filtered = TEMPLATES.filter(
    (template) => category === 'All' || template.folder === category
  );
  const visible = filtered.slice(0, 3);

  return (
    <section id="blueprints" className="lp-paper" aria-labelledby="bp-title">
      <div className="lp-shell">
        <div className="bp-head">
          <div className="bp-head-copy">
            <p className="lp-eyebrow">
              <span className="lp-eyebrow-line" aria-hidden="true" />
              Blueprints
              <span className="lp-eyebrow-count lp-mono">
                {String(TEMPLATES.length).padStart(2, '0')}
              </span>
            </p>
            <h2 id="bp-title" className="lp-h2">
              Start from something
              <br className="lp-br-desktop" /> that already works.
            </h2>
            <p className="bp-sub">
              Production-minded blueprints, from onboarding and password resets to receipts
              and newsletters. Open one in the editor, make it yours, export clean HTML.
            </p>
          </div>

          <div className="bp-controls">
            <div className="bp-tabs" role="group" aria-label="Filter blueprints by category">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="bp-tab"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bp-grid">
          {visible.map((template) => {
            const meta = OFFICIAL_REACT_EMAIL_METRICS[template.id] || {
              name: template.name,
              category: 'Curated' as const,
              readTime: '1m read',
              type: 'official' as const,
              sizeEstimate: '24 KB',
              complexity: 'Simple' as const,
              description: 'Curated React Email blueprint.',
            };

            return (
              <article key={template.id} className="bp-card">
                <div className="bp-frame">
                  <div className="bp-frame-bar" aria-hidden="true">
                    <span className="bp-frame-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className="bp-frame-name lp-mono">{template.id}.tsx</span>
                  </div>
                  <div className="bp-viewport">
                    <div className="bp-thumb">
                      <TemplateThumb templateId={template.id} />
                    </div>
                  </div>
                </div>

                <div className="bp-meta">
                  <div className="bp-meta-row lp-mono">
                    <span>{template.folder}</span>
                    <span>{meta.sizeEstimate}</span>
                  </div>
                  <h3 className="bp-name">{meta.name}</h3>
                  <p className="bp-desc">{meta.description}</p>
                  <div className="bp-foot">
                    <span>{meta.complexity} build</span>
                    <span className="bp-open">
                      Open in editor
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="bp-card-overlay"
                  aria-label={`Open ${meta.name} in the editor`}
                  onClick={() => onOpenTemplate(template.id)}
                />
              </article>
            );
          })}
        </div>

        <div className="bp-footbar">
          <p className="bp-footnote">
            <span className="bp-footnote-dot" aria-hidden="true" />
            {String(TEMPLATES.length).padStart(2, '0')} blueprints included · React Email &amp; HTML
          </p>
          <button type="button" className="lp-btn lp-btn-primary lp-btn-sm" onClick={onBrowseAll}>
            Browse all {TEMPLATES.length} blueprints
            <ArrowRight size={14} className="lp-btn-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
}
