/**
 * The `## ` sections of a markdown file an agent writes, and the code blocks in
 * it. A `## ` line inside a code block is text, not a heading.
 *
 * The one reader for the files the app MOVES text out of by section (memory.md,
 * handoff.md): two readers that disagree on where a section ends can move a
 * line one of them promised to keep. It knows nothing about regions or tasks; a
 * caller filters the spans it gets. Line numbers index the array the caller
 * split, so an edit by line leaves every other byte alone.
 *
 * A `## ` line at the margin ends every list and quote, so only a code or HTML
 * block at the margin can hide one: the reader follows blocks and the list items
 * they stand in, and nothing else. Where readers of markdown differ, or the
 * author may have meant something else, it reports the line, and a caller that
 * moves text leaves the file as it is.
 */

/** Lines of the file from `start` up to, not including, `end`. */
export interface LineSpan { readonly start: number; readonly end: number }

/** A section: `start` is its heading line, `end` the next heading or the end
 *  of the file. */
export interface SectionSpan extends LineSpan { readonly heading: string }

/** Lines of code, in file order: a fenced block, or a line that is code by its
 *  indent. */
export interface BlockSpan extends LineSpan { readonly kind: 'fence' | 'indented' }

/** Why a line may be read in more than one way: a code fence, an HTML tag or
 *  comment, a \r with no \n after it, or lists nested too deep to follow. */
export type DoubtCause = 'fence' | 'html' | 'carriage-return' | 'depth';

/** A line that may be read in more than one way. */
export interface Doubt { readonly line: number; readonly cause: DoubtCause }

/** Sorts doubts by where they stand in the file. */
export const byLine = (a: Doubt, b: Doubt): number => a.line - b.line;

export interface MarkdownScan {
  readonly sections: readonly SectionSpan[];
  /** None crosses the edge of a section. */
  readonly blocks: readonly BlockSpan[];
  /** What must leave or stay whole: each fenced block, with the start of the
   *  list item it is in when no other list stands between the two. */
  readonly units: readonly LineSpan[];
  /** HTML blocks that an end mark closes on a later line, such as a comment. */
  readonly html: readonly LineSpan[];
  /** Lines that may be read in more than one way, such as a fence that its list
   *  item ends (a `## ` line at the margin does that), a fence under a list item
   *  readers indent differently, an HTML block with a `## ` line or a fence in
   *  it, or a lone \r. */
  readonly doubts: readonly Doubt[];
  /** Fences that never close, read as text: one would hide every heading below
   *  it. With an earlier block in the file, the stray fence may as well belong
   *  to that one. */
  readonly strays: readonly number[];
}

// A line can be megabytes long (pasted data). V8 runs out of stack on a pattern
// that repeats a group over one, so no pattern here does: see skipRun().

/** A section heading, at the margin. Any space counts, a full-width one too, as
 *  everywhere else the app splits these files. */
const HEADING = /^##\s/;
const ANY_HEADING = /^#{1,6}(?:[ \t]|$)/;
const FENCE = /^(?:(`{3,})[^`]*|(~{3,})[^]*)$/;
const CLOSING_FENCE = /^(`{3,}|~{3,})[ \t]*$/;
/** The line under a paragraph that makes it a heading. */
const HEADING_UNDERLINE = /^(?:=+|-+)[ \t]*$/;
const ITEM = /^(?:[-*+]|(\d{1,9})([.)]))(?=[ \t]|$)/;
const BULLET = /^[-*+][ \t]+/;
// One mark each, read in a run by skipRun().
const LIST_MARK = /(?:[-*+]|\d{1,9}[.)])[ \t]+/y;
const QUOTE_MARK = /(?:>|(?:[-*+]|\d{1,9}[.)])(?=[ \t]|$))[ \t]*/y;

/** How an HTML block starts and what ends it; null is a blank line. Only a space
 *  or a tab parts a tag from its attributes: any other space is text. */
const HTML: ReadonlyArray<readonly [RegExp, RegExp | null]> = [
  [/^<!--/, /-->/],
  [/^<(?:script|pre|style|textarea)(?=[ \t>]|$)/i, /<\/(?:script|pre|style|textarea)>/i],
  [/^<\?/, /\?>/],
  [/^<!\[CDATA\[/, /\]\]>/],
  [/^<![a-z]/i, />/],
  [/^<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|search|section|source|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?=[ \t]|\/?>|$)/i, null]
];
const CLOSING_TAG = /^<\/[a-z][a-z0-9-]*[ \t]*>[ \t]*$/i;
const TAG_NAME = /^<[a-z][a-z0-9-]*/i;
const TAG_ATTRIBUTE = /[ \t]+[a-z_:][\w.:-]*(?:[ \t]*=[ \t]*(?:[^ \t"'=<>`]+|'[^']*'|"[^"]*"))?/iy;
const TAG_END = /[ \t]*\/?>[ \t]*$/y;

