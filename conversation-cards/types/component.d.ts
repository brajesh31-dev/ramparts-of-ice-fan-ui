/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#category": HTMLSelectElement;
  readonly "#prev": HTMLButtonElement;
  readonly "#next": HTMLButtonElement;
  readonly "#favorite": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#prompt": HTMLHeadingElement;
  readonly "#position": HTMLElement;
  readonly "#favorites": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
