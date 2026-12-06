import { Badge, Button, Heading, NavBar, Stack, Switch, Text, Theme, type ThemeMode } from '@afshinhaghighat/kiln-react';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { BookingFlow } from './booking/BookingFlow';
import { Catalog } from './catalog/Catalog';
import { ClassArt } from './catalog/ClassArt';
import { holidayFiring } from './product/holidayTheme';

type Route = { page: 'classes' } | { page: 'book'; classId?: string } | { page: 'studio' };

function parse(hash: string): Route {
  const [page, id] = hash.replace(/^#\/?/, '').split('/');
  if (page === 'book') return { page: 'book', classId: id };
  if (page === 'studio') return { page: 'studio' };
  return { page: 'classes' };
}

function useHashRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const onHash = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

const params = new URLSearchParams(window.location.search);

export function App() {
  const route = useHashRoute();
  const [mode, setMode] = useState<ThemeMode>((params.get('mode') as ThemeMode) ?? 'light');
  const [holiday, setHoliday] = useState(params.get('holiday') === '1');

  return (
    <Theme
      mode={mode}
      overrides={holiday ? holidayFiring.light : undefined}
      darkOverrides={holiday ? holidayFiring.dark : undefined}
      className="glaze-app"
      data-holiday={holiday || undefined}
    >
      <a className="glaze-skip" href="#main">
        Skip to content
      </a>
      <NavBar
        brand={
          <a href="#classes" className="glaze-brand">
            <span className="glaze-brand__mark" aria-hidden="true" />
            Glaze &amp; Co
          </a>
        }
        items={[
          { label: 'Classes', href: '#classes', current: route.page === 'classes' },
          { label: 'Book', href: '#book', current: route.page === 'book' },
          { label: 'Studio', href: '#studio', current: route.page === 'studio' },
        ]}
        actions={
          <Stack direction="row" gap={4} align="center" wrap>
            <Switch label="Holiday firing" checked={holiday} onChange={(e) => setHoliday(e.target.checked)} />
            <Button
              size="sm"
              tone="neutral"
              emphasis="soft"
              onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
              aria-pressed={mode === 'dark'}
              leading={mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            >
              {mode === 'dark' ? 'Light' : 'Dark'}
            </Button>
          </Stack>
        }
      />
      <main id="main" className="glaze-main">
        {route.page === 'classes' ? (
          <Stack gap={8}>
            <section className="glaze-hero">
              <Stack gap={4}>
                {holiday ? <Badge tone="accent">Holiday firing · gift vouchers open</Badge> : <Badge tone="accent">Winter term · Dublin 8</Badge>}
                <Heading level={1} size="4xl">
                  Get your hands muddy.
                </Heading>
                <Text size="lg" tone="muted">
                  Small classes on the wheel, at the bench and at the glaze bucket. Six students per teacher, all
                  materials and two firings included.
                </Text>
                <Stack direction="row" gap={3} wrap>
                  <Button onClick={() => (window.location.hash = '#book')}>Book a class</Button>
                  <Button tone="neutral" emphasis="ghost" onClick={() => (window.location.hash = '#studio')}>
                    Visit the studio
                  </Button>
                </Stack>
              </Stack>
              <div className="glaze-hero__art" aria-hidden="true">
                <ClassArt art="mug" />
                <ClassArt art="vase" />
                <ClassArt art="bowl" />
              </div>
            </section>
            <section aria-labelledby="classes-heading">
              <Stack gap={5}>
                <Heading level={2} id="classes-heading">
                  This month&apos;s classes
                </Heading>
                <Catalog onBook={(id) => (window.location.hash = `#book/${id}`)} />
              </Stack>
            </section>
          </Stack>
        ) : null}
        {route.page === 'book' ? (
          <BookingFlow initialClassId={route.classId} onDone={() => (window.location.hash = '#classes')} />
        ) : null}
        {route.page === 'studio' ? (
          <Stack gap={4} className="glaze-studio-page">
            <Heading level={1}>The studio</Heading>
            <Text tone="muted">
              A converted print works off Cork Street with eight wheels, two electric kilns and a raku pit in the yard.
              Open Tuesday to Sunday.
            </Text>
            <Text size="sm" tone="muted">
              Glaze &amp; Co is a fictional studio. It exists to show the Kiln design system working inside a real product.
            </Text>
          </Stack>
        ) : null}
      </main>
      <footer className="glaze-footer">
        <Text size="sm" tone="muted">
          Built with Kiln, a design system by <a href="https://afshin.dev">Afshin Haghighatnia</a>.
        </Text>
      </footer>
    </Theme>
  );
}
