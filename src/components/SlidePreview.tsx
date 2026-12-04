import type { CSSProperties, MouseEvent } from 'react';
import type { Slide } from '../types/slide.js';
import { SlideObject } from './SlideObject.js';
import styles from '../styles/SlidePreview.module.css';

interface SlidePreviewProps {
  slide: Slide;
  selectedObjectIds?: string[];
  onObjectSelect?: (objectId: string, multiSelect: boolean) => void;
  onBackgroundClick?: () => void;
  onObjectMove?: (id: string, x: number, y: number) => void;
  onObjectResize?: (id: string, width: number, height: number) => void;
}

function SlidePreview({ slide, selectedObjectIds = [], onObjectSelect, onBackgroundClick, onObjectMove, onObjectResize }: SlidePreviewProps) {
  let backgroundStyle: CSSProperties = {};
  if (slide.background.type === 'solid') backgroundStyle = { backgroundColor: slide.background.color };
  else if (slide.background.type === 'gradient') backgroundStyle = { background: `linear-gradient(${slide.background.angle ?? 0}deg, ${slide.background.colors.join(', ')})` };
  else if (slide.background.type === 'image') backgroundStyle = { backgroundImage: `url(${slide.background.src})`, backgroundSize: 'cover', backgroundPosition: 'center' };

  const handleBackgroundClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onBackgroundClick?.();
  };

  return (
    <div className={styles.previewContainer} style={backgroundStyle} onClick={handleBackgroundClick}>
      {slide.objects.map(obj => (
        <SlideObject
          key={obj.id}
          object={obj}
          selected={selectedObjectIds.includes(obj.id)}
          onSelect={onObjectSelect}
          onMove={onObjectMove}
          onResize={onObjectResize}
        />
      ))}
    </div>
  );
}

export { SlidePreview };
