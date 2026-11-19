# ACP Invoice Generator

ACP Invoice Generator is a browser-only invoice workspace for PT. ACP Business Support. The product uses Manrope for headings and Inter for interface text, and follows the restrained navy, blue, and neutral visual language of the official ACP website.

**Product:** ACP Invoice Generator  
**Tagline:** Invoicing, made effortless.  
**Developer:** Alfin Cahya Putra Wibowo

## Technology

- HTML5 and semantic application markup
- CSS3 design tokens, responsive layouts, and A4 print styles
- Vanilla JavaScript ES6+
- LocalStorage
- Google Fonts: Inter and Manrope
- Lucide: minimal outline SVG icons

The icon dependency is loaded directly from `https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js`, matching the external icon library style used by the official ACP website. The application has no build process or backend.

## Features

- English and Indonesian interface, with independent invoice document language
- Persisted light and dark themes
- Dashboard totals and saved-invoice history
- Search, status filtering, and invoice sorting
- Save, edit, duplicate, and delete invoice records
- Sequential invoice numbering
- Draft auto-save and unsaved-change protection
- Company profile persistence
- Validated PNG, JPG, JPEG, and WebP logo uploads up to 2 MB
- Classic, Minimal, Corporate, and Elegant invoice templates
- Line items, item discounts, overall percentage/fixed discounts, tax, and shipping
- IDR, USD, SGD, EUR, MYR, and GBP formatting
- Draft, Sent, Paid, Unpaid, and Overdue statuses
- Purchase order, notes, payment details, terms, and custom footer
- Responsive 1440px, 1280px, 768px, 375px, and 430px layouts
- A4 browser print and Print/Save PDF flow

## Project structure

```text
invoice-generator/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── branding/  Static ACP logos and favicon assets
    ├── images/    Optional static illustration or document assets
    └── icons/     Optional local static icon assets
```

Static ACP branding is different from a user-uploaded company logo. Uploaded logos are previewed and placed directly in the invoice document; they are not sent to a server.

## Local development

Open `index.html` directly in a modern browser, or serve it locally:

```bash
python -m http.server 8080
```

Visit `http://localhost:8080`.

## Customization

### Colors

Edit the CSS custom properties in `style.css` under the design-token and dark-mode sections. `--primary`, `--accent`, `--surface`, `--text`, `--muted`, and `--border` control the ACP visual identity.

### Fonts

Inter is the interface/body font and Manrope is the heading font. Both are loaded in `index.html`. Update the Google Fonts URL and `--font-heading` / `--font-body` only if an intentional font change is required.

### Static branding

Replace `assets/branding/acp-logo.png` for the application logo/favicon. `acp-logo-light.png` is reserved for the optional alternate branding asset. User company logos are uploaded through the Company Profile/editor logo control and stored with draft or invoice data.

### Invoice templates

Add a template name to the template selector in `index.html`, add the matching value to `initTemplateThumbnails()`, and create a corresponding CSS class in the invoice-template section of `style.css`. Keep template calculation logic independent of presentation.

### Languages

Interface strings and document strings are centralized in the `translations` object in `script.js`. Add a language key there, add a matching option in `index.html`, and update document formatting/locale selection where required.

### Calculations

`calculateDraft()` in `script.js` is the single financial calculation source. Item discounts are applied before subtotal, overall fixed or percentage discounts are applied next, tax is calculated on the taxable amount, shipping is added last, and the total is not rounded to an exchange-converted value. Currency switching changes formatting only.

### Default currency and invoice numbering

Change the default currency assignment in `newDraft()` and the numbering format in `nextInvoiceNumber()`. The current format is `INV-YYYY-NNN`.

## LocalStorage

The application uses namespaced browser keys:

- `acp_invoices_v1` for saved invoices
- `acp_draft_v1` for the active auto-saved draft
- `acp_profile` for company profile defaults
- `acp_theme` for light/dark preference
- `acp_language` for interface language
- `acp_document_language` for invoice document language

Data remains in the current browser. Clearing site storage removes invoices, drafts, and preferences. LocalStorage capacity can limit logo size even below the 2 MB input validation.

## Printing

Clicking **Print / Save PDF** calls `window.print()`. The print stylesheet uses A4 paper, hides the dashboard/editor controls, preserves the selected invoice template, and keeps the document in a light print-safe color scheme. This project does not include a server-side or direct-download PDF library.

## Deployment

### GitHub Pages

Push this folder to a GitHub repository, open **Settings → Pages**, select the branch and repository root, and save.

### Vercel

Import the repository into Vercel and deploy as a static site. No framework, install command, or build command is required.

## Known limitations

- There is no remote database or multi-device synchronization.
- No user authentication or audit log is provided.
- Browser LocalStorage has storage and privacy limitations.
- Tax rules vary by jurisdiction and are not interpreted as legal or accounting advice.
- PDF output depends on the browser print dialog and printer capabilities.
- External Google Fonts, Lucide, and official logo assets require network access unless self-hosted.

## Security

Invoice text is escaped before HTML rendering, numeric values are guarded, logo file types and sizes are validated, and invoice data is not uploaded to a third party. Keep the no-upload behavior intact when changing logo or invoice code.

## Copyright

© 2026 ACP Invoice Generator. All rights reserved.
