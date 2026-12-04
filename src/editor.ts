import type { Presentation } from './types/presentation.js';

let currentPresentation: Presentation | null = null;
let undoStack: Presentation[] = [];
let redoStack: Presentation[] = [];
let editorChangeHandler: (() => void) | null = null;
let isPreviewMode = false;

type Modifier<P = any> = (model: Presentation, params: P) => Presentation;

function setInitialState(presentation: Presentation): void {
  currentPresentation = presentation;
  undoStack = [];
  redoStack = [];
}

function getState(): Presentation | null {
  return currentPresentation;
}

function dispatch<P>(modifier: Modifier<P>, params: P = null as P): void {
  if (!currentPresentation) return;
  const next = modifier(currentPresentation, params);
  if (next === currentPresentation) return;
  undoStack.push(currentPresentation);
  if (undoStack.length > 100) undoStack.shift();
  redoStack = [];
  currentPresentation = next;
  editorChangeHandler?.();
}

function undo(): void {
  if (!currentPresentation || undoStack.length === 0) return;
  redoStack.push(currentPresentation);
  currentPresentation = undoStack.pop()!;
  editorChangeHandler?.();
}

function redo(): void {
  if (!currentPresentation || redoStack.length === 0) return;
  undoStack.push(currentPresentation);
  currentPresentation = redoStack.pop()!;
  editorChangeHandler?.();
}

function canUndo(): boolean { return undoStack.length > 0; }
function canRedo(): boolean { return redoStack.length > 0; }

function addEditorChangeHandler(handler: () => void): void {
  editorChangeHandler = handler;
}

function setPreviewMode(mode: boolean): void {
  isPreviewMode = mode;
  editorChangeHandler?.();
}

function getPreviewMode(): boolean { return isPreviewMode; }

export {
  setInitialState, getState, dispatch, undo, redo, canUndo, canRedo,
  addEditorChangeHandler, setPreviewMode, getPreviewMode,
};
