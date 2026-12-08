import type { Presentation } from '../types/presentation.js';
import { dispatch } from '../editor.js';
import { setActiveSlide } from '../functions/slide.js';
import { SlidePreview } from './SlidePreview.js';
import { Button } from './Button.js';
import styles from '../styles/PreviewOverlay.module.css';

interface PreviewOverlayProps {
  presentation: Presentation;
  onClose: () => void;
}

function PreviewOverlay({ presentation, onClose }: PreviewOverlayProps) {
  const currentIndex = presentation.slides.findIndex(s => s.id === presentation.activeSlideId);
  const activeSlide = presentation.slides[currentIndex];

  if (!activeSlide) return null;

  const handlePrev = () => {
    if (currentIndex > 0) {
      dispatch(setActiveSlide, presentation.slides[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < presentation.slides.length - 1) {
      dispatch(setActiveSlide, presentation.slides[currentIndex + 1].id);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.content}>
        <SlidePreview slide={activeSlide} />
      </div>
      
      <div className={styles.controls}>
        <Button text="Назад" onClick={handlePrev} />
        <span className={styles.counter}>
          {currentIndex + 1} / {presentation.slides.length}
        </span>
        <Button text="Далее" onClick={handleNext} />
        <Button text="Закрыть" onClick={onClose} />
      </div>
    </div>
  );
}

export { PreviewOverlay };