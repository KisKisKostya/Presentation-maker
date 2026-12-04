import { useEffect, useState } from 'react';
import type { Presentation } from '../types/presentation.js';
import { SlidePreview } from './SlidePreview.js';
import { SlideProperties } from './SlideProperties.js';
import styles from '../styles/Workspace.module.css';

interface WorkspaceProps {
  presentation: Presentation;
}

function Workspace({ presentation }: WorkspaceProps) {
  const [selectedObjectIds, setSelectedObjectIds] = useState<string[]>([]);
  const activeSlide = presentation.slides.find(s => s.id === presentation.activeSlideId);

  useEffect(() => {
    setSelectedObjectIds([]);
  }, [presentation.activeSlideId]);

  const handleObjectSelect = (objectId: string, multiSelect: boolean) => {
    setSelectedObjectIds(current => {
      if (!multiSelect) {
        return current.includes(objectId) && current.length === 1 ? current : [objectId];
      }

      return current.includes(objectId)
        ? current.filter(id => id !== objectId)
        : [...current, objectId];
    });
  };

  if (!activeSlide) {
    return (
      <div className={styles.emptyWorkspace}>
        Выберите слайд для редактирования
      </div>
    );
  }

  return (
    <div className={styles.workspace}>
      <div className={styles.previewArea}>
        <SlidePreview
          slide={activeSlide}
          selectedObjectIds={selectedObjectIds}
          onObjectSelect={handleObjectSelect}
          onBackgroundClick={() => setSelectedObjectIds([])}
        />
      </div>
      <SlideProperties slide={activeSlide} />
    </div>
  );
}

export { Workspace };
