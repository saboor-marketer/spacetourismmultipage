# Space Tourism Multi-Page Website

A responsive, interactive space tourism website built with HTML, CSS, and JavaScript.

## Features

- **Multi-page navigation**: Home, Destinations, Crew, and Technology pages
- **Tab-based content switching**: Each section has interactive tabs to view different content
- **Responsive design**: Optimized for desktop, tablet, and mobile devices
- **Hover states**: All interactive elements have smooth hover animations
- **Mobile-friendly**: Hamburger menu for mobile navigation
- **Smooth animations**: Fade-in effects and floating planet animation

## How to Run

Simply open `index.html` in your web browser. No build process or server required.

Alternatively, you can use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Project Structure

- `index.html` - Main HTML structure with all pages
- `style.css` - Complete styling with responsive design
- `script.js` - JavaScript for interactivity and tab switching
- `data.json` - Data file for content (can be used for alternative implementations)

## Pages

1. **Home**: Introduction with explore button to navigate to destinations
2. **Destinations**: View 4 different space destinations (Moon, Mars, Europa, Titan)
3. **Crew**: Meet the 4 crew members with their roles and bios
4. **Technology**: Learn about 3 space technologies (Launch Vehicle, Spaceport, Space Capsule)

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, CSS Animations)
- Vanilla JavaScript
- Responsive design with media queries

## Customization

You can customize the content by:
- Editing the `data` object in `script.js` for quick changes
- Modifying `data.json` if implementing a data-driven approach
- Updating CSS variables in `style.css` for color scheme changes
- Replacing placeholder images with your own assets

## Browser Compatibility

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge
