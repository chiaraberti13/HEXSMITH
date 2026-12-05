import { useRef, type KeyboardEvent } from 'react';

export interface SubTabItem {
  id: string;
  label: string;
}

interface SubTabsProps {
  label: string;
  items: readonly SubTabItem[];
  current: string;
  onSelect: (id: string) => void;
}

/**
 * Seconda riga di schede dentro una sezione (es. gli strumenti di Strumenti): stesso
 * contratto ARIA delle schede principali (frecce, Home, End, tabindex a rotazione) e
 * pannello collegato `wf-subpanel-<id>` (vedi `SubPanel`).
 */
export function SubTabs({ label, items, current, onSelect }: SubTabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % items.length;
        break;
      case 'ArrowLeft':
        next = (index + items.length - 1) % items.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = items.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = items[next];
    if (!target) return;
    onSelect(target.id);
    refs.current[next]?.focus();
  }

  return (
    <div className="ds-subtabs wf-subtabs" role="tablist" aria-label={label}>
      {items.map((item, index) => {
        const selected = item.id === current;
        return (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            id={`wf-subtab-${item.id}`}
            type="button"
            role="tab"
            className="ds-subtab"
            aria-selected={selected}
            aria-controls={`wf-subpanel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function SubPanel({
  id,
  hidden,
  children,
}: {
  id: string;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      id={`wf-subpanel-${id}`}
      role="tabpanel"
      aria-labelledby={`wf-subtab-${id}`}
      tabIndex={0}
      hidden={hidden}
      className="wf-subpanel"
    >
      {children}
    </div>
  );
}
