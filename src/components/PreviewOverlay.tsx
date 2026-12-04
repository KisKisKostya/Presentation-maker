import type { Presentation } from '../types/presentation.js';
import { useAppDispatch } from '../store/hooks.js';
import { setActiveSlide } from '../store/slices/presentationSlice.js';
import { SlidePreview } from './SlidePreview.js';
import { Button } from './Button.js';
import styles from '../styles/PreviewOverlay.module.css';

interface PreviewOverlayProps {
  presentation: Presentation;
  onClose: () => void;
}

function PreviewOverlay({ presentation, onClose }: PreviewOverlayProps) {
  const dispatch = useAppDispatch();
  const currentIndex = presentation.slides.findIndex(slide => slide.id === presentation.activeSlideId);
  const activeSlide = presentation.slides[currentIndex];
  if (!activeSlide) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.content}><SlidePreview slide={activeSlide} /></div>
      <div className={styles.controls}>
        <Button text="Назад" onClick={() => currentIndex > 0 && dispatch(setActiveSlide(presentation.slides[currentIndex - 1].id))} />
        <span className={styles.counter}>{currentIndex + 1} / {presentation.slides.length}</span>
        <Button text="Далее" onClick={() => currentIndex < presentation.slides.length - 1 && dispatch(setActiveSlide(presentation.slides[currentIndex + 1].id))} />
        <Button text="Закрыть" onClick={onClose} />
      </div>
    </div>
  );
}

export { PreviewOverlay };
