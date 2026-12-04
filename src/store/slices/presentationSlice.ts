import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Presentation } from '../../types/presentation.js';
import type { Slide } from '../../types/slide.js';
import {
  updatePresentationName as updateNameFn,
} from '../../functions/presentation.js';
import {
  addSlide as addSlideFn,
  removeSlides as removeSlidesFn,
  moveSlide as moveSlideFn,
  setActiveSlide as setActiveSlideFn,
  duplicateSlide as duplicateSlideFn,
  setSlideBackgroundColor as setBgColorFn,
  setSlideBackgroundImage as setBgImageFn,
  setSlideBackgroundGradient as setBgGradientFn,
  clearSlideBackground as clearBgFn,
} from '../../functions/slide.js';
import {
  addTextObject as addTextFn,
  addImageObject as addImageFn,
  removeObject as removeObjectFn,
  moveObject as moveObjectFn,
  resizeObject as resizeObjectFn,
  updateTextObjectStyle as updateTextStyleFn,
} from '../../functions/objects.js';

export interface PresentationState {
  presentation: Presentation | null;
  activeSlideId: string | null;
  selectedObjectIds: string[];
  past: Presentation[];
  future: Presentation[];
  canUndo: boolean;
  canRedo: boolean;
  isPreviewMode: boolean;
}

const initialState: PresentationState = {
  presentation: null,
  activeSlideId: null,
  selectedObjectIds: [],
  past: [],
  future: [],
  canUndo: false,
  canRedo: false,
  isPreviewMode: false,
};

function syncHistory(state: PresentationState) {
  state.canUndo = state.past.length > 0;
  state.canRedo = state.future.length > 0;
}

function applyPresentation(state: PresentationState, next: Presentation) {
  if (!state.presentation || next === state.presentation) return;
  state.past.push(state.presentation);
  if (state.past.length > 100) state.past.shift();
  state.future = [];
  state.presentation = next;
  state.activeSlideId = next.activeSlideId;
  state.selectedObjectIds = [];
  syncHistory(state);
}

function modifyActiveSlide(state: PresentationState, modifier: (slide: Slide) => Slide) {
  if (!state.presentation) return;
  const active = state.presentation.slides.find(slide => slide.id === state.activeSlideId);
  if (!active) return;
  const updated = modifier(active);
  if (updated === active) return;
  const next = {
    ...state.presentation,
    slides: state.presentation.slides.map(slide => slide.id === updated.id ? updated : slide),
  };
  applyPresentation(state, next);
}

