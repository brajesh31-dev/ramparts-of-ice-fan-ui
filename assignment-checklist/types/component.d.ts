/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#incomplete": HTMLInputElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#tasks": HTMLDivElement;
  readonly "#progress": HTMLProgressElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
