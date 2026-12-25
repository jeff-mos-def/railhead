import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import * as fontkit from "fontkit";
import sharp from "sharp";
import { SHARE_CARD, SITE } from "@consts";

// Draws the picture that LinkedIn and other sites show when a page is shared.
// The text is turned into shapes using the site's own fonts, so the result does
// not depend on which fonts the build machine has.

const { WIDTH, HEIGHT } = SHARE_CARD;

// Dark theme colors from global.css
const PAPER = "#0e141d";
const INK = "#edf1f6";
const TEXT = "#bac4d1";
const MUTED = "#8b98aa";
const ACCENT = "#7c98ff";

const TEXT_LEFT = 160;
const TEXT_RIGHT = WIDTH - 72;
const TEXT_WIDTH = TEXT_RIGHT - TEXT_LEFT;

const TITLE_SIZES = [96, 78, 64, 54, 46];
const TITLE_LINE_HEIGHT = 1.04;
const MAX_TITLE_LINES = 3;
const DESCRIPTION_SIZE = 36;
const DESCRIPTION_LINE_HEIGHT = 1.35;
const DESCRIPTION_GAP = 30;
// The title and description are centered on this height and may not grow past the maximum
const BLOCK_CENTER = 246;
const BLOCK_MAX_HEIGHT = 400;

const require = createRequire(join(process.cwd(), "package.json"));

function loadFont(file: string, settings: Record<string, number>) {
  const font = fontkit.create(
    readFileSync(require.resolve(`@fontsource-variable/${file}`)),
  );
  if (!("getVariation" in font)) throw new Error(`${file} is not a single font`);
  return font.getVariation(settings);
}

const ARCHIVO = "archivo/files/archivo-latin-wdth-normal.woff2";
const SOURCE_SERIF = "source-serif-4/files/source-serif-4-latin-wght-normal.woff2";

const titleFont = loadFont(ARCHIVO, { wdth: 118, wght: 780 });
const nameFont = loadFont(ARCHIVO, { wdth: 118, wght: 760 });
const siteFont = loadFont(ARCHIVO, { wdth: 100, wght: 400 });
const descriptionFont = loadFont(SOURCE_SERIF, { wght: 400 });

type Font = typeof titleFont;
// Spacing is a fraction of the font size, like em in CSS
type Style = { font: Font; size: number; spacing?: number; color: string };

