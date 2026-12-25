'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Eye, EyeOff, KeyRound, X } from 'lucide-react';

interface KeyModalProps {
  value: string;
  onSave: (value: string) => void;
  onClose: () => void;
}

export function KeyModal({ value, onSave, onClose }: KeyModalProps) {
  const [draft, setDraft] = useState(value);
  const [visible, setVisible] = useState(false);
  const [saved, setSaved] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const root = panelRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        )
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSave = () => {
    if (saved) return;
    onSave(draft.trim());
    setSaved(true);
    window.setTimeout(() => onClose(), 700);
  };

  return (
    <div
      className="lp-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lp-key-title"
        className="lp-modal"
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="lp-modal-head">
          <span className="lp-modal-icon" aria-hidden="true">
            <KeyRound size={17} />
          </span>
          <div>
            <p className="lp-modal-eyebrow lp-mono">Bring your own key</p>
            <h2 id="lp-key-title" className="lp-modal-title">Gemini API key</h2>
          </div>
          <button
            type="button"
            className="lp-icon-btn lp-modal-close"
            onClick={onClose}
            aria-label="Close API key dialog"
          >
            <X size={16} />
          </button>
        </div>

        <p className="lp-modal-text">
          Stored in this browser&apos;s <code>localStorage</code>. Sent only when you use AI
          copy help inside the editor.
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSave();
          }}
        >
          <label htmlFor="lp-gemini-key" className="lp-modal-label lp-mono">
            API key
          </label>
          <div className="lp-key-field">
            <input
              id="lp-gemini-key"
              name="gemini-api-key"
              type={visible ? 'text' : 'password'}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="AIzaSy..."
              className="lp-key-input lp-mono"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
            />
            <button
              type="button"
              className="lp-key-reveal"
              onClick={() => setVisible((current) => !current)}
              aria-label={visible ? 'Hide API key' : 'Show API key'}
              title={visible ? 'Hide API key' : 'Show API key'}
            >
              {visible ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          <div className="lp-modal-links">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noreferrer"
              className="lp-modal-link"
            >
              Get a Gemini API key
              <ArrowUpRight size={12} />
            </a>
            {draft.length > 0 && (
              <button
                type="button"
                className="lp-modal-clear"
                onClick={() => setDraft('')}
              >
                Clear
              </button>
            )}
          </div>

          <div className="lp-modal-actions">
            <button type="button" className="lp-btn lp-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="lp-btn lp-btn-primary">
              {saved ? (
                <>
                  Saved
                  <Check size={15} />
                </>
              ) : (
                'Save key'
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
