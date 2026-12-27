# Locker Kit

![Original fan-inspired decorative folio illustration](assets/locker-kit.webp)

Arrange fictional school-supply tokens in six locker slots, enforce unique item placement and undo the last change.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Six private slots initially two sample items. Click slot sets selected native item or empty Remove. Reject if nonempty selection exists in another slot; already equal value no-op. Accepted edits snapshot full array. Clear records snapshot then empties all, can Undo restore. Summary count nonempty. No actual lockers, belongings, security/access or inventory.

## Worked interaction

Default selected item already present; click other empty slot, count2 and duplicate status. Select Pencil case and click second slot →3. Clear →0; Undo restores3. Undo again returns2. No real locker activity.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](locker-kit.js), [stylesheet](locker-kit.css) and its source illustration path. This is a fictional independent winter school stationery and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/ramparts-locker-kit@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/ramparts-of-ice-fan-ui/releases/download/locker-kit-v0.1.0/brajesh31-dev-ramparts-locker-kit-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
