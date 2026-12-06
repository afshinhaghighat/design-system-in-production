import { Stack, Text, Theme } from '@afshinhaghighat/kiln-react';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { links } from './links';
import { CaseStudy } from './sections/CaseStudy';
import { Components } from './sections/Components';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Override } from './sections/Override';
import { Product } from './sections/Product';
import { Releases } from './sections/Releases';
import { Tokens } from './sections/Tokens';

type Mode = 'light' | 'dark';

function initialMode(): Mode {
  const param = new URLSearchParams(window.location.search).get('mode');
  if (param === 'dark' || param === 'light') return param;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [mode, setMode] = useState<Mode>(initialMode);
  useEffect(() => {
    document.documentElement.dataset.kilnTheme = mode;
  }, [mode]);

  return (
    <Theme mode={mode} className="site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav className="topbar" aria-label="Site">
        <a href="#top" className="topbar__brand">
          <span className="topbar__mark" aria-hidden="true" />
          Kiln <span>/ design system in production</span>
        </a>
        <div className="topbar__links">
          <a href="#journey">Journey</a>
          <a href="#components">Components</a>
          <a href="#product">Product</a>
          <a href="#case-study">Case study</a>
          <a href={links.repo}>GitHub</a>
          <button
            type="button"
            className="topbar__mode"
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
          >
            {mode === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div id="top" />
      <Hero />
      <main id="main">
        <Journey />
        <Tokens />
        <Components />
        <Override />
        <Product />
        <Releases />
        <CaseStudy />
      </main>
      <footer className="footer">
        <Stack gap={2} align="center">
          <Text size="sm">
            Designed and built by <a href={links.author}>Afshin Haghighatnia</a>. MIT licensed.
          </Text>
          <Text size="sm" tone="muted">
            <a href={links.repo}>Source</a> · <a href={links.docs}>Docs</a> · <a href={links.storybook}>Storybook</a> ·{' '}
            <a href={links.product}>Glaze &amp; Co</a> · Icons by <a href="https://lucide.dev">Lucide</a>
          </Text>
        </Stack>
      </footer>
    </Theme>
  );
}
