PNBCA site — local dev & build helpers

Quick commands

- Serve the site locally:

```bash
npm run serve
```

- Precompress CSS/JS with Brotli and gzip (creates `.br` and `.gz` alongside files):

```bash
npm run precompress
```

- Run Lighthouse (run a local server first):

```bash
npm run serve
# in another terminal
npx lighthouse http://localhost:5000 --view
```

Server notes
 
- Configure your static server (nginx, Apache, CDN) to serve `.br` when `Accept-Encoding: br` is present, otherwise `.gz`, otherwise the original file.
- Set `Vary: Accept-Encoding` and long `Cache-Control` headers for `styles.css` and `main.js`.

Example nginx snippet (conceptual):
 
```
gzip on;
gzip_types text/css application/javascript text/html application/json;
brotli on;
brotli_types text/css application/javascript text/html application/json;
# serve precompressed files when present (configuration varies by setup)
```

Membership automation

The site now includes a membership application form for Life/General/Patron membership. To enable live payment, webhook, Google Sheets, Gmail and WhatsApp confirmation automation, add a script immediately before the page loads:

```html
<script>
 window.PNBCA_MEMBERSHIP_CONFIG = {
   webhookUrl: 'https://example.com/api/membership/webhook',
   googleSheetUrl: 'https://script.google.com/macros/s/AKfycb.../exec',
   emailTo: 'membership@pnbca.org',
   whatsappNumber: '919876543210',
   paymentGatewayUrl: 'https://example.com/pay/membership'
 };
</script>
```

If the webhook or Google Sheet endpoints are not configured, the form falls back to saving each application to `localStorage` and shows a friendly status message so the workflow still works in local or staging environments.
