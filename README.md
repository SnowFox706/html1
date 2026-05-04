# LED Rental Instant Quote Widget

A self-contained, reusable Web Component for embedding LED rental quote calculators on any website.

## Files

- **led-widget.js** — The Web Component (use this for embedding)
- **usage-example.html** — Example page showing how to use the widget
- **led_rental_instant_quote.html** — Original standalone version

## Quick Start

### 1. **Embed on Your Website**

Add two lines of code to any page:

```html
<led-quote-widget></led-quote-widget>
<script src="https://yourdomain.com/led-widget.js"></script>
```

That's it! The widget appears with all styles and functionality included.

### 2. **Handle Quote Events (Optional)**

Listen for user actions:

```javascript
const widget = document.querySelector('led-quote-widget');

widget.addEventListener('book-quote', (e) => {
  console.log('Quote summary:', e.detail.summary);
  // Send to your backend or CRM
});

widget.addEventListener('customize-quote', (e) => {
  console.log('Quote summary:', e.detail.summary);
  // Open support chat or form
});
```

## Deployment Options

### Option A: Host on Your Own Server
1. Upload `led-widget.js` to your web server
2. Reference it from any page: `<script src="https://yourdomain.com/led-widget.js"></script>`

### Option B: CDN (Cloudflare, AWS, etc.)
1. Upload `led-widget.js` to a CDN
2. Use the CDN URL in your script tag

### Option C: npm Package
1. Run `npm publish` (after setting up package.json)
2. Users can install: `npm install led-quote-widget`

### Option D: WordPress Plugin
Wrap the script in a WordPress plugin to make it available to WordPress users.

## Customization

### Change Button Behavior
Modify the event listeners in your embedding code:

```javascript
widget.addEventListener('book-quote', (e) => {
  // Custom booking logic
  fetch('/api/quotes', {
    method: 'POST',
    body: JSON.stringify({ quote: e.detail.summary })
  });
});
```

### Style Customization
The widget uses CSS custom properties that can be overridden:

```html
<style>
  led-quote-widget {
    --color-text-primary: #000;
    --color-text-secondary: #333;
    --border-radius-lg: 12px;
  }
</style>
```

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge) that support:
- Web Components (Custom Elements)
- Shadow DOM
- ES6 JavaScript

## Example Sites

After publishing, websites can embed with:

```html
<!-- On a furniture store site -->
<led-quote-widget></led-quote-widget>
<script src="https://yourdomain.com/led-widget.js"></script>

<!-- On an event planning site -->
<led-quote-widget></led-quote-widget>
<script src="https://yourdomain.com/led-widget.js"></script>

<!-- On your own site -->
<led-quote-widget></led-quote-widget>
<script src="https://yourdomain.com/led-widget.js"></script>
```

## Development

To modify the widget:
1. Edit `led-widget.js`
2. Test in `usage-example.html`
3. Redeploy `led-widget.js` to your hosting

The widget is framework-agnostic and works on any website—no build tools required.