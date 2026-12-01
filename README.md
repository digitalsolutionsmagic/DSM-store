# DSM-store

Landing page for DigitalSolutions. The site lives in `public/` and is deployed to Cloudflare Workers (static assets) by `wrangler.jsonc` on every push to `main`.

To change a product, price or payment link, edit `public/index.html`.

## SEO and links

- Every product has its own page in `public/products/<id>/index.html` (title, description, Product schema). `public/sitemap.xml` and `public/robots.txt` list them.
- The canonical URL, Open Graph tags, JSON-LD, sitemap and robots.txt currently use the workers.dev address. When a custom domain is connected, replace that base URL in all of those files.
- Payaion links expire after 28 days. When you renew one, update its `href` in `public/index.html` and in its product page, and update the `EXP` dates in both the script at the bottom of `public/index.html` and `public/buy.js`.
