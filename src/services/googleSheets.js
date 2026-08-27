import { GOOGLE_SHEETS_ENDPOINT, GOOGLE_SHEETS_CONTACT_ENDPOINT } from './config.js'

/**
 * Shared submitter. Apps Script Web Apps don't return CORS headers browsers
 * accept for reading the response, so this uses mode: 'no-cors' — the
 * request still reaches the sheet, we just can't read a JSON response back.
 * We treat "fetch didn't throw" as success.
 */
async function postToSheet(endpoint, payload, { warnLabel } = {}) {
  if (!endpoint) {
    console.warn(`${warnLabel} is not configured — nothing was sent to Google Sheets.`)
    // Don't block the demo flow just because the sheet isn't wired up yet.
    return { ok: true, skipped: true }
  }

  try {
    await fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return { ok: true }
  } catch (error) {
    console.error('Failed to submit to Google Sheets:', error)
    return { ok: false, error }
  }
}

/**
 * Submits an order to the Google Sheets backend via a Google Apps Script
 * Web App. Setup (one-time, in Google Sheets):
 *
 * 1. Create a Google Sheet with header row:
 *    Order ID | Date | Customer Name | Email | Phone | Address | City |
 *    Products | Quantity | Subtotal | Discount | Delivery Fee | Total |
 *    Payment Method | Order Status
 * 2. Extensions -> Apps Script, paste a doPost(e) handler that reads
 *    JSON.parse(e.postData.contents) and appends a row with SpreadsheetApp.
 * 3. Deploy -> New deployment -> Web app -> Execute as "Me",
 *    Access "Anyone" -> copy the /exec URL.
 * 4. Put that URL in a .env file as VITE_GOOGLE_SHEETS_URL=<url>
 *    (see .env.example in the project root).
 */
export function submitOrder(orderData) {
  return postToSheet(GOOGLE_SHEETS_ENDPOINT, { type: 'order', ...orderData }, {
    warnLabel: 'VITE_GOOGLE_SHEETS_URL',
  })
}

/**
 * Submits a contact form message. Reuses the order endpoint by default
 * (rows are tagged type: "contact" so an Apps Script router can send them
 * to a separate tab), or point VITE_GOOGLE_SHEETS_CONTACT_URL at its own
 * deployment/sheet with header row:
 *    Date | Name | Email | Subject | Message
 */
export function submitContactForm(contactData) {
  return postToSheet(GOOGLE_SHEETS_CONTACT_ENDPOINT, { type: 'contact', ...contactData }, {
    warnLabel: 'VITE_GOOGLE_SHEETS_CONTACT_URL',
  })
}
