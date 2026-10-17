# Google Sheets Integration Guide for KR Net Makers

This guide enables storing all B2B Custom Quote Requests directly into a Google Sheet in real time.

---

## Step 1: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.new) and create a new blank spreadsheet.
2. Name it: **`KR Net Makers - B2B Quote Inquiries`**.
3. In the first row (**Row 1**), add the following column headers:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Timestamp** | **Quote Reference** | **Full Name** | **Email** | **Phone / WhatsApp** | **Company** | **Country** | **Sport Application** | **Twine Thickness** | **Material** | **Area (m²)** | **Project Notes / Custom Specs** | **Estimated Price** |

---

## Step 2: Add Google Apps Script

1. In your Google Sheet, click **Extensions** in the top menu, then select **Apps Script**.
2. Select everything in the editor (Ctrl+A), **Delete it completely**, and paste ONLY the JavaScript code below (do **NOT** include the backticks ` ``` `):

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getActiveSheet();

    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else if (e.parameter) {
      data = e.parameter;
    }

    var nextRow = sheet.getLastRow() + 1;
    var row = [
      new Date(),
      data.quoteReference || '',
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.company || '',
      data.country || '',
      data.sportApplication || '',
      data.cordThickness || '',
      data.material || '',
      data.quantitySqm || '',
      data.notes || '',
      data.estimatedPrice || ''
    ];

    sheet.getRange(nextRow, 1, 1, row.length).setValues([row]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success", row: nextRow }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Optional GET test function to verify deployment in browser
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "active", message: "KR Net Makers Google Sheet Endpoint Ready" }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Click the **Save** (💾) icon.

---

## Step 3: Deploy as Web App

1. In the top right of the Apps Script editor, click **Deploy** > **New deployment**.
2. Click the gear icon (⚙️) next to *Select type* and choose **Web app**.
3. Configure the deployment settings:
   - **Description**: `KR Net Makers Quotes Collector`
   - **Execute as**: `Me (your_email@gmail.com)`
   - **Who has access**: **`Anyone`** *(Crucial: must be "Anyone" so the website can submit leads without Google login)*
4. Click **Deploy**.
5. Copy the **Web App URL** (it looks like: `https://script.google.com/macros/s/AKfycbx.../exec`).

---

## Step 4: Connect to KR Net Makers

Open the file `.env` in the root of the project and paste your URL:

```env
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/AKfycbxYOUR_DEPLOYED_SCRIPT_ID/exec
```

Restart or run your app (`npm run dev`). Every time a customer submits a quote, a new row will be appended to your Google Sheet instantly!
