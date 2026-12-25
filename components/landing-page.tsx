'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import TemplateShowcase from './template-showcase';
import { Template } from '@/lib/types';
import { TEMPLATES } from '@/lib/templates';
import { SiteHeader } from './landing/site-header';
import { Hero } from './landing/hero';
import { FeatureBento } from './landing/feature-bento';
import { Blueprints } from './landing/blueprints';
import { Architecture } from './landing/architecture';
import { Closing } from './landing/closing';
import { KeyModal } from './landing/key-modal';

const KEY_STORAGE = 'email_pro_gemini_api_key';
const INBOXES = ['Gmail', 'Apple Mail', 'Outlook', 'Yahoo Mail', 'Fastmail', 'HEY'];

interface LandingPageProps {
  onStart: () => void;
  onSelectTemplate?: (template: Template) => void;
}

function Inboxes() {
  return (
    <section className="lp-inboxes" aria-label="Inbox compatibility">
      <div className="lp-shell lp-inboxes-inner">
        <p className="lp-inboxes-label lp-mono">
          Built for the inboxes your users actually use
        </p>
        <ul className="lp-inboxes-list">
          {INBOXES.map((name) => (
            <li key={name} className="lp-inbox-name">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function LandingPage({ onStart, onSelectTemplate }: LandingPageProps) {
  const [showGallery, setShowGallery] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [userApiKey, setUserApiKey] = useState('');

  useEffect(() => {
    try {
      const savedKey = window.localStorage.getItem(KEY_STORAGE);
      if (savedKey) setUserApiKey(savedKey);
    } catch {
      // Storage can be unavailable in strict privacy modes; the editor still works.
    }
  }, []);

  const handleSaveApiKey = (nextKey: string) => {
    try {
      if (nextKey) {
        window.localStorage.setItem(KEY_STORAGE, nextKey);
      } else {
        window.localStorage.removeItem(KEY_STORAGE);
      }
    } catch {
      // Ignore storage failures and keep the in-memory value for this session.
    }
    setUserApiKey(nextKey);
  };

  const handleOpenKey = useCallback(() => setShowKeyModal(true), []);
  const handleCloseKey = useCallback(() => setShowKeyModal(false), []);
  const handleOpenGallery = useCallback(() => setShowGallery(true), []);
  const handleCloseGallery = useCallback(() => setShowGallery(false), []);

  const handleSelectAndStart = (templateId: string) => {
    const template = TEMPLATES.find((item) => item.id === templateId) || TEMPLATES[0];
    onSelectTemplate?.(template);
    onStart();
  };

  return (
    <div className="landing">
      <a href="#lp-main-content" className="lp-skip">
        Skip to content
      </a>

      <SiteHeader
        onStart={onStart}
        onOpenKey={handleOpenKey}
        hasApiKey={Boolean(userApiKey)}
      />

      <div id="lp-main-content">
        <Hero onStart={onStart} />
        <Inboxes />
        <FeatureBento />
        <Blueprints onOpenTemplate={handleSelectAndStart} onBrowseAll={handleOpenGallery} />
        <Architecture />
        <Closing
          onStart={onStart}
          onBrowseAll={handleOpenGallery}
          onOpenKey={handleOpenKey}
          hasApiKey={Boolean(userApiKey)}
        />
      </div>

      <AnimatePresence>
        {showKeyModal && (
          <KeyModal
            value={userApiKey}
            onSave={handleSaveApiKey}
            onClose={handleCloseKey}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showGallery && (
          <TemplateShowcase
            onSelect={(template) => {
              setShowGallery(false);
              onSelectTemplate?.(template);
              onStart();
            }}
            onClose={handleCloseGallery}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
