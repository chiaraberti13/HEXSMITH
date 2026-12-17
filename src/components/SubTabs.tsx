import { useRef, type KeyboardEvent } from 'react';

export interface SubTabItem {
  id: string;
  label: string;
}

export interface SubTabGroup {
  /** Identificatore del gruppo (usato per l'id dell'etichetta). */
  id: string;
  /** Etichetta visibile del gruppo (intestazione). */
  label: string;
  items: readonly SubTabItem[];
}

interface SubTabsProps {
  label: string;
  /** Elenco piatto di schede (modalità non raggruppata). */
  items?: readonly SubTabItem[];
  /** Schede raggruppate per tema: ogni gruppo è una tablist con intestazione. */
  groups?: readonly SubTabGroup[];
  current: string;
  onSelect: (id: string) => void;
}

interface SubTabListProps {
  items: readonly SubTabItem[];
  current: string;
  onSelect: (id: string) => void;
  /** Nome accessibile: `aria-label` esplicito… */
  label?: string;
  /** …oppure riferimento a un'intestazione visibile. */
  labelledBy?: string;
}

/**
 * Una singola tablist di sotto-schede: contratto ARIA delle schede principali
 * (frecce, Home, End, tabindex a rotazione) e pannello collegato
 * `wf-subpanel-<id>` (vedi `SubPanel`). Se nessuna scheda del gruppo è quella
 * attiva, la prima resta raggiungibile da tastiera (tabindex 0).
 */
function SubTabList({
  items,
  current,
  onSelect,
  label,
  labelledBy,
}: SubTabListProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasSelected = items.some((item) => item.id === current);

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
    <div
      className="ds-subtabs wf-subtabs"
      role="tablist"
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
    >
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
            tabIndex={selected || (!hasSelected && index === 0) ? 0 : -1}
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

/**
 * Seconda riga di schede dentro una sezione. In modalità piatta (`items`) è una
 * sola tablist (es. gli strumenti di Strumenti). In modalità raggruppata
 * (`groups`) ogni gruppo tematico è una tablist autonoma con intestazione
 * visibile, così il sottomenu resta gerarchizzato anche con molte voci.
 */
export function SubTabs({
  label,
  items,
  groups,
  current,
  onSelect,
}: SubTabsProps) {
  if (groups) {
    return (
      <div className="wf-labnav" role="group" aria-label={label}>
        {groups.map((group) => {
          if (group.items.length === 0) return null;
          const headingId = `wf-subtabs-${group.id}`;
          return (
            <div className="wf-labnav__group" key={group.id}>
              <p className="wf-labnav__label" id={headingId}>
                {group.label}
              </p>
              <SubTabList
                items={group.items}
                current={current}
                onSelect={onSelect}
                labelledBy={headingId}
              />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <SubTabList
      items={items ?? []}
      current={current}
      onSelect={onSelect}
      label={label}
    />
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
