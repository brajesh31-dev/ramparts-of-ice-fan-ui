# Library Return

![Original fan-inspired decorative folio illustration](assets/library-return.webp)

Calculate the fictional return deadline from a checkout date and selected loan duration, plus a modeled renewal, including leap-day and year rollover.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native date, chosen model duration7/14/21 and renewal checkbox. When nonempty constructs local fictional UTC date arithmetic and adds integer days plus7 renewal if checked, outputs ISO due. Missing date sets error and returns null without updating old result; later valid render does not clear error. Existing local JSON save only if valid, no actual loan, calendar, official return date or notification.

## Worked interaction

Default fictional date2026-12-23 and7 days gives2026-12-30. Toggle renewal →2027-01-06 and14 MODEL DAYS. Clear date →error, previous due remains. Set neutral model date2026-12-24 restores date output. No exported file or real loan.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](library-return.js), [stylesheet](library-return.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-library-return@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/library-return-v0.1.0/brajesh31-dev-ramparts-library-return-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
