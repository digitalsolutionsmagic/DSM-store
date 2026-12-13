# DSM-store

Landing page for DigitalSolutions. The site lives in `public/` and is deployed to Cloudflare Workers (static assets) by `wrangler.jsonc` on every push to `main`.

Live storefront: https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/

## SEO and links

- Every product has its own page in `public/products/<id>/index.html` (title, description, Product schema). `public/sitemap.xml` and `public/robots.txt` list them.
- The canonical URL, Open Graph tags, JSON-LD, sitemap and robots.txt currently use the workers.dev address. When a custom domain is connected, replace that base URL in all of those files.
- Payaion links expire after 28 days. When you renew one, update its `href` in `public/index.html` and in its product page, and update the `EXP` dates in both the script at the bottom of `public/index.html` and `public/buy.js`.

## Product catalogue

These are the public, crawlable product landing pages on the storefront:

- [Lead Enrichment & Cleanup MCP Server](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/lead-enrichment/)
- [Airdrop Tracker](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/airdrop-tracker/)
- [Cold Email Personalizer](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/cold-email/)
- [Cash Visibility](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/cash-visibility/)
- [Agency OS](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/agency-os/)
- [Freelancer Tracker](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/freelancer-tracker/)
- [Smart Business Toolkit](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/smart-business/)
- [Creator Planner](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/creator-planner/)
- [Sales Playbook](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/sales-playbook/)
- [Reels Bundle](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/reels-bundle/)
- [Budget Binder](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/budget-binder/)
- [Meal Planner](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/meal-planner/)
- [Budget Planner](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/budget-planner/)
- [USDC Income & Tax Tracker](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/usdc-income-tracker/)
- [1099-DA Cost Basis Tracker](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/1099-da-cost-basis/)
- [GLP-1 Tracker](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/glp-1-tracker/)
- [365 Journal Prompts Printable](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/journal-prompts/)
- [GLP-1 Meal Planner](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/glp-1-meal-planner/)
- [High-Protein Meal Plan](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/products/high-protein-meal-plan/)

[View the XML sitemap](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/sitemap.xml) · [View the storefront](https://throbbing-water-9fc1.digitalsolutionsmagic.workers.dev/)
