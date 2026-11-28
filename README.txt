Warung Berkah Jaya PWA update bundle

Files to replace in the repository root: index.html and sw.js. Keep all other files including manifest.webmanifest, lz-string.min.js and icons. Commit both files.

This update adds a stricter full-document print width for 58 mm thermal printing, clearer post-payment next-step button text, and bumps the service-worker cache to v3 so deployed PWA clients can replace the previous cached shell.

After deployment: open the hosted site while online, then fully close/reopen the installed PWA. If still old, use Chrome site settings > storage > clear data for this site, then reopen. This may remove only browser-cached app files; do not clear app data/storage where local sales data is stored.

Printing: select 58 mm thermal paper in the printer driver. Margins None. The app controls content width to 48 mm for edge clearance. Validate with a short test receipt before live use.

Verification: inline JavaScript syntax checked with Node. Physical printer and Android/Windows PWA runtime not available here; not yet deployed.
