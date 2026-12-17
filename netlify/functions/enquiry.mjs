// Netlify: serves the shared enquiry handler (server/enquiry.mjs) at /api/enquiry.
// Settings come from Site configuration → Environment variables.
import { handleEnquiry } from '../../server/enquiry.mjs';

export default (req) => handleEnquiry(req, process.env);

export const config = { path: '/api/enquiry' };
