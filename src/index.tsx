import { createRoot } from 'react-dom/client';
import { App } from './components/App.js';
import { createTestPresentation } from './data.js';
import { setInitialState, addEditorChangeHandler, getState } from './editor.js';

const initialData = createTestPresentation();
setInitialState(initialData);

const root = createRoot(document.getElementById('root')!);

function renderApp(): void {
  const state = getState();
  if (state) {
    root.render(<App presentation={state} />);
  }
}

renderApp();

addEditorChangeHandler(() => {
  renderApp();
});