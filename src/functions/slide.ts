// functions/slide.ts
import type { Presentation } from '../types/presentation.js';
import type { Slide, Background } from '../types/slide.js';
import { generateId, createSlide as createDefaultSlide } from './presentation.js';

export { createSlide } from './presentation.js';

export function addSlide( presentation: Presentation, slideName?: string, ): Presentation {
  const newSlide = createDefaultSlide( slideName || `Слайд ${presentation.slides.length + 1}`, );
  return { ...presentation, slides: [...presentation.slides, newSlide], };
}

export function removeSlides( presentation: Presentation, slideIds: string[], ): Presentation {
  const remaining = presentation.slides.filter( (slide) => !slideIds.includes(slide.id), );
  let activeSlideId = presentation.activeSlideId;
  if (activeSlideId && slideIds.includes(activeSlideId)) {
    activeSlideId = remaining.length > 0 ? remaining[0].id : null;
  }
  return { ...presentation, slides: remaining, activeSlideId, }; }

export function moveSlide( presentation: Presentation, slideId: string, newIndex: number, ): Presentation {
  const slideToMove = presentation.slides.find((s) => s.id === slideId);
  if (!slideToMove) return presentation;

  const slidesWithout = presentation.slides.filter((s) => s.id !== slideId);
  if (newIndex < 0 || newIndex > slidesWithout.length) return presentation;

  const newSlides = [...slidesWithout];
  newSlides.splice(newIndex, 0, slideToMove);

  return { ...presentation, slides: newSlides, };
}

export function setActiveSlide( presentation: Presentation, slideId: string, ): Presentation {
  const slideToFind = presentation.slides.find((s) => s.id === slideId);
  if (!slideToFind) return presentation;

  return { ...presentation, activeSlideId: slideId, };
}

export function duplicateSlide( presentation: Presentation, slideId: string, ): Presentation {
  const slideToDuplicate = presentation.slides.find((s) => s.id === slideId);
  if (!slideToDuplicate) return presentation;

  const duplicatedSlide: Slide = JSON.parse(JSON.stringify(slideToDuplicate));
  duplicatedSlide.id = generateId();
  duplicatedSlide.name = `${duplicatedSlide.name} (копия)`;
  duplicatedSlide.objects = duplicatedSlide.objects.map((obj) => ({ ...obj, id: generateId(), }));

  const index = presentation.slides.findIndex((s) => s.id === slideId);
  const newSlides = [...presentation.slides];
  newSlides.splice(index + 1, 0, duplicatedSlide);

  return { ...presentation, slides: newSlides, };
}

export function setSlideBackgroundColor(slide: Slide, color: string): Slide {
  const background: Background = { type: 'solid', color };
  return { ...slide, background };
}

export function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
  const background: Background = { type: 'image', src: imageUrl };
  return { ...slide, background };
}

export function setSlideBackgroundGradient( slide: Slide, colors: string[], angle?: number, ): Slide {
  const background: Background = { type: 'gradient', colors, angle };
  return { ...slide, background };
}

export function clearSlideBackground(slide: Slide): Slide {
  const background: Background = { type: 'none' };
  return { ...slide, background };
}