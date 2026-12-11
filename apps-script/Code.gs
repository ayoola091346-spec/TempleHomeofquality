/**
 * ════════════════════════════════════════════════════════════════════
 *  TEMPLE HOME OF QUALITY SNEAKERS — Google Sheets + Apps Script backend
 * ════════════════════════════════════════════════════════════════════
 *
 *  HOW TO INSTALL
 *  1. Open your Google Sheet → Extensions → Apps Script.
 *  2. Delete whatever is in Code.gs, paste this whole file.
 *  3. Change CONFIG.PASSWORD below to your real owner password.
 *     (The site never stores it — Apps Script verifies it server-side.)
 *  4. Run the `setupSheet` function once (toolbar ▸ Run) and approve the
 *     permission prompt. This creates the "Products" tab with headers.
 *  5. Deploy ▸ New deployment ▸ Web app
 *       - Description:  TEMPLE API v1
 *       - Execute as:   Me
 *       - Who has access: Anyone
 *     Copy the /exec URL — that is GOOGLE_APPS_SCRIPT_URL.
 *
 *  IMPORTANT
 *  - After ANY edit to this file: Deploy ▸ Manage deployments ▸
 *    (pencil icon) ▸ Version: New version ▸ Deploy.
 *    Editing alone does not update the live URL.
 *  - Everyone with the URL can READ products (that is the storefront).
 *    Anything that WRITES requires the password and is checked here,
 *    on the server — never in the browser.
 * ════════════════════════════════════════════════════════════════════
 */

const CONFIG = {
  // ⚠️ CHANGE THIS — use a long, unguessable value. Match it in the site config.
  PASSWORD: 'CHANGE_ME_TO_A_STRONG_PASSWORD',

  SHEET_NAME: 'Products',
  ID_PREFIX: 'TMP-',
};

/** Column order of the Products sheet. The frontend reads by header name. */
const HEADERS = [
  'id',
  'name',
  'price',
  'category',
  'description',
  'imageUrl',
  'secondaryImageUrl',
  'sizes',
  'inStock',
  'featured',
  'createdAt',
  // New columns must be appended so existing sheets keep their order.
  'images',
];

/** EU sneaker sizes carried by the demo catalogue. */
const ALLOWED_SIZES = ['38', '39', '40', '41', '42', '43', '44', '45', '46'];

/* ────────────────────────────────────────────────────────────────────
   ENTRY POINTS
   ──────────────────────────────────────────────────────────────────── */

/** GET — public catalog read. /exec?action=getProducts (default) */
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'getProducts';

    if (action === 'ping') {
      return json_({ success: true, message: 'TEMPLE API online', time: new Date().toISOString() });
    }

    if (action === 'getProducts') {
      return json_({ success: true, products: readProducts_() });
    }

    return json_({ success: false, message: 'Unknown action: ' + action });
  } catch (err) {
    return json_({ success: false, message: errorMessage_(err) });
  }
}

/**
 * POST — all writes.
 * Sent as Content-Type: text/plain so the browser skips the CORS preflight
 * (Apps Script cannot answer OPTIONS requests).
 */
function doPost(e) {
  try {
    const body = parseBody_(e);
    const action = String(body.action || '');

    switch (action) {
      case 'verify':
        return json_({ success: passwordOk_(body.password) });
      case 'addProduct':
        return json_(addProduct_(body));
      case 'toggleStock':
        return json_(toggleStock_(body));
      case 'getProducts':
        return json_({ success: true, products: readProducts_() });
      default:
        return json_({ success: false, message: 'Unknown action: ' + action });
    }
  } catch (err) {
    return json_({ success: false, message: errorMessage_(err) });
  }
}

/* ────────────────────────────────────────────────────────────────────
   ACTIONS
   ──────────────────────────────────────────────────────────────────── */

function addProduct_(body) {
  if (!passwordOk_(body.password)) return { success: false, message: 'Invalid password' };

  const p = body.product || {};
  const name = clean_(p.name);
  const images = normalizeImages_(p.images, p.imageUrl, p.secondaryImageUrl);
  const imageUrl = images[0] || '';
  const secondaryImageUrl = images[1] || '';
  const category = clean_(p.category) || 'Uncategorised';
  const description = clean_(p.description);
  const price = normalizePrice_(p.price);
  const sizes = normalizeSizes_(p.sizes);

  if (!name) throw new Error('Product name is required');
  if (!imageUrl) throw new Error('At least one product image is required');
  if (!price || price <= 0) throw new Error('A valid price is required');
  if (!sizes.length) throw new Error('Select at least one available size');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = getSheet_();
    const record = {
      id: CONFIG.ID_PREFIX + Date.now(),
      name: name,
      price: price,
      category: category,
      description: description,
      imageUrl: imageUrl,
      secondaryImageUrl: secondaryImageUrl,
      images: JSON.stringify(images),
      sizes: sizes.join(','),
      inStock: true,
      featured: toBool_(p.featured),
      createdAt: new Date().toISOString(),
    };

    const row = HEADERS.map(function (h) {
      return record[h] !== undefined ? record[h] : '';
    });

    sheet.appendRow(row);
    return { success: true, message: 'Product published', product: rowToProduct_(row) };
  } finally {
    lock.releaseLock();
  }
}

