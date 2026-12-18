export interface ParsedRange {
  label: string;
  pages: number[]; // 1-indexed
}

export interface RangeParseResult {
  ranges: ParsedRange[];
  error?: string;
}

/**
 * Parses page range expressions like "1-3, 5, 7-9" into explicit page groups.
 * Each comma-separated segment produces its own PDF file when splitting.
 */
export function parsePageRanges(input: string, totalPages: number): RangeParseResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ranges: [], error: 'Please enter at least one page number or range (for example: 1-2, 3, 4-5).' };
  }
  if (totalPages < 1) {
    return { ranges: [], error: 'This PDF has no valid pages to split.' };
  }

  const segments = trimmed
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return { ranges: [], error: 'Please enter at least one valid page range.' };
  }

  const ranges: ParsedRange[] = [];

  for (const segment of segments) {
    if (/^\d+$/.test(segment)) {
      const page = Number(segment);
      if (page < 1 || page > totalPages) {
        return {
          ranges: [],
          error: `Page ${page} is out of range. This PDF has ${totalPages} page${totalPages === 1 ? '' : 's'}.`,
        };
      }
      ranges.push({ label: `page-${page}`, pages: [page] });
    } else if (/^\d+\s*-\s*\d+$/.test(segment)) {
      const [startStr, endStr] = segment.split('-');
      const start = Number(startStr.trim());
      const end = Number(endStr.trim());
      if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
        return {
          ranges: [],
          error: `Range "${segment}" is out of range. Valid pages are 1 to ${totalPages}.`,
        };
      }
      if (start > end) {
        return {
          ranges: [],
          error: `Range "${segment}" is reversed. Use "${end}-${start}" instead.`,
        };
      }
      const pages: number[] = [];
      for (let p = start; p <= end; p++) {
        pages.push(p);
      }
      ranges.push({ label: start === end ? `page-${start}` : `pages-${start}-${end}`, pages });
    } else {
      return {
        ranges: [],
        error: `Could not understand "${segment}". Use single pages (3) or ranges (1-4) separated by commas.`,
      };
    }
  }

  return { ranges };
}
