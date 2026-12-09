/** Einstieg für das Feedback-Widget auf den statischen Landingpages (gebaut von scripts/build-feedback-widget.mjs). */
import { createRoot } from 'react-dom/client';
import FeedbackWerkzeug from './FeedbackWerkzeug';
import './widget-basis.css';
import './feedback.css';

const host = document.createElement('div');
document.body.appendChild(host);
createRoot(host).render(<FeedbackWerkzeug />);
