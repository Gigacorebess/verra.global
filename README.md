# verra.global

Static marketing site for **VCMX** (Verra Critical Minerals Transaction Desk), operated by VERRA GLOBAL F.Z.E.
Plain HTML + `assets/site.css` + `assets/site.js`. No build step. Design ported from the BENE LLC site.

Run locally: `python -m http.server 8787` in this folder, then open http://localhost:8787.

## Pages
`index` · `about` (company, founder) · `platform` (VCMX desk) · `protocol` (7 stages) · `commodities` · `textiles` · `contact` (requirement form) · `privacy`

## Before launch
- [ ] Contact form posts to FormSubmit, which delivers to info@verrafze.com. Submit the form once and click the activation email that arrives in that inbox.
- [ ] Confirm the legal relationship between Verra Global, VCMX, BENE LLC and GigaCore.
- [ ] Legal review of the "transaction execution" wording.
- [ ] Logo/wordmark: "verra" is currently rendered as text.
- [ ] Privacy policy before the form collects data.

## Prices page
`prices.html` shows only offers the owner approved for publication. Each price cell carries `data-until` (last valid day, UAE time) and `data-price`; `assets/site.js` shows the price up to that date, otherwise the cell stays "Request a quote". To renew an offer, change `data-until` (and `data-price`) and push. Market charts are TradingView embeds and update by themselves.

## Never publish
Counterparty or supplier names, supplier/buyer prices, prices other than the approved offers on `prices.html`, markups, commissions, LOI/FCO/COA terms, credentials, phone numbers or personal emails, HS codes as authoritative, and isotope/He-3 categories.
