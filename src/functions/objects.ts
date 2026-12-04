// functions/objects.ts
import type { Slide } from '../types/slide.js';
import type { TextObject, ImageObject, SlideObject } from '../types/objects.js';
import { generateId } from './presentation.js';

export function addTextObject( slide: Slide, content: string, x: number, y: number, width: number, height: number, fontFamily: string, fontSize: number, fontColor: string, ): Slide {
  const newTextObject: TextObject = { id: generateId(), type: 'text', content, x, y, width, height, fontFamily, fontSize, color: fontColor, };

  return { ...slide, objects: [...slide.objects, newTextObject], };
}

export function addImageObject( slide: Slide, imageUrl: string, x: number, y: number, width: number, height: number, ): Slide {
  const newImageObject: ImageObject = { id: generateId(), type: 'image', src: imageUrl, x, y, width, height, };

  return { ...slide, objects: [...slide.objects, newImageObject], };
}

export function removeObject(slide: Slide, objectId: string): Slide {
  return { ...slide, objects: slide.objects.filter((obj) => obj.id !== objectId), };
}

export function moveObject( slide: Slide, objectId: string, newX: number, newY: number, ): Slide {
  const objectToMove = slide.objects.find((obj) => obj.id === objectId);
  if (!objectToMove) return slide;

  const updatedObject: SlideObject = { ...objectToMove, x: newX, y: newY, };

  return { ...slide, objects: slide.objects.map((obj) => obj.id === objectId ? updatedObject : obj), };
}

export function resizeObject( slide: Slide, objectId: string, newWidth: number, newHeight: number, ): Slide {
  const objectToResize = slide.objects.find((obj) => obj.id === objectId);
  if (!objectToResize) return slide;

  const updatedObject: SlideObject = { ...objectToResize, width: newWidth, height: newHeight, };

  return { ...slide, objects: slide.objects.map((obj) => obj.id === objectId ? updatedObject : obj), };
}

export function updateTextObjectStyle( slide: Slide, objectId: string, fontFamily: string, fontSize: number, fontColor: string, ): Slide {
  const objectToUpdate = slide.objects.find((obj) => obj.id === objectId);
  if (!objectToUpdate) return slide;
  if (objectToUpdate.type !== 'text') return slide;

  const updatedObject: TextObject = { ...objectToUpdate, fontFamily, fontSize, color: fontColor, };

  return { ...slide, objects: slide.objects.map((obj) => obj.id === objectId ? updatedObject : obj), };
}