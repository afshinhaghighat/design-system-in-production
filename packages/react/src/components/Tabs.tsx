import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import { cx } from '../internal/cx';

interface TabsContextValue {
  baseId: string;
  value: string;
  select: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(component: string): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error(`<${component}> must be used inside <Tabs>`);
  return ctx;
}

const slug = (value: string) => value.replace(/[^a-z0-9_-]/gi, '-');

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
}

/** WAI-ARIA tabs with roving focus and automatic activation. */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { value: controlled, defaultValue, onValueChange, className, ...rest },
  ref,
) {
  const baseId = useId();
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled ?? uncontrolled;
  const select = (next: string) => {
    if (controlled === undefined) setUncontrolled(next);
    onValueChange?.(next);
  };
  return (
    <TabsContext.Provider value={{ baseId, value, select }}>
      <div ref={ref} className={cx('kiln-tabs', className)} {...rest} />
    </TabsContext.Provider>
  );
});

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  /** Required: names the set of tabs for screen readers. */
  'aria-label': string;
  appearance?: 'underline' | 'pill';
}

export const TabList = forwardRef<HTMLDivElement, TabListProps>(function TabList(
  { appearance = 'underline', className, onKeyDown, ...rest },
  ref,
) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])') ?? [],
    );
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    const go = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (go === undefined) return;
    event.preventDefault();
    const target = tabs[(go + tabs.length) % tabs.length];
    target?.focus();
    target?.click();
  };
  return (
    <div
      ref={(node) => {
        listRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      role="tablist"
      className={cx('kiln-tablist', className)}
      data-appearance={appearance}
      onKeyDown={onKey}
      {...rest}
    />
  );
});

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { value, className, onClick, ...rest },
  ref,
) {
  const { baseId, value: current, select } = useTabs('Tab');
  const selected = current === value;
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${baseId}-tab-${slug(value)}`}
      aria-controls={`${baseId}-panel-${slug(value)}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={cx('kiln-tab', className)}
      onClick={(event) => {
        select(value);
        onClick?.(event);
      }}
      {...rest}
    />
  );
});

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(function TabPanel(
  { value, className, ...rest },
  ref,
) {
  const { baseId, value: current } = useTabs('TabPanel');
  return (
    <div
      ref={ref}
      role="tabpanel"
      id={`${baseId}-panel-${slug(value)}`}
      aria-labelledby={`${baseId}-tab-${slug(value)}`}
      hidden={current !== value}
      tabIndex={0}
      className={cx('kiln-tabpanel', className)}
      {...rest}
    />
  );
});
