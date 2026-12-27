/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#start": HTMLInputElement;
  readonly "#end": HTMLInputElement;
  readonly "#swap": HTMLButtonElement;
  readonly "#from": HTMLElement;
  readonly "#to": HTMLElement;
  readonly "#difference": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
