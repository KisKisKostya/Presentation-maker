// types/slide.ts
import type { SlideObject } from './objects.js';

type BackgroundNone = { type: 'none'; };
type BackgroundSolid = { type: 'solid'; color: string; };
type BackgroundImage = { type: 'image'; src: string; };
type BackgroundGradient = { type: 'gradient'; colors: string[]; angle?: number; };
type Background = BackgroundNone | BackgroundSolid | BackgroundImage | BackgroundGradient;

type Slide = { id: string; name: string; background: Background; objects: SlideObject[]; };

export { Slide, Background };