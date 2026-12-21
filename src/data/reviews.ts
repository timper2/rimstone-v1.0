export const GOOGLE_REVIEW_URL = 'https://g.page/r/CQ13AsEKqJkkEBM/review';
export const FACEBOOK_REVIEW_URL = 'https://www.facebook.com/rimstonediving/reviews';
export const EMAIL_REVIEW_URL =
  'mailto:tim@rimstonediving.com?subject=My%20Rimstone%20testimonial';

export interface Testimonial {
  /** First name and last initial, e.g. "Mike R." */
  name: string;
  /** Home town, e.g. "Atlanta, GA" */
  town: string;
  /** Year they first trained with Tim, e.g. 2011 */
  since: number;
  /** Courses taken, e.g. "Full Cave, KISS Sidewinder CCR" */
  courses: string;
  /** Their words, exactly as sent. Only publish with written permission. */
  quote: string;
}

/**
 * Real testimonials only, each with the customer's emailed permission on file.
 * Newest first. The first three also appear on the homepage.
 */
export const TESTIMONIALS: Testimonial[] = [];
