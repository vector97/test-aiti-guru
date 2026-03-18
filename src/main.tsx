import ReactDOM from 'react-dom/client';
import './style.scss';
import { RootApp } from './app';

const container = document.getElementById('app');

if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(<RootApp />);
}
