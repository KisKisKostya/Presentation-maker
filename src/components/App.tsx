import { useSelector } from 'react-redux';
import type { RootState } from '../store/index.js';
import { useAppDispatch } from '../store/hooks.js';
import { setPreviewMode } from '../store/slices/presentationSlice.js';
import { Toolbar } from './Toolbar.js';
import { SlideList } from './SlideList.js';
import { Workspace } from './Workspace.js';
import { PreviewOverlay } from './PreviewOverlay.js';
import styles from '../styles/App.module.css';

function App() {
  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const isPreviewMode = useSelector((state: RootState) => state.presentation.isPreviewMode);
  const dispatch = useAppDispatch();

  if (!presentation) return <div>Загрузка...</div>;

  if (isPreviewMode) {
    return <PreviewOverlay presentation={presentation} onClose={() => dispatch(setPreviewMode(false))} />;
  }

  return (
    <div className={styles.appContainer}>
      <Toolbar presentation={presentation} />
      <div className={styles.mainArea}>
        <SlideList presentation={presentation} />
        <Workspace presentation={presentation} />
      </div>
    </div>
  );
}

export { App };
