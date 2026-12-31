# Demo Commerce MCP POC

Standalone sandbox store, separate from the Flutter beauty parlour and CLIP POC. All products, prices and orders fictional; no payment or shipping. Website and MCP server share D1. Browser cart IDs and order IDs are UUIDs; keep them private unless sharing a demo. MCP supports 8 tools: search/get product, create/get cart, add/set item, place_demo_order, get_order. The latter checkout requires explicit `confirmed:true` and is idempotent. Prices are computed server-side in integer paise. No real customer details collected.

## Test

`npm test` (Node 24, built-in SQLite adapter simulates D1 test database). `npm run build` after setting the Site hosting manifest. GitHub Actions runs tests on this folder only. The live deployment uses ChatGPT Sites managed Cloudflare + D1; public directory submission is not included. ChatGPT plugin can be found under Plugins > Personal > Created by you after publishing.

## Interactive MCP App (v2)

The existing search, cart and order tools now reference a self-contained HTML UI resource at `ui://demo-commerce/shop-v2.html`. It renders responsive product cards, recommended matches, search and budget filter, Add to Cart, quantity controls and two-step simulated checkout. All updates use standard MCP Apps host bridge (`ui/initialize`, `tools/call`, `ui/update-model-context`); legacy ChatGPT host API works as a compatibility fallback. Website, data model and MCP plugin identities are unchanged. Product visuals are illustrations, and recommendations use the current filter rather than tracking user behavior. On unrecognized clients text tools still work.

Example ChatGPT prompt: `@Demo Commerce show recommended products under ₹1000 in the interactive shopping widget`. The search tool provides structured data and links to the same public storefront. Order confirmation always requires an explicit second action and does not collect payment or fulfil anything.

### Widget compatibility update
The search tool opens the widget; in-widget filtering calls `search_catalog_data` (no widget resource), avoiding recursive widget mounting. The v3 resource declares the storefront domain, inline display mode, and both current and legacy CSP metadata. Legacy v2 URI remains readable.

### In-chat UI diagnostic
`test_widget_rendering` opens standalone static HTML with a native details toggle, no scripts. `open_compatible_shop` opens the legacy ChatGPT Apps SKU widget MIME format. Both are optional diagnostics; the production standard search widget remains unchanged.

### Backend resource inspection
`inspect_widget_resource` invokes the deployed JSON-RPC resource-read handler locally inside the Worker and returns its response status, MIME type, byte size, SHA-256, metadata and (for static test) HTML. No cart/order state is changed.

### External assets / strict CSP variant
Widget v6 references versioned static JS and CSS served at `/assets/commerce-shop-v6.js` and `/assets/commerce-shop-v6.css`. Its HTML contains no inline script, style block or style attribute. Resource CSP allowlists only the storefront origin. Public static assets may be loaded cross-origin; API and MCP authentication remain unchanged.


### v7 SDK compatibility alignment
Compared the OpenAI MCP App Basics example and the MCP Apps SDK registerAppTool/registerAppResource helpers. The shop advertises both ui.resourceUri and ui/resourceUri, plus the OpenAI compatibility alias. The static diagnostic uses exactly the SDK-style metadata pair, without a custom sandbox domain or external resources. Shop assets retain a narrowly scoped CSP allowlist; old URIs remain readable. This verifies protocol alignment, not actual ChatGPT host rendering.

### v8 CSP handler diagnostic
Every one of the eleven widget click/submit handlers now uses addEventListener instead of event-property assignment. The new HTML resource and JS URL are versioned, with no inline script or HTML event handler. CSP scope and authentication are unchanged. This experiment does not establish the ChatGPT host root cause.

### v9 request tracing
Logs allowlisted MCP method and tool names, resource URIs, and asset paths only. Internal diagnostic reads are labelled separately. No arguments, user IDs, cart data, IP addresses, headers or credentials are logged. A fresh widget/JS resource version avoids confusing cached assets with missing requests. Existing resource aliases remain supported. UI and cart behavior are unchanged.

### v10 bounded diagnostic counters
Seven aggregate counters in the existing D1 database, without event histories, timestamps or identifiers, let the diagnostic tool compare counts before and after one controlled invocation even when the hosting log viewer is empty. Internal resource inspections are excluded. Counter failures never block shopping operations.

### v11 widget domain metadata
Adds the documented app-domain metadata (standard and compatibility alias) without changing the sandbox origin or broadening the CSP. Resource/cache version updated; cart behavior unchanged. See https://developers.openai.com/plugins/build/chatgpt-ui#widget-origins.

### v12 isolated HTML-only render diagnostic
The test_widget_rendering tool requests a separate plain HTML resource containing a genuine test button and native details toggle. It uses no scripts, styles, or external assets, and cannot mutate the cart. Normal shop resources unchanged. Aggregate counters distinguish test tool calls and resource reads.

### v13 self-contained widget and official SDK diagnostic
The default shop URI is versioned to v13 and embeds the same CSS and JavaScript in one HTML resource, rather than loading external assets. A separate diagnostic uses the official @modelcontextprotocol/ext-apps 2.2.0 browser SDK, built with esbuild 0.28.2, with an interactive read-only catalog button. The static v12 test and existing external URLs remain available. No CSP relaxation or auth/data change.

### v15 SDK shopping widget

The shop uses the pinned official MCP Apps SDK for its host connection and cart tool calls. The self-contained v15 resource retains earlier URI aliases and the v13 SDK diagnostic. Validate actual inline rendering in a ChatGPT client after refreshing the plugin connection.
