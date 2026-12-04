/**
 * Auto-detect ("Magic"): dato un input, propone le operazioni di decodifica
 * probabili con una SPIEGAZIONE dell'ipotesi. È sempre un'IPOTESI da confermare
 * manualmente: Hexsmith non applica nulla da solo. Le euristiche sono deliberatamente
 * conservative per limitare i falsi positivi, e un input ambiguo produce più
 * ipotesi ordinate per confidenza.
 */
export type Confidence = 'high' | 'medium' | 'low';

export interface Detection {
  /** Operazione suggerita (id del catalogo), applicata solo su conferma. */
  opId: string;
  /** Chiave i18n che spiega perché l'input somiglia a quel formato. */
  reasonKey: string;
  confidence: Confidence;
}

const JWT_RE = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/;
const PERCENT_RE = /%[0-9A-Fa-f]{2}/g; // usata con .match(): il flag /g è corretto
// Le seguenti sono usate con .test(): niente flag /g (evita lo stato di lastIndex).
const HTML_ENTITY_RE = /&(#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]+);/;
const UNICODE_ESCAPE_RE = /\\u(?:[0-9a-fA-F]{4}|\{[0-9a-fA-F]+\})/;
const HEX_RE = /^[0-9a-fA-F]+$/;
const BASE64_STD_RE = /^[A-Za-z0-9+/]+={0,2}$/;

const RANK: Record<Confidence, number> = { high: 0, medium: 1, low: 2 };

/** Decodifica base64url permissiva di un segmento, per fiutare un JWT. */
function looksLikeJwt(input: string): boolean {
  if (!JWT_RE.test(input)) return false;
  const header = input.split('.')[0] ?? '';
  try {
    let b64 = header.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4 !== 0) b64 += '=';
    const json = atob(b64);
    const value: unknown = JSON.parse(json);
    return (
      typeof value === 'object' &&
      value !== null &&
      ('alg' in value || 'typ' in value)
    );
  } catch {
    return false;
  }
}

export function detectFormats(input: string): Detection[] {
  const value = input.trim();
  if (value === '') return [];

  const detections: Detection[] = [];
  const add = (opId: string, reasonKey: string, confidence: Confidence) => {
    if (!detections.some((d) => d.opId === opId)) {
      detections.push({ opId, reasonKey, confidence });
    }
  };

  // JWT: tre segmenti base64url con un header JSON plausibile.
  if (looksLikeJwt(value)) {
    add('jwt-inspect', 'detect.reason.jwt', 'high');
  }

  // Unicode escapes \uXXXX / \u{…}.
  if (UNICODE_ESCAPE_RE.test(value)) {
    add('unicode-unescape', 'detect.reason.unicode', 'high');
  }

  // Percent-encoding: %XX. Più occorrenze → confidenza alta.
  const percentHits = value.match(PERCENT_RE)?.length ?? 0;
  if (percentHits > 0) {
    add('url-decode', 'detect.reason.url', percentHits > 1 ? 'high' : 'medium');
  }

  // Entità HTML: &name; &#NN; &#xNN;.
  if (HTML_ENTITY_RE.test(value)) {
    add('html-decode', 'detect.reason.html', 'medium');
  }

  // Hex puro: solo cifre esadecimali, lunghezza pari ≥ 4.
  if (value.length >= 4 && value.length % 2 === 0 && HEX_RE.test(value)) {
    add('hex-decode', 'detect.reason.hex', 'medium');
  }

  // Base64 standard: alfabeto base64, lunghezza multiplo di 4. Un marcatore forte
  // (`+`/`/`/`=`) rende l'ipotesi affidabile anche su stringhe corte (es. `SGk=`);
  // senza marcatore si richiede una lunghezza ≥ 8 per non confondere parole comuni.
  if (value.length % 4 === 0 && BASE64_STD_RE.test(value)) {
    const strong = /[+/=]/.test(value);
    if (strong) {
      add('base64-decode', 'detect.reason.base64', 'high');
    } else if (value.length >= 8) {
      add('base64-decode', 'detect.reason.base64', 'low');
    }
  }

  return detections.sort((a, b) => RANK[a.confidence] - RANK[b.confidence]);
}
