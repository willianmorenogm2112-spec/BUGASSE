import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {ChicleteExportPage} from './components/ChicleteExportPage';

createRoot(document.getElementById('root')!).render(
  new URLSearchParams(window.location.search).get('episode') === 'chiclete'
    ? <ChicleteExportPage />
    : <App />,
);
