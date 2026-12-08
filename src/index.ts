// index.ts
import type { Presentation } from './types/presentation.js';
import type { Slide, Background } from './types/slide.js';
import type { TextObject, ImageObject, SlideObject } from './types/objects.js';

import { generateId, createDefaultSlide, createPresentation, updatePresentationName, savePresentation, loadPresentation, createSlide } from './functions/presentation.js';
import { addSlide, removeSlides, moveSlide, setActiveSlide, duplicateSlide, setSlideBackgroundColor, setSlideBackgroundImage, setSlideBackgroundGradient, clearSlideBackground } from './functions/slide.js';
import { addTextObject, addImageObject, removeObject, moveObject, resizeObject, updateTextObjectStyle } from './functions/objects.js';

export type { Presentation, Slide, Background, TextObject, ImageObject, SlideObject };

export { generateId, createDefaultSlide, createPresentation, updatePresentationName, savePresentation, loadPresentation, createSlide,
  addSlide, removeSlides, moveSlide, setActiveSlide, duplicateSlide, setSlideBackgroundColor, setSlideBackgroundImage, setSlideBackgroundGradient,
  clearSlideBackground, addTextObject, addImageObject, removeObject, moveObject, resizeObject, updateTextObjectStyle,
};

