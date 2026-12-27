/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#board": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
