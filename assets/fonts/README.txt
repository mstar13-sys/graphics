Local Fonts Directory (assets/fonts)
====================================

By default, index.html and about.html load 'Libre Baskerville' and 'Manrope'
via Google Fonts with clean system serif and sans-serif fallbacks when offline.

To self-host typography completely offline:
1. Place LibreBaskerville-Regular.woff2, LibreBaskerville-Italic.woff2,
   and Manrope-Variable.woff2 in this directory.
2. Uncomment or add @font-face declarations at the top of css/style.css.
