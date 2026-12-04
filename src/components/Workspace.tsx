import { useEffect, useState } from 'react';
import type { Presentation } from '../types/presentation.js';
import { dispatch, undo, redo } from '../editor.js';
import { moveObject, resizeObject, removeObject } from '../functions/objects.js';
import { SlidePreview } from './SlidePreview.js';
import { SlideProperties } from './SlideProperties.js';
import styles from '../styles/Workspace.module.css';

interface WorkspaceProps { presentation: Presentation; }

function Workspace({ presentation }: WorkspaceProps) {
  const [selectedObjectIds, setSelectedObjectIds] = useState<string[]>([]);
  const activeSlide = presentation.slides.find(s => s.id === presentation.activeSlideId);

  useEffect(() => { setSelectedObjectIds([]); }, [presentation.activeSlideId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) redo(); else undo();
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
        event.preventDefault(); redo(); return;
      }
      if (editing) return;
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedObjectIds.length) {
        event.preventDefault();
        dispatch((model) => {
          const slide = model.slides.find(s => s.id === model.activeSlideId);
          if (!slide) return model;
          const updated = selectedObjectIds.reduce((current, id) => removeObject(current, id), slide);
          return { ...model, slides: model.slides.map(s => s.id === updated.id ? updated : s) };
        });
        setSelectedObjectIds([]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedObjectIds, presentation.activeSlideId]);

  const handleObjectSelect = (objectId: string, multiSelect: boolean) => {
    setSelectedObjectIds(current => multiSelect
      ? (current.includes(objectId) ? current.filter(id => id !== objectId) : [...current, objectId])
      : [objectId]);
  };

  const updateActiveSlide = (modifier: (slide: NonNullable<typeof activeSlide>) => NonNullable<typeof activeSlide>) => {
    dispatch(model => {
      const slide = model.slides.find(s => s.id === model.activeSlideId);
      if (!slide) return model;
      const updated = modifier(slide);
      return { ...model, slides: model.slides.map(s => s.id === updated.id ? updated : s) };
    });
  };

  if (!activeSlide) return <div className={styles.emptyWorkspace}>Выберите слайд для редактирования</div>;

  return (
    <div className={styles.workspace}>
      <div className={styles.previewArea}>
        <SlidePreview
          slide={activeSlide}
          selectedObjectIds={selectedObjectIds}
          onObjectSelect={handleObjectSelect}
          onBackgroundClick={() => setSelectedObjectIds([])}
          onObjectMove={(id, x, y) => updateActiveSlide(slide => moveObject(slide, id, x, y))}
          onObjectResize={(id, width, height) => updateActiveSlide(slide => resizeObject(slide, id, width, height))}
        />
      </div>
      <SlideProperties
        slide={activeSlide}
        selectedObjectIds={selectedObjectIds}
        onSelectionClear={() => setSelectedObjectIds([])}
      />
    </div>
  );
}

export { Workspace };
