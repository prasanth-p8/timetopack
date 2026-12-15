// Used only at build time: renders the page to plain HTML so search engines,
// link previews and slow phones see the full content before JavaScript loads.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render() {
  return renderToString(<App />);
}