/** Drop anything the font cannot draw, such as emoji, instead of printing empty boxes. */
function drawable(text: string, font: Font) {
  return [...text]
    .filter((char) => font.hasGlyphForCodePoint(char.codePointAt(0)!))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function layout(text: string, { font, size, spacing = 0 }: Style) {
  const scale = size / font.unitsPerEm;
  const run = font.layout(text);
  let x = 0;
  const shapes = run.glyphs.map((glyph, i) => {
    const position = run.positions[i];
    const shape = {
      path: glyph.path.toSVG(),
      x: x + position.xOffset * scale,
      y: position.yOffset * scale,
    };
    x += position.xAdvance * scale + spacing * size;
    return shape;
  });
  return { shapes, scale, width: x - spacing * size };
}

function drawLine(text: string, style: Style, left: number, baseline: number) {
  const { shapes, scale } = layout(text, style);
  const paths = shapes
    .filter(({ path }) => path)
    .map(
      ({ path, x, y }) =>
        `<path transform="translate(${(left + x).toFixed(2)} ${(baseline - y).toFixed(2)}) scale(${scale} ${-scale})" d="${path}"/>`,
    );
  return `<g fill="${style.color}">${paths.join("")}</g>`;
}

/** Fewest lines the text fits on, filling each line before starting the next. */
function countLines(words: string[], style: Style) {
  let lines = 0;
  let line = "";
  for (const word of words) {
    const joined = line ? `${line} ${word}` : word;
    if (line && layout(joined, style).width <= TEXT_WIDTH) {
      line = joined;
    } else {
      line = word;
      lines++;
    }
  }
  return lines;
}

/**
 * Split the text into as few lines as it needs, choosing the breaks that leave the
 * lines about even, so no word sits alone. Prefers to break after punctuation and
 * avoids starting a line with a dash.
 */
function balance(text: string, style: Style) {
  const words = text.split(" ");

  const cost = (start: number, end: number) => {
    const width = layout(words.slice(start, end).join(" "), style).width / TEXT_WIDTH;
    if (width > 1 && end - start > 1) return Infinity;
    const endsWell = end < words.length && /[,.:;?!]$/.test(words[end - 1]);
    const startsBadly = start > 0 && /^[-\u2013\u2014]/.test(words[start]);
    return width ** 2 - (endsWell ? 0.1 : 0) + (startsBadly ? 0.3 : 0);
  };

  // best[i] is the cheapest way to set the first i words on the lines so far
  type Split = { cost: number; lines: string[] };
  let best: Split[] = words.map(() => ({ cost: Infinity, lines: [] }));
  best = [{ cost: 0, lines: [] }, ...best];
  for (let line = countLines(words, style); line > 0; line--) {
    best = best.map((_, end) => {
      let choice: Split = { cost: Infinity, lines: [] };
      for (let start = 0; start < end; start++) {
        if (best[start].cost === Infinity) continue;
        const total = best[start].cost + cost(start, end);
        if (total < choice.cost) {
          choice = {
            cost: total,
            lines: [...best[start].lines, words.slice(start, end).join(" ")],
          };
        }
      }
      return choice;
    });
  }
  return best[words.length].lines;
}

function drawBlock(lines: string[], style: Style, top: number, lineHeight: number) {
  const { font, size } = style;
  const scale = size / font.unitsPerEm;
  const boxHeight = size * lineHeight;
  // Center the letters in each line the way a browser does
  const ascent = font.ascent * scale;
  const descent = -font.descent * scale;
  const baseline = (boxHeight - (ascent + descent)) / 2 + ascent;
  return lines
    .map((line, i) => drawLine(line, style, TEXT_LEFT, top + i * boxHeight + baseline))
    .join("");
}

function fitTitle(title: string, descriptionHeight: number) {
  const options = TITLE_SIZES.map((size) => {
    const style: Style = { font: titleFont, size, spacing: -0.02, color: INK };
    const lines = balance(title, style);
    return { style, lines, height: lines.length * size * TITLE_LINE_HEIGHT };
  });
  return (
    options.find(
      ({ style, lines, height }) =>
        lines.length <= MAX_TITLE_LINES &&
        lines.every((line) => layout(line, style).width <= TEXT_WIDTH) &&
        height + descriptionHeight <= BLOCK_MAX_HEIGHT,
    ) ?? options.at(-1)!
  );
}

type Card = { title: string; description: string };

export async function renderShareCard({ title, description }: Card) {
  const descriptionStyle: Style = {
    font: descriptionFont,
    size: DESCRIPTION_SIZE,
    color: TEXT,
  };
  const descriptionLines = balance(
    drawable(description, descriptionFont),
    descriptionStyle,
  );
  const descriptionHeight =
    DESCRIPTION_GAP +
    descriptionLines.length * DESCRIPTION_SIZE * DESCRIPTION_LINE_HEIGHT;

  const heading = fitTitle(drawable(title, titleFont), descriptionHeight);
  const top = BLOCK_CENTER - (heading.height + descriptionHeight) / 2;

  const nameStyle: Style = { font: nameFont, size: 34, spacing: -0.015, color: INK };
  const siteStyle: Style = { font: siteFont, size: 26, color: MUTED };
  const domain = "jeffcamacho.com";

  // The general card already has the name as its title, so the address takes its place
  const footer =
    title === SITE.TITLE
      ? drawLine(domain, nameStyle, TEXT_LEFT, 543)
      : drawLine(SITE.TITLE, nameStyle, TEXT_LEFT, 543) +
        drawLine(domain, siteStyle, TEXT_RIGHT - layout(domain, siteStyle).width, 540);

  // The line and ring are the last stop on the home page's career line
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <rect width="100%" height="100%" fill="${PAPER}"/>
    <rect x="84" width="10" height="520" fill="${ACCENT}"/>
    <circle cx="89" cy="531" r="16" fill="${PAPER}" stroke="${ACCENT}" stroke-width="10"/>
    ${drawBlock(heading.lines, heading.style, top, TITLE_LINE_HEIGHT)}
    ${drawBlock(descriptionLines, descriptionStyle, top + heading.height + DESCRIPTION_GAP, DESCRIPTION_LINE_HEIGHT)}
    ${footer}
  </svg>`;

  return sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
}
