/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#subject": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#subjects": HTMLDivElement;
  readonly "#total": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
