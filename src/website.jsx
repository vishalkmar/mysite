import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './theme.css';
import App from './App';
import { preloadPage } from './routePages';

const pageReady = preloadPage(window.location.pathname);
export async function renderWebsite() {
  await pageReady;
  // Keep the existing single mount: StrictMode's dev remount stops the About
  // page's react-three-fiber loop. Site animations begin only after intro entry.
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