const presentationSlice = createSlice({
  name: 'presentation',
  initialState,
  reducers: {
    setPresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      state.activeSlideId = action.payload.activeSlideId ?? action.payload.slides[0]?.id ?? null;
      state.presentation.activeSlideId = state.activeSlideId;
      state.selectedObjectIds = [];
      state.past = [];
      state.future = [];
      syncHistory(state);
    },
    setActiveSlide: (state, action: PayloadAction<string>) => {
      if (!state.presentation?.slides.some(slide => slide.id === action.payload)) return;
      state.activeSlideId = action.payload;
      state.presentation.activeSlideId = action.payload;
      state.selectedObjectIds = [];
    },
    toggleSelectObject: (state, action: PayloadAction<string>) => {
      const index = state.selectedObjectIds.indexOf(action.payload);
      if (index === -1) state.selectedObjectIds.push(action.payload);
      else state.selectedObjectIds.splice(index, 1);
    },
    selectObject: (state, action: PayloadAction<string>) => {
      state.selectedObjectIds = [action.payload];
    },
    clearSelection: state => { state.selectedObjectIds = []; },
    setPreviewMode: (state, action: PayloadAction<boolean>) => { state.isPreviewMode = action.payload; },
    undo: state => {
      if (!state.presentation || state.past.length === 0) return;
      state.future.unshift(state.presentation);
      state.presentation = state.past.pop()!;
      state.activeSlideId = state.presentation.activeSlideId;
      state.selectedObjectIds = [];
      syncHistory(state);
    },
    redo: state => {
      if (!state.presentation || state.future.length === 0) return;
      state.past.push(state.presentation);
      state.presentation = state.future.shift()!;
      state.activeSlideId = state.presentation.activeSlideId;
      state.selectedObjectIds = [];
      syncHistory(state);
    },
    updatePresentationName: (state, action: PayloadAction<string>) => {
      if (state.presentation) applyPresentation(state, updateNameFn(state.presentation, action.payload));
    },
    addSlide: (state, action: PayloadAction<{ slideName?: string } | undefined>) => {
      if (state.presentation) applyPresentation(state, addSlideFn(state.presentation, action.payload?.slideName));
    },
    removeSlides: (state, action: PayloadAction<{ slideIds: string[] }>) => {
      if (state.presentation) applyPresentation(state, removeSlidesFn(state.presentation, action.payload.slideIds));
    },
    moveSlide: (state, action: PayloadAction<{ slideId: string; newIndex: number }>) => {
      if (state.presentation) applyPresentation(state, moveSlideFn(state.presentation, action.payload.slideId, action.payload.newIndex));
    },
    duplicateSlide: (state, action: PayloadAction<{ slideId: string }>) => {
      if (state.presentation) applyPresentation(state, duplicateSlideFn(state.presentation, action.payload.slideId));
    },
    addTextObject: (state, action: PayloadAction<{ content: string; x: number; y: number; width: number; height: number; fontFamily: string; fontSize: number; color: string }>) => {
      const p = action.payload;
      modifyActiveSlide(state, slide => addTextFn(slide, p.content, p.x, p.y, p.width, p.height, p.fontFamily, p.fontSize, p.color));
    },
    addImageObject: (state, action: PayloadAction<{ imageUrl: string; x: number; y: number; width: number; height: number }>) => {
      const p = action.payload;
      modifyActiveSlide(state, slide => addImageFn(slide, p.imageUrl, p.x, p.y, p.width, p.height));
    },
    removeObject: (state, action: PayloadAction<{ objectId: string }>) => {
      modifyActiveSlide(state, slide => removeObjectFn(slide, action.payload.objectId));
    },
    moveObject: (state, action: PayloadAction<{ objectId: string; x: number; y: number }>) => {
      const p = action.payload;
      modifyActiveSlide(state, slide => moveObjectFn(slide, p.objectId, p.x, p.y));
    },
    resizeObject: (state, action: PayloadAction<{ objectId: string; width: number; height: number }>) => {
      const p = action.payload;
      modifyActiveSlide(state, slide => resizeObjectFn(slide, p.objectId, p.width, p.height));
    },
    updateTextObjectStyle: (state, action: PayloadAction<{ objectId: string; fontFamily: string; fontSize: number; color: string }>) => {
      const p = action.payload;
      modifyActiveSlide(state, slide => updateTextStyleFn(slide, p.objectId, p.fontFamily, p.fontSize, p.color));
    },
    setSlideBackgroundColor: (state, action: PayloadAction<{ color: string }>) => {
      modifyActiveSlide(state, slide => setBgColorFn(slide, action.payload.color));
    },
    setSlideBackgroundImage: (state, action: PayloadAction<{ imageUrl: string }>) => {
      modifyActiveSlide(state, slide => setBgImageFn(slide, action.payload.imageUrl));
    },
    setSlideBackgroundGradient: (state, action: PayloadAction<{ colors: string[]; angle?: number }>) => {
      modifyActiveSlide(state, slide => setBgGradientFn(slide, action.payload.colors, action.payload.angle));
    },
    clearSlideBackground: state => { modifyActiveSlide(state, clearBgFn); },
  },
});

export const {
  setPresentation, setActiveSlide, toggleSelectObject, selectObject, clearSelection,
  setPreviewMode, undo, redo, updatePresentationName, addSlide, removeSlides,
  moveSlide, duplicateSlide, addTextObject, addImageObject, removeObject,
  moveObject, resizeObject, updateTextObjectStyle, setSlideBackgroundColor,
  setSlideBackgroundImage, setSlideBackgroundGradient, clearSlideBackground,
} = presentationSlice.actions;

export default presentationSlice.reducer;
