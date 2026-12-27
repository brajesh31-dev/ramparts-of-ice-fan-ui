/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#start": HTMLInputElement;
  readonly "#duration": HTMLInputElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#events": HTMLDivElement;
  readonly "#result": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
