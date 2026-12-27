/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#page": HTMLInputElement;
  readonly "#tab": HTMLSelectElement;
  readonly "#mark": HTMLButtonElement;
  readonly "#jump": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#tabs": HTMLDivElement;
  readonly "#page-label": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