function toggleStock_(body) {
  if (!passwordOk_(body.password)) return { success: false, message: 'Invalid password' };

  const id = clean_(body.id) || clean_(body.productId);
  if (!id) throw new Error('Product id is required');

  const forced = body.inStock === undefined ? null : toBool_(body.inStock);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = getSheet_();
    const values = sheet.getDataRange().getValues();
    const idCol = HEADERS.indexOf('id');
    const stockCol = HEADERS.indexOf('inStock');

    for (let i = 1; i < values.length; i++) {
      if (String(values[i][idCol]) === id) {
        const next = forced === null ? !toBool_(values[i][stockCol]) : forced;
        sheet.getRange(i + 1, stockCol + 1).setValue(next);
        values[i][stockCol] = next;
        return { success: true, product: rowToProduct_(values[i]) };
      }
    }

    return { success: false, message: 'Product not found' };
  } finally {
    lock.releaseLock();
  }
}

/* ────────────────────────────────────────────────────────────────────
   SHEET ACCESS
   ──────────────────────────────────────────────────────────────────── */

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(CONFIG.SHEET_NAME);

  const lastColumn = sheet.getLastColumn();
  const firstRow = lastColumn
    ? sheet.getRange(1, 1, 1, lastColumn).getValues()[0]
    : [];
  const hasHeaders = String(firstRow[0] || '').trim().toLowerCase() === 'id';

  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
    return sheet;
  }

  // Migrate older sheets: append any newly added columns (e.g. images)
  // to the right so existing column positions never shift.
  let width = 0;
  firstRow.forEach(function (cell, index) {
    if (String(cell).trim() !== '') width = index + 1;
  });
  const existing = firstRow.slice(0, width).map(function (cell) {
    return String(cell).trim();
  });
  const missing = HEADERS.filter(function (header) {
    return existing.indexOf(header) === -1;
  });
  if (missing.length) {
    const target = sheet.getRange(1, width + 1, 1, missing.length);
    target.setValues([missing]);
    target.setFontWeight('bold');
  }

  return sheet;
}

function readProducts_() {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  return values
    .slice(1)
    .filter(function (row) {
      return String(row[HEADERS.indexOf('id')]).trim() !== '';
    })
    .map(rowToProduct_);
}

function rowToProduct_(row) {
  const raw = {};
  HEADERS.forEach(function (h, i) {
    raw[h] = row[i];
  });

  const images = normalizeImages_(
    raw.images,
    raw.imageUrl,
    raw.secondaryImageUrl
  );

  return {
    id: String(raw.id || ''),
    name: String(raw.name || ''),
    price: Number(raw.price) || 0,
    category: String(raw.category || ''),
    description: String(raw.description || ''),
    imageUrl: images[0] || '',
    secondaryImageUrl: images[1] || '',
    images: images,
    sizes: String(raw.sizes || '')
      .split(',')
      .map(function (s) {
        return s.trim().toUpperCase();
      })
      .filter(Boolean),
    inStock: toBool_(raw.inStock),
    featured: toBool_(raw.featured),
    createdAt: raw.createdAt ? String(raw.createdAt) : '',
  };
}

/* ────────────────────────────────────────────────────────────────────
   SETUP / UTILITIES
   ──────────────────────────────────────────────────────────────────── */

/** Run once from the editor to create the sheet and headers. */
function setupSheet() {
  const sheet = getSheet_();
  SpreadsheetApp.getActiveSpreadsheet().toast(
    'Sheet "' + CONFIG.SHEET_NAME + '" is ready with ' + HEADERS.length + ' columns.',
    'TEMPLE setup',
    5
  );
  return sheet.getName();
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function parseBody_(e) {
  if (!e) return {};
  const raw = e.postData && e.postData.contents;
  if (!raw) return e.parameter || {};
  try {
    return JSON.parse(raw);
  } catch (_) {
    return e.parameter || {};
  }
}

function passwordOk_(candidate) {
  return typeof candidate === 'string' && candidate.length > 0 && candidate === CONFIG.PASSWORD;
}

function normalizePrice_(value) {
  if (typeof value === 'number') return Math.round(value);
  const digits = String(value || '').replace(/[^0-9.]/g, '');
  const parsed = parseFloat(digits);
  return isNaN(parsed) ? 0 : Math.round(parsed);
}

function normalizeImages_(value, primary, secondary) {
  const list = parseImages_(value).concat([primary, secondary]);
  const unique = [];
  list.forEach(function (src) {
    const url = clean_(src);
    if (url && unique.indexOf(url) === -1) unique.push(url);
  });
  return unique;
}

/** `images` is stored as JSON in one cell; legacy rows are plain URLs. */
function parseImages_(value) {
  if (Array.isArray(value)) return value;
  const text = clean_(value);
  if (!text) return [];
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed;
  } catch (_) {
    /* not JSON — treat as newline-separated URLs */
  }
  return text.split(/\r?\n/);
}

function normalizeSizes_(value) {
  const list = Array.isArray(value) ? value : String(value || '').split(',');
  const unique = [];
  list.forEach(function (s) {
    const size = String(s).trim().toUpperCase();
    if (ALLOWED_SIZES.indexOf(size) !== -1 && unique.indexOf(size) === -1) unique.push(size);
  });
  return unique;
}

function toBool_(value) {
  if (value === true || value === 1) return true;
  if (value === false || value === 0 || value === null || value === undefined) return false;
  const s = String(value).trim().toLowerCase();
  return s === 'true' || s === 'yes' || s === '1' || s === 'in stock';
}

function clean_(value) {
  return String(value === undefined || value === null ? '' : value).trim();
}

function errorMessage_(err) {
  return err && err.message ? err.message : String(err);
}
