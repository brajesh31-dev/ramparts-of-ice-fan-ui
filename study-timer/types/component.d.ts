/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#duration": HTMLSelectElement;
  readonly "#start": HTMLButtonElement;
  readonly "#pause": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#ring": SVGCircleElement;
  readonly "#readout": SVGTextElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
