import type { CSSProperties } from 'react';
import type { Slide } from '../types/slide.js';
import { SlideObject } from './SlideObject.js';
import styles from '../styles/SlidePreview.module.css';

interface SlidePreviewProps {
  slide: Slide;
}

function SlidePreview({ slide }: SlidePreviewProps) {
  let backgroundStyle: CSSProperties = {};

  // Обработка discriminated union фона
  if (slide.background.type === 'solid') {
    backgroundStyle = { backgroundColor: slide.background.color };
  } else if (slide.background.type === 'gradient') {
    backgroundStyle = { 
      background: `linear-gradient(${slide.background.angle}deg, ${slide.background.colors.join(', ')})` 
    };
  } else if (slide.background.type === 'image') {
    backgroundStyle = { 
      backgroundImage: `url(${slide.background.src})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    };
  }

  return (
    <div className={styles.previewContainer} style={backgroundStyle}>
      {slide.objects.map(obj => (
        <SlideObject key={obj.id} object={obj} />
      ))}
    </div>
  );
}

export { SlidePreview };