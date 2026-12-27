/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#reveal": HTMLButtonElement;
  readonly "#known": HTMLButtonElement;
  readonly "#again": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#index": HTMLElement;
  readonly "#term": HTMLHeadingElement;
  readonly "#answer": HTMLParagraphElement;
  readonly "#progress": HTMLProgressElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
