/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#prompt": HTMLInputElement;
  readonly "#answer": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#deck": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
