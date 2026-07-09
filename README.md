# Hurix.com redesign — UX design test

Mobile-first redesign of hurix.com. Live: **https://hurix.netlify.app**

Open `index.html` (the landing page) to navigate everything.

## Structure

```
index.html            Landing page — links every deliverable
designs/              Hi-fi screens + user flow + deck (HTML)
  01-home.html          Homepage with conversational AI layer
  02-nav.html           Header + mega menu
  03-solution.html      Solution page (workforce learning)
  04-leadgen.html       Lead-gen demo booking sheet
  flow.html             User-flow diagram
  deck.html             11-slide walkthrough
  tokens.css            Design system (Poppins, single blue accent)
docs/                 Themed strategy + audit (HTML source of the PDFs)
pdf/                  Deliverable PDFs
  Hurix_Redesign_UX_Test_Anurag.pdf   Full submission deck
  Hurix_UX_Strategy_Anurag.pdf        UX strategy
  Hurix_Experience_Audit_Anurag.pdf   Experience audit
assets/               Logo, client marks, self-hosted fonts, deck imagery
```

## Notes

- One type family (Poppins), one blue accent (#1A9CD8); real scraped brand assets.
- Screens render inside an iPhone frame on desktop and fill the viewport on phones.
- PDFs are generated from the HTML in `designs/` and `docs/`.

*Anurag Adhikari · July 2026*
