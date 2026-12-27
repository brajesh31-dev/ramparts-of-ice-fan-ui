/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#day": HTMLSelectElement;
  readonly "#period": HTMLSelectElement;
  readonly "#subject": HTMLSelectElement;
  readonly "#reserve": HTMLButtonElement;
  readonly "#week": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
