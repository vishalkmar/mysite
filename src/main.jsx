
import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './theme.css';

// import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import App from './App';
import { preloadPage } from './routePages';
import { mountCaveIntro } from './cave/startup';

const introCompleted = mountCaveIntro();
const root = ReactDOM.createRoot(document.getElementById('root'));
// No <React.StrictMode>: its dev-only double mount stops the
// react-three-fiber render loop, so the About page lanyard card never draws
// in `npm run dev`. Production builds are unaffected either way.
// Load the current page first so React renders it in one pass, replacing the
// pre-rendered HTML in #root without an empty loading state in between.
// Warm the landing page during the tour, but start its animations only on entry.
Promise.all([preloadPage(window.location.pathname), introCompleted]).then(() => root.render(<App />));


