// functions/presentation.ts
import { nanoid } from 'nanoid';
import type { Presentation } from '../types/presentation.js';
import type { Slide } from '../types/slide.js';

export function generateId(): string { return nanoid(); }

export function createDefaultSlide(): Slide {
  return { id: generateId(), name: 'Слайд 1', background: { type: 'none' }, objects: [], };
}

export function createPresentation(name: string): Presentation {
  const defaultSlide = createDefaultSlide();
  return { id: generateId(), name, slides: [defaultSlide], activeSlideId: defaultSlide.id, };
}

export function updatePresentationName( presentation: Presentation, name: string, ): Presentation {
  return { ...presentation, name, };
}

export function savePresentation(presentation: Presentation): string {
  return JSON.stringify(presentation, null, 2);
}

export function loadPresentation(json: string): Presentation {
  return JSON.parse(json) as Presentation;
}

export function createSlide(slideName: string): Slide {
  return { id: generateId(), name: slideName, background: { type: 'none' }, objects: [], };
}