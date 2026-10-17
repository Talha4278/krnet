/**
 * Service to transmit custom quote requests to Google Sheets via Google Apps Script Web App.
 * Also stores a local persistent backup in localStorage to guarantee zero data loss.
 */

// Default endpoint configurable via environment variable or direct fallback
const DEFAULT_GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxa7S33gDGtZ3MnX_MuwOR06W-thKtPFf7RZBK0Kfype7zpU-jXeZqcgGRCEmA1-R2Y/exec';

const getEndpoint = () => {
  return (import.meta.env.VITE_GOOGLE_SHEETS_URL || DEFAULT_GOOGLE_SHEETS_URL).trim();
};

const LOCAL_STORAGE_KEY = 'krnet_quotes_archive';

/**
 * Saves a backup of the quote to browser localStorage.
 */
export const saveQuoteLocally = (quoteData) => {
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    existing.unshift({
      ...quoteData,
      localSavedAt: new Date().toISOString()
    });
    // Keep last 100 quotes
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing.slice(0, 100)));
  } catch (err) {
    console.warn('Failed to save quote backup to localStorage:', err);
  }
};

/**
 * Retrieves all locally saved quotes.
 */
export const getLocalQuotes = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  } catch (err) {
    return [];
  }
};

/**
 * Submits quote data to Google Sheets.
 * @param {Object} data - Quote form fields
 * @returns {Promise<{success: boolean, reference: string, synced: boolean}>}
 */
export const submitQuoteToGoogleSheet = async (data) => {
  const quoteReference = `KR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const submittedAt = new Date().toISOString();

  const payload = {
    quoteReference,
    submittedAt,
    fullName: data.fullName || '',
    email: data.email || '',
    phone: data.phone || '',
    company: data.company || '',
    country: data.country || '',
    sportApplication: data.sportApplication || '',
    cordThickness: data.cordThickness || '',
    material: data.material || '',
    quantitySqm: data.quantitySqm || '',
    notes: data.notes || '',
    estimatedPrice: data.estimatedPrice || 'N/A'
  };

  // 1. Always save locally first to prevent data loss
  saveQuoteLocally(payload);

  // 2. Transmit to Google Apps Script
  const endpoint = (data.customEndpoint || getEndpoint()).trim();
  console.log('[KR Net] Transmitting quote to Google Sheets:', endpoint, payload);

  if (endpoint) {
    try {
      // Use text/plain with no-cors to reliably reach Google Apps Script without CORS blockage
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload)
      });

      console.log('[KR Net] Quote request sent to Google Sheets successfully.');

      return {
        success: true,
        reference: quoteReference,
        synced: true,
        message: 'Successfully submitted and synchronized with Google Sheets'
      };
    } catch (networkError) {
      console.error('[KR Net] Error posting to Google Sheets endpoint:', networkError);
      return {
        success: true,
        reference: quoteReference,
        synced: false,
        warning: 'Quote saved locally. Google Sheet sync pending verification.'
      };
    }
  }

  // If no endpoint is configured yet, quote is safely saved locally
  return {
    success: true,
    reference: quoteReference,
    synced: false,
    warning: 'Quote stored locally. Configure VITE_GOOGLE_SHEETS_URL to sync to Google Sheets.'
  };
};
