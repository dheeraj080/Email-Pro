'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Github, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/lib/theme-context';
import { Brand } from './brand';

const NAV_LINKS = [
  { label: 'Workflow', href: '#workflow' },
  { label: 'Blueprints', href: '#blueprints' },
  { label: 'Architecture', href: '#architecture' },
];

interface SiteHeaderProps {
  onStart: () => void;
  onOpenKey: () => void;
  hasApiKey: boolean;
}

export function SiteHeader({ onStart, onOpenKey, hasApiKey }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`lp-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
      <div className="lp-shell lp-header-inner">
        <a
          href="#top"
          className="lp-brand"
          aria-label="Email.Pro home"
          onClick={(event) => {
            event.preventDefault();
            closeMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <Brand />
        </a>

        <nav className="lp-nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="lp-nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="lp-header-actions">
          <a
            href="https://github.com/dheeraj080/Email-Pro"
            target="_blank"
            rel="noreferrer"
            className="lp-icon-btn lp-header-github"
            aria-label="Email.Pro on GitHub"
            title="View source on GitHub"
          >
            <Github size={17} />
          </a>

          <button
            type="button"
            className="lp-icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="lp-btn lp-btn-primary lp-btn-sm lp-header-cta"
            onClick={onStart}
          >
            Open editor
            <ArrowRight size={14} className="lp-btn-arrow" />
          </button>

          <button
            type="button"
            className="lp-icon-btn lp-menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="lp-mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lp-mobile-wrap">
          <div id="lp-mobile-nav" className="lp-mobile-panel">
            <nav aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="lp-mobile-link"
                  onClick={closeMenu}
                >
                  {link.label}
                  <ArrowRight size={15} />
                </a>
              ))}
            </nav>

            <div className="lp-mobile-actions">
              <button
                type="button"
                className="lp-btn lp-btn-primary"
                onClick={() => {
                  closeMenu();
                  onStart();
                }}
              >
                Open editor
                <ArrowRight size={15} className="lp-btn-arrow" />
              </button>
              <button
                type="button"
                className="lp-btn lp-btn-secondary"
                onClick={() => {
                  closeMenu();
                  onOpenKey();
                }}
              >
                {hasApiKey ? 'Gemini key connected' : 'Configure Gemini key'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
