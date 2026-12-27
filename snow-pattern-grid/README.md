# Snow Pattern Grid

![Original fan-inspired decorative folio illustration](assets/snow-pattern-grid.webp)

Fill a 4×4 pixel pattern by matching model row and column totals; undo any edit and verify a completed solution.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private 4×4 binary tile array, target row totals2,1,2,1 and columns2,1,1,2. Click records previous array then toggles. Draw computes row/column sums and exact all-match verdict (not unique hidden picture); summary filled count. Undo restores snapshot, Clear empties and deletes history. Fictional local number puzzle only.

## Worked interaction

Fill cells1,4,5,10,11,16: row totals2,1,2,1; columns2,1,1,2, result All clues match! Undo removes latest fill and mismatch. Clear returns0. No actual snow or real-world inference.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](snow-pattern-grid.js), [stylesheet](snow-pattern-grid.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-snow-pattern-grid@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/snow-pattern-grid-v0.1.0/brajesh31-dev-ramparts-snow-pattern-grid-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
