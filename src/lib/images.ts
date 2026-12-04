/**
 * Product pictures. The site no longer uses any AI-generated artwork:
 *  - Clothes show a clean flat mock-up in the chosen colour until a real photo is uploaded in the admin panel.
 *  - Everything else shows a plain neutral tile until a real photo is uploaded.
 * Once a product has a photo (uploaded in the admin panel), that photo is always shown instead.
 */

export type GarmentKind = "tshirt" | "sweatshirt" | "hoodie";

export const COLOR_HEX: Record<string, string> = {
  white: "#f9fafb",
  black: "#111827",
  blue: "#2563eb",
  grey: "#9ca3af",
  gray: "#9ca3af",
  navy: "#1e3a8a",
  red: "#dc2626",
  green: "#16a34a",
  yellow: "#facc15",
  orange: "#f97316",
  pink: "#ec4899",
  purple: "#7c3aed",
  brown: "#78350f",
  wine: "#7f1d1d",
  maroon: "#7f1d1d",
};

export const hexForColor = (name: string, fallback = "#9ca3af") => COLOR_HEX[name.trim().toLowerCase()] ?? fallback;

export const garmentKind = (name: string): GarmentKind | null => {
  if (/hoodie/i.test(name)) return "hoodie";
  if (/sweatshirt|sweater/i.test(name)) return "sweatshirt";
  if (/t-?shirt|\btee\b/i.test(name)) return "tshirt";
  return null;
};

const svgUri = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Mix a hex colour towards black (amount < 0) or white (amount > 0). */
const shade = (hex: string, amount: number) => {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount);
  const r = mix((n >> 16) & 255), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};
const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

const cache = new Map<string, string>();

export function garmentImage(kind: GarmentKind, hex: string): string {
  const key = `${kind}|${hex}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const dark = luminance(hex) < 0.35;
  const line = dark ? shade(hex, 0.28) : shade(hex, -0.22);
  const rib = dark ? shade(hex, 0.12) : shade(hex, -0.1);
  const inner = shade(hex, dark ? -0.4 : -0.45);

  const body: Record<GarmentKind, string> = {
    tshirt: `
      <path d="M142 62 L98 80 L40 134 L80 176 L110 152 L110 350 L290 350 L290 152 L320 176 L360 134 L302 80 L258 62 Q200 100 142 62 Z" fill="${hex}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M142 62 Q200 112 258 62" fill="none" stroke="${rib}" stroke-width="9" stroke-linecap="round"/>`,
    sweatshirt: `
      <path d="M142 62 L98 82 L52 190 L48 318 L92 326 L108 214 L108 338 L292 338 L292 214 L308 326 L352 318 L348 190 L302 82 L258 62 Q200 104 142 62 Z" fill="${hex}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M49 298 L93 308 L92 327 L48 318 Z M351 298 L307 308 L308 327 L352 318 Z" fill="${rib}" stroke="${line}" stroke-width="2"/>
      <rect x="108" y="322" width="184" height="18" rx="4" fill="${rib}" stroke="${line}" stroke-width="2"/>
      <path d="M142 62 Q200 112 258 62" fill="none" stroke="${rib}" stroke-width="10" stroke-linecap="round"/>`,
    hoodie: `
      <path d="M138 72 Q126 12 200 10 Q274 12 262 72 Q200 114 138 72 Z" fill="${rib}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M142 62 L98 82 L52 190 L48 318 L92 326 L108 214 L108 338 L292 338 L292 214 L308 326 L352 318 L348 190 L302 82 L258 62 Q200 104 142 62 Z" fill="${hex}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M158 68 Q200 100 242 68 Q238 36 200 34 Q162 36 158 68 Z" fill="${inner}"/>
      <path d="M49 298 L93 308 L92 327 L48 318 Z M351 298 L307 308 L308 327 L352 318 Z" fill="${rib}" stroke="${line}" stroke-width="2"/>
      <rect x="108" y="322" width="184" height="18" rx="4" fill="${rib}" stroke="${line}" stroke-width="2"/>
      <path d="M126 236 L274 236 L290 322 L110 322 Z" fill="none" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M184 98 L180 160 M216 98 L220 160" stroke="${dark ? "#e5e7eb" : "#ffffff"}" stroke-width="5" stroke-linecap="round" opacity=".9"/>`,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs><linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
    <rect width="400" height="400" fill="#eef1f5"/>
    <ellipse cx="200" cy="372" rx="132" ry="9" fill="#0f172a" opacity=".08"/>
    <g>${body[kind]}</g>
    <rect x="40" y="10" width="320" height="340" fill="url(#s)" opacity=".7" style="mix-blend-mode:soft-light"/>
  </svg>`;
  const uri = svgUri(svg);
  cache.set(key, uri);
  return uri;
}

const TONES: [string, string][] = [
  ["#334155", "#0f172a"],
  ["#475569", "#1e293b"],
  ["#1e40af", "#172554"],
  ["#0f766e", "#134e4a"],
  ["#6d28d9", "#3b0764"],
  ["#9a3412", "#431407"],
];

/** A plain neutral tile with the product name. Used until a real photo is uploaded. */
export function placeholderImage(label: string, note = ""): string {
  const key = `tile|${label}|${note}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const tone = TONES[[...label].reduce((a, c) => a + c.charCodeAt(0), 0) % TONES.length];
  const words = label.split(/\s+/);
  const lines: string[] = [];
  for (const w of words) {
    const last = lines[lines.length - 1];
    if (last && (last + " " + w).length <= 16) lines[lines.length - 1] = last + " " + w;
    else lines.push(w);
  }
  const shown = lines.slice(0, 3);
  const y0 = 200 - (shown.length - 1) * 21;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tone[0]}"/><stop offset="1" stop-color="${tone[1]}"/></linearGradient></defs>
    <rect width="400" height="400" fill="url(#g)"/>
    ${shown.map((l, i) => `<text x="200" y="${y0 + i * 42}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#fff">${esc(l)}</text>`).join("")}
    ${note ? `<text x="200" y="${y0 + shown.length * 42 + 14}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#fff" opacity=".7">${esc(note)}</text>` : ""}
  </svg>`;
  const uri = svgUri(svg);
  cache.set(key, uri);
  return uri;
}

/**
 * The picture to show for a product.
 * A real photo (set in the admin panel) always wins; otherwise a clothing mock-up in the chosen colour, or a neutral tile.
 */
export function productImage(p: { name: string; image?: string | null }, colorHex?: string): string {
  if (p.image) return p.image;
  const kind = garmentKind(p.name);
  if (kind) return garmentImage(kind, colorHex || COLOR_HEX.white);
  return placeholderImage(p.name);
}

/** A text-free tone tile (the caller already shows a title over it). */
export function plainTile(seed: string): string {
  const key = `plain|${seed}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const tone = TONES[[...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % TONES.length];
  const uri = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tone[0]}"/><stop offset="1" stop-color="${tone[1]}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/></svg>`);
  cache.set(key, uri);
  return uri;
}
