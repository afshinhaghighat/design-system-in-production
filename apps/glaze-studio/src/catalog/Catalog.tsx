import { Badge, Button, Card, Heading, Stack, Tab, TabList, TabPanel, Tabs, Text } from '@afshinhaghighat/kiln-react';
import { classes, disciplines, formatDuration, formatPrice, type StudioClass } from '../data/classes';
import { ClassArt } from './ClassArt';

function spotsBadge(c: StudioClass) {
  const open = c.sessions.reduce((n, s) => n + s.spotsLeft, 0);
  if (open === 0) return <Badge tone="danger">Fully booked</Badge>;
  if (open <= 3) return <Badge tone="warning">{open} spots left</Badge>;
  return <Badge tone="success">{open} spots open</Badge>;
}

function ClassCard({ item, onBook }: { item: StudioClass; onBook: (id: string) => void }) {
  return (
    <Card as="article" appearance="outline" padding="none" interactive className="glaze-class">
      <div className="glaze-class__art" data-discipline={item.discipline}>
        <ClassArt art={item.art} />
      </div>
      <Stack gap={3} className="glaze-class__body">
        <Stack direction="row" gap={2} wrap>
          <Badge tone="accent">{item.level}</Badge>
          {spotsBadge(item)}
        </Stack>
        <Heading level={3} size="xl">
          {item.title}
        </Heading>
        <Text size="sm" tone="muted">
          {item.blurb}
        </Text>
        <Stack direction="row" justify="between" align="center" className="glaze-class__footer">
          <Text size="sm">
            <strong>{formatPrice(item.priceEur)}</strong> · {formatDuration(item.durationMinutes)} · {item.teacher}
          </Text>
          <Button size="sm" emphasis="soft" onClick={() => onBook(item.id)} aria-label={`Book ${item.title}`}>
            Book
          </Button>
        </Stack>
      </Stack>
    </Card>
  );
}

export function Catalog({ onBook }: { onBook: (classId: string) => void }) {
  return (
    <Tabs defaultValue="all">
      <TabList aria-label="Filter classes by discipline" appearance="pill">
        {disciplines.map((d) => (
          <Tab key={d.value} value={d.value}>
            {d.label}
          </Tab>
        ))}
      </TabList>
      {disciplines.map((d) => (
        <TabPanel key={d.value} value={d.value} aria-live="polite">
          <div className="glaze-grid">
            {classes
              .filter((c) => d.value === 'all' || c.discipline === d.value)
              .map((c) => (
                <ClassCard key={c.id} item={c} onBook={onBook} />
              ))}
          </div>
        </TabPanel>
      ))}
    </Tabs>
  );
}
