import '@afshinhaghighat/kiln-tokens/tokens.css';
import '@afshinhaghighat/kiln-react/styles.css';
import './site.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
