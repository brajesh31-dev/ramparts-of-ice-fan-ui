/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#choice": HTMLSelectElement;
  readonly "#vote": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#tally": HTMLDivElement;
  readonly "#winner": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
