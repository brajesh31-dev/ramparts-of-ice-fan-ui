/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#role": HTMLSelectElement;
  readonly "#person": HTMLSelectElement;
  readonly "#assign": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#roles": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
