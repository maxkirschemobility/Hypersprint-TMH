'use client';

import { usePathname } from 'next/navigation';
import FeedbackWerkzeug from './FeedbackWerkzeug';
import './feedback.css';

/** Feedback-Button in der App, außer auf dem Board selbst. */
export default function FeedbackMode() {
  const pathname = usePathname();
  return pathname?.startsWith('/feedback') ? null : <FeedbackWerkzeug />;
}
