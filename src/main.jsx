import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import { initAnalytics } from './analytics.js';

initAnalytics();

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;
// The built site ships pre-rendered HTML: attach to it. In `npm run dev` the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
