import type { Presentation } from '../types/presentation.js';
import { useAppDispatch } from '../store/hooks.js';
import { setActiveSlide, removeSlides } from '../store/slices/presentationSlice.js';
import { SlidePreview } from './SlidePreview.js';
import styles from '../styles/SlideList.module.css';

interface SlideListProps { presentation: Presentation; }

function SlideList({ presentation }: SlideListProps) {
  const dispatch = useAppDispatch();

  const handleSlideContextMenu = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    if (confirm('Удалить этот слайд?')) dispatch(removeSlides({ slideIds: [id] }));
  };

  return (
    <div className={styles.slideList}>
      {presentation.slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slideItem} ${presentation.activeSlideId === slide.id ? styles.active : ''}`}
          onClick={() => dispatch(setActiveSlide(slide.id))}
          onContextMenu={event => handleSlideContextMenu(event, slide.id)}
        >
          <span className={styles.slideNumber}>{index + 1}</span>
          <div className={styles.miniPreview}><SlidePreview slide={slide} /></div>
        </div>
      ))}
    </div>
  );
}

export { SlideList };
