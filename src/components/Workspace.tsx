import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { Presentation } from '../types/presentation.js';
import { useAppDispatch } from '../store/hooks.js';
import type { RootState } from '../store/index.js';
import {
  clearSelection, toggleSelectObject, selectObject, undo, redo,
  removeObject, moveObject, resizeObject,
} from '../store/slices/presentationSlice.js';
import { SlidePreview } from './SlidePreview.js';
import { SlideProperties } from './SlideProperties.js';
import styles from '../styles/Workspace.module.css';

interface WorkspaceProps { presentation: Presentation; }

function Workspace({ presentation }: WorkspaceProps) {
  const dispatch = useAppDispatch();
  const selectedObjectIds = useSelector((state: RootState) => state.presentation.selectedObjectIds);
  const activeSlide = presentation.slides.find(slide => slide.id === presentation.activeSlideId);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        dispatch(event.shiftKey ? redo() : undo());
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
        event.preventDefault();
        dispatch(redo());
        return;
      }
      if (editing) return;
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedObjectIds.length) {
        event.preventDefault();
        selectedObjectIds.forEach(objectId => dispatch(removeObject({ objectId })));
        dispatch(clearSelection());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch, selectedObjectIds]);

  const handleObjectSelect = (objectId: string, multiSelect: boolean) => {
    if (multiSelect) dispatch(toggleSelectObject(objectId));
    else dispatch(selectObject(objectId));
  };

  if (!activeSlide) return <div className={styles.emptyWorkspace}>Выберите слайд для редактирования</div>;

  return (
    <div className={styles.workspace}>
      <div className={styles.previewArea}>
        <SlidePreview
          slide={activeSlide}
          selectedObjectIds={selectedObjectIds}
          onObjectSelect={handleObjectSelect}
          onBackgroundClick={() => dispatch(clearSelection())}
          onObjectMove={(objectId, x, y) => dispatch(moveObject({ objectId, x, y }))}
          onObjectResize={(objectId, width, height) => dispatch(resizeObject({ objectId, width, height }))}
        />
      </div>
      <SlideProperties
        slide={activeSlide}
        selectedObjectIds={selectedObjectIds}
        onSelectionClear={() => dispatch(clearSelection())}
      />
    </div>
  );
}

export { Workspace };
