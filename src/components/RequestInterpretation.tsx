import { translate, type Lang } from '../i18n/index.ts';

/**
 * Diagramma "interpretazione della richiesta" (roadmap §B), reso come SVG inline
 * accessibile e bilingue — niente dipendenze di runtime né asset di terze parti.
 * Mostra come un proxy possa riscrivere il percorso (/help → /guida), per cui
 * proxy e applicazione vedono risorse diverse: il punto didattico accanto allo
 * strumento di ispezione HTTP. I colori seguono i token del tema (chiaro/scuro).
 */
interface Props {
  lang: Lang;
}

export function RequestInterpretation({ lang }: Props) {
  const t = (key: string) => translate(lang, key);
  const titleId = 'wf-reqint-title';
  const descId = 'wf-reqint-desc';

  const boxes = [
    { y: 8, key: 'diagram.reqint.node.request' },
    { y: 66, key: 'diagram.reqint.node.proxy' },
    { y: 124, key: 'diagram.reqint.node.app' },
    { y: 182, key: 'diagram.reqint.node.served' },
  ];

  return (
    <section className="wf-diagram" aria-labelledby={titleId}>
      <h3 id={titleId} className="wf-diagram__title">
        {t('diagram.reqint.title')}
      </h3>
      <svg
        className="wf-diagram__svg"
        viewBox="0 0 320 240"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <desc id={descId}>{t('diagram.reqint.desc')}</desc>
        <defs>
          <marker
            id="wf-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" className="wf-diagram__arrowhead" />
          </marker>
        </defs>

        {boxes.map((box, index) => (
          <g key={box.key}>
            <rect
              className="wf-diagram__box"
              x="20"
              y={box.y}
              width="280"
              height="40"
              rx="8"
            />
            <text className="wf-diagram__text" x="160" y={box.y + 24}>
              {t(box.key)}
            </text>
            {index < boxes.length - 1 && (
              <line
                className="wf-diagram__edge"
                x1="160"
                y1={box.y + 40}
                x2="160"
                y2={box.y + 58}
                markerEnd="url(#wf-arrow)"
              />
            )}
          </g>
        ))}
      </svg>
      <p className="wf-diagram__caption">{t('diagram.reqint.caption')}</p>
    </section>
  );
}
