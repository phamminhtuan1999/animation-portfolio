import { Fragment, type ReactNode } from "react";

/**
 * The brand's signature typographic gag: a single expressive word pulled
 * into italic serif accent. Authors mark it inline with `*asterisks*`.
 * Renders those segments as <em>, everything else as plain text.
 */
export function renderEmphasis(text: string): ReactNode {
  return text.split(/(\*[^*]+\*)/).map((seg, i) =>
    seg.startsWith("*") && seg.endsWith("*") ? (
      <em key={i}>{seg.slice(1, -1)}</em>
    ) : (
      <Fragment key={i}>{seg}</Fragment>
    )
  );
}