/** Lists nested past any real note. */
export const MAX_LIST_DEPTH = 20;
/** Columns to the next tab stop, and the indent that makes a line code. */
const TAB_WIDTH = 4;
const CODE_INDENT = 4;
/** The paragraph depth of a paragraph in a quote. */
const IN_QUOTE = -1;

/** Where the run of `mark`, a sticky pattern, that starts at `at` ends. */
function skipRun(text: string, mark: RegExp, at = 0): number {
  for (;;) {
    mark.lastIndex = at;
    if (!mark.test(text)) return at;
    at = mark.lastIndex;
  }
}

/** A thematic break: three or more of one of - _ *, spaces between or not. */
function isRule(text: string): boolean {
  const mark = text[0];
  if (mark !== '-' && mark !== '_' && mark !== '*') return false;
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === mark) count += 1;
    else if (text[i] !== ' ' && text[i] !== '\t') return false;
  }
  return count >= 3;
}

/** Any other tag alone on its line starts an HTML block too, but not inside a
 *  paragraph. */
function isLoneTag(text: string): boolean {
  if (CLOSING_TAG.test(text)) return true;
  const name = TAG_NAME.exec(text);
  if (!name) return false;
  TAG_END.lastIndex = skipRun(text, TAG_ATTRIBUTE, name[0].length);
  return TAG_END.test(text);
}

/** Is this line a section heading, if no block hides it? */
export function isHeadingLine(line: string): boolean {
  return HEADING.test(line);
}

/** A line as it reads: no byte order mark, no \r of a CRLF file. */
function stripBomAndCr(line: string, i: number): string {
  return line.slice(i === 0 && line[0] === '\uFEFF' ? 1 : 0, line.endsWith('\r') ? -1 : undefined);
}

/** The first character from `at` on that is no space or tab, and its column. */
function textAt(line: string, at = 0, col = 0): { at: number; col: number } {
  for (; line[at] === ' ' || line[at] === '\t'; at++) col += line[at] === '\t' ? TAB_WIDTH - (col % TAB_WIDTH) : 1;
  return { at, col };
}

/** A list item: its first line, the column its text starts at, the delimiter
 *  after its number ("" for a bullet), whether it has held a list yet, and
 *  whether some readers see no item here or indent its text differently. */
interface Item { start: number; col: number; delimiter: string; hasList: boolean; uneven: boolean }

/** An HTML block: its first line, what ends it (null is a blank line), the column
 *  of its list item, and whether some readers stay in it after that item ends:
 *  down to the next blank line, or past it to the end of the block. */
interface OpenHtml { start: number; end: RegExp | null; col: number; comment: boolean; outlivesItem: boolean; outlivesBlank: boolean }

