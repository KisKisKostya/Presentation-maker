import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './components/App.js';
import { createTestPresentation } from './data.js';
import { store } from './store/index.js';
import { setPresentation } from './store/slices/presentationSlice.js';

store.dispatch(setPresentation(createTestPresentation()));

const root = createRoot(document.getElementById('root')!);
root.render(
  <Provider store={store}>
    <App />
  </Provider>,
);
