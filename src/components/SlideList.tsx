import type { Presentation } from '../types/presentation.js';
import { dispatch } from '../editor.js';
import { setActiveSlide, removeSlides } from '../functions/slide.js';
import { SlidePreview } from './SlidePreview.js';
import styles from '../styles/SlideList.module.css';

interface SlideListProps {
  presentation: Presentation;
}

function SlideList({ presentation }: SlideListProps) {
  const handleSlideClick = (id: string) => {
    dispatch(setActiveSlide, id);
  };

  const handleSlideContextMenu = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    // Простое удаление по правому клику
    if (confirm('Удалить этот слайд?')) {
      dispatch(removeSlides, [id]);
    }
  };

  return (
    <div className={styles.slideList}>
      {presentation.slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slideItem} ${presentation.activeSlideId === slide.id ? styles.active : ''}`}
          onClick={() => handleSlideClick(slide.id)}
          onContextMenu={(e) => handleSlideContextMenu(e, slide.id)}
        >
          <span className={styles.slideNumber}>{index + 1}</span>
          <div className={styles.miniPreview}>
            <SlidePreview slide={slide} />
          </div>
        </div>
      ))}
    </div>
  );
}

export { SlideList };