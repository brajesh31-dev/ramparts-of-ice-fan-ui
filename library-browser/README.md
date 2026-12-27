# Library Browser

![Original fan-inspired decorative folio illustration](assets/library-browser.webp)

Search a fictional school library by title and shelf, sort by page count, and inspect the selected book’s details.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Five fixed fictional title records with category/page count. Search literal lowercased substring of title only, shelf exact filter or All, copy sorted by title localeCompare or ascending page count. Clicking a visible title writes detail; subsequent search/filter/sort redraw buttons without clearing prior detail. Clear resets fields and detail prompt. No external library lookup, real book data or account.

## Worked interaction

Select first visible title to show detail. Filter Study, sort Pages →Algebra notes first. Enter unmatched query,0 BOOKS; previous selected detail retained. Clear resets all five and Select a book. No real borrowing.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](library-browser.js), [stylesheet](library-browser.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-library-browser@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/library-browser-v0.1.0/brajesh31-dev-ramparts-library-browser-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
