# Snowy Route Map: visual system and customization

[Stylesheet](../snowy-route-map.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original abstract SVG viewBox with named circles and connecting decorative lines, dashed local closed connection. Keep text readout independent of color, no real map rendering or navigation information.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed five invented school-label nodes with six undirected decorative graph connections. Native from/to select and closure flag update a fixed local toy graph; shows the chosen connected label sequence and hop count. Closing Gate–Hall removes only that abstract connection while drawing it dashed. Equal endpoints produce one label and zero hops. No real geography, navigation, targeting, trip planning or safe travel guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