export function scanSections(raw: string[]): MarkdownScan {
  const lines = raw.map(stripBomAndCr);
  /** Where the text of each line starts. */
  const starts = lines.map((line) => textAt(line));
  const heads: number[] = [];
  const blocks: BlockSpan[] = [];
  const units: Array<{ start: number; end: number }> = [];
  const htmlBlocks: LineSpan[] = [];
  const doubts = new Map<number, DoubtCause>();
  const addDoubt = (line: number, cause: DoubtCause): void => { if (!doubts.has(line)) doubts.set(line, cause); };
  const strays: number[] = [];
  /** The list items this line may be in, the outermost first. */
  const items: Item[] = [];
  /** How many items the open paragraph is in, IN_QUOTE, or null when none is
   *  open. */
  let paragraphDepth: number | null = null;
  /** The HTML block this line may be in. */
  let html: OpenHtml | null = null;
  /** An item that readers indent the lines below differently stands above: one
   *  with no text, or a number other than 1 with no blank line above it and no
   *  item of the same list. */
  let unevenIndent = false;
  /** The line above is a list item with no text. */
  let emptyItem = false;
  /** The line above is blank or a heading. */
  let afterBreak = true;
  /** The last line with text is code by its indent: some readers take a number
   *  other than 1 below it for text, a blank line between or not. */
  let codeAbove = false;
  /** Some readers are still in an HTML block here, down to the next blank line:
   *  a list item ended it, or a lone tag stands where text may go on. */
  let maybeInHtml = false;
  /** The HTML block some readers are still in, past blank lines. */
  let lingering: OpenHtml | null = null;
  /** The shortest fence found to have no closer, by its character and column:
   *  no later one as long has one either, so the lines are not read again. */
  const noCloser = new Map<string, number>();

  /** The line after the fenced block that opens at `i` with `mark`, in an item
   *  whose text starts at `col`. */
  const fenceEnd = (i: number, mark: string, col: number): { end: number; closed: boolean } | null => {
    const key = `${mark[0]}${col}`;
    if (mark.length >= (noCloser.get(key) ?? Infinity)) return null;
    for (let k = i + 1; k < lines.length; k++) {
      const start = starts[k];
      if (start.at === lines[k].length) continue;
      if (start.col < col) return { end: k, closed: false };
      if (lines[k][start.at] !== mark[0] || start.col - col >= CODE_INDENT) continue;
      const closer = CLOSING_FENCE.exec(lines[k].slice(start.at));
      if (closer && closer[1].length >= mark.length) return { end: k + 1, closed: true };
    }
    noCloser.set(key, mark.length);
    return null;
  };

  // Other readers end a line at a lone \r, and here it is part of one. In a code
  // block too: the rest of the line may close the block.
  lines.forEach((line, i) => { if (line.includes('\r')) addDoubt(i, 'carriage-return'); });

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let { at, col } = starts[i];
    if (at === line.length) {
      paragraphDepth = null;
      maybeInHtml = false;
      if (html && !html.end) html = null;
      if (emptyItem) items.pop(); else unevenIndent = false;
      emptyItem = false;
      afterBreak = true;
      continue;
    }
    if (lingering) {
      maybeInHtml = true;
      if (lingering.end?.test(line)) lingering = null;
    }
    emptyItem = false;
    const wasAfterBreak = afterBreak;
    afterBreak = false;
    const wasCodeAbove = codeAbove;
    codeAbove = false;
    if (html && col >= html.col) {
      const text: string = line.slice(at);
      if (HEADING.test(line) || (!html.comment && FENCE.test(text.replace(BULLET, '')))) addDoubt(html.start, 'html');
      if (html.end?.test(text)) {
        htmlBlocks.push({ start: html.start, end: i + 1 });
        html = null;
      }
      continue;
    }
    const wasHtml = html !== null;
    if (html?.outlivesItem) maybeInHtml = true;
    if (html?.outlivesBlank && !html.end?.test(line)) lingering = html;
    html = null;

    // The items this line is indented under. The rest end here, unless the line
    // only goes on with the text of a paragraph.
    let depth = items.length;
    while (depth > 0 && items[depth - 1].col > col) depth -= 1;
    const ended = items.slice(depth);
    let continuedDepth: number | null = paragraphDepth;
    for (;;) {
      const text: string = line.slice(at);
      const itemCol = depth ? items[depth - 1].col : 0;
      const marker = ITEM.exec(text);
      if (col - itemCol >= CODE_INDENT) {
        if (continuedDepth !== null) break;
        items.length = depth;
        blocks.push({ start: i, end: i + 1, kind: 'indented' });
        codeAbove = true;
        break;
      }
      const heading = HEADING.test(line);
      if (heading || ANY_HEADING.test(text) || isRule(text) || (continuedDepth === depth && HEADING_UNDERLINE.test(text))) {
        items.length = depth;
        paragraphDepth = null;
        if (heading) {
          if (maybeInHtml) addDoubt(i, 'html');
          heads.push(i);
          unevenIndent = maybeInHtml = false;
          lingering = null;
          afterBreak = true;
        }
        break;
      }
      const fence = FENCE.exec(text);
      if (fence) {
        if (unevenIndent || maybeInHtml) addDoubt(i, maybeInHtml ? 'html' : 'fence');
        const block = fenceEnd(i, fence[1] ?? fence[2], itemCol);
        if (block) {
          items.length = depth;
          paragraphDepth = null;
          if (!block.closed) addDoubt(i, 'fence');
          blocks.push({ start: i, end: block.end, kind: 'fence' });
          const item = items[depth - 1];
          const start = item && !item.hasList ? item.start : i;
          const before = units[units.length - 1];
          if (before && start < before.end) before.end = block.end;
          else units.push({ start, end: block.end });
          i = block.end - 1;
          break;
        }
        strays.push(i);
      }
      const loneTag = isLoneTag(text);
      const tag = HTML.find(([start]) => start.test(text));
      if (tag || (loneTag && continuedDepth === null)) {
        const end: RegExp | null = tag?.[1] ?? null;
        items.length = depth;
        paragraphDepth = null;
        const inUneven = items.some((item) => item.uneven);
        if (!end?.test(text)) {
          html = { start: i, end, col: itemCol, comment: text.startsWith('<!--'), outlivesItem: unevenIndent || inUneven || end !== null, outlivesBlank: inUneven && end !== null };
        }
        break;
      }
      if (marker) {
        const next = textAt(line, at + marker[0].length, col + marker[0].length);
        const blank = next.at === line.length;
        const notFromOne = marker[1] !== undefined && Number(marker[1]) !== 1;
        const uneven = blank || (notFromOne && !wasAfterBreak && !ended.some((item) => item.delimiter === marker[2]));
        if (uneven) {
          unevenIndent = true;
          maybeInHtml ||= wasHtml;
        }
        if (continuedDepth !== depth || !(blank || notFromOne)) {
          items.length = depth;
          if (depth) items[depth - 1].hasList = true;
          const width = col + marker[0].length;
          items.push({ start: i, col: blank || next.col - width > CODE_INDENT ? width + 1 : next.col, delimiter: marker[2] ?? '', hasList: false, uneven: uneven || (notFromOne && wasCodeAbove) });
          depth += 1;
          paragraphDepth = continuedDepth = null;
          if (blank) { emptyItem = true; break; }
          if (depth > MAX_LIST_DEPTH) { addDoubt(i, 'depth'); break; }
          ({ at, col } = next);
          continue;
        }
      }
      // Text: it goes on with an open paragraph, or starts one.
      if (loneTag && (unevenIndent || continuedDepth !== depth)) maybeInHtml = true;
      // A fence behind list markers that are read as text ("2." under a paragraph
      // is no list): its closing fence would open a block.
      const listed = skipRun(text, LIST_MARK);
      if (listed > 0 && FENCE.test(text.slice(listed))) addDoubt(i, 'fence');
      if (text[0] === '>') {
        const quoted = text.slice(skipRun(text, QUOTE_MARK));
        items.length = depth;
        paragraphDepth = !quoted || ANY_HEADING.test(quoted) || isRule(quoted) || FENCE.test(quoted) ? null : IN_QUOTE;
      } else if (continuedDepth === null) { items.length = depth; paragraphDepth = depth; }
      break;
    }
  }
  return {
    sections: heads.map((start, k) => ({ start, end: heads[k + 1] ?? lines.length, heading: lines[start] })),
    blocks, units, html: htmlBlocks, doubts: [...doubts].map(([line, cause]) => ({ line, cause })).sort(byLine), strays
  };
}
