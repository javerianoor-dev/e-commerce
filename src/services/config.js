// Google Apps Script Web App URLs. Keep this the ONE place endpoints are
// configured — never hardcode one elsewhere in the app. See
// services/googleSheets.js for the setup instructions on the Apps Script
// side. Orders and contact messages can point at the same Apps Script
// deployment (routed to different sheet tabs by a "type" field) or at two
// separate deployments — either works, just set both env vars.
export const GOOGLE_SHEETS_ENDPOINT = import.meta.env.VITE_GOOGLE_SHEETS_URL || ''
export const GOOGLE_SHEETS_CONTACT_ENDPOINT =
  import.meta.env.VITE_GOOGLE_SHEETS_CONTACT_URL || GOOGLE_SHEETS_ENDPOINT
