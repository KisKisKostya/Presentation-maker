// types/objects.ts
type TextObject = { id: string; type: 'text'; content: string; x: number; y: number; width: number; height: number; fontFamily: string; fontSize: number; color: string; };
type ImageObject = { id: string; type: 'image'; src: string; x: number; y: number; width: number; height: number; };
type SlideObject = TextObject | ImageObject;

export { TextObject, ImageObject, SlideObject };