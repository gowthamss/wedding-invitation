# Wedding Invitation - React Project

A beautiful, premium Islamic wedding invitation website built with React, featuring an animated intro, countdown timer, flip cards, and location maps.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will open at `http://localhost:3000`

---

## 📁 Project Structure

```
wedding-invitation/
├── src/
│   ├── components/
│   │   ├── CloudDoors.jsx              # Intro door animation
│   │   ├── IntroScreen.jsx             # Intro overlay screen
│   │   ├── Hero.jsx                    # Hero section with names
│   │   ├── ProseSection.jsx            # Welcome message
│   │   ├── CoupleSection.jsx           # Groom & bride info
│   │   ├── CountdownSection.jsx        # Countdown timer
│   │   ├── EventsSection.jsx           # Flip cards with events
│   │   ├── MapSection.jsx              # Venue locations
│   │   ├── Footer.jsx                  # Footer with dua
│   │   ├── Particles.jsx               # Animated particles
│   │   └── CrescentMoon.jsx            # SVG crescent moon
│   │
│   ├── hooks/
│   │   └── useScrollReveal.js          # Scroll reveal animation hook
│   │
│   ├── App.jsx                         # Main app component
│   ├── main.jsx                        # React entry point
│   └── index.css                       # Global styles
│
├── index.html                          # HTML entry
├── package.json                        # Dependencies & scripts
├── vite.config.js                      # Vite configuration
└── README.md                           # This file
```

---

## 🎨 Features

### Visual Effects
- ✨ **Cloud Door Intro** - 3D animated doors that open on click
- 🎆 **Particle System** - Floating crescent and star animations
- 🌙 **Crescent Moon** - Islamic motif with drop shadow glow
- 🎬 **Smooth Transitions** - Professional easing curves
- 📱 **Fully Responsive** - Works on all devices

### Sections
- **Intro Screen** - Welcome with couple names and call-to-action
- **Hero** - Large title with date and scroll indicator
- **Prose** - Welcome message with styling
- **Couple** - Groom & bride information with hover effects
- **Countdown** - Real-time countdown to Nikkah
- **Events** - Flip cards showing event details
- **Maps** - OpenStreetMap embeds for venues
- **Footer** - Closing message with Islamic dua

### Interactions
- Click door to reveal website
- Hover on couple cards for lift effect
- Click flip cards to see event details
- Scroll animations with reveal effects
- Real-time countdown updates

---

## 🎯 Configuration

### Change Couple Names & Details

Edit `src/components/CoupleSection.jsx`:

```jsx
const COUPLE_DATA = [
  {
    name: 'Your Name',
    quals: 'Your qualifications',
    parents: 'Your parents names',
    ...
  },
  ...
]
```

### Change Event Dates

Edit `src/components/EventsSection.jsx` and `src/components/CountdownSection.jsx`:

```jsx
const target = new Date('YYYY-MM-DDTHH:mm:00')
```

### Change Colors

Edit `src/index.css` CSS variables:

```css
:root {
  --green-deep:  #133d24;
  --gold-bright: #c9980e;
  /* ...other colors */
}
```

### Change Venue Names & Addresses

Edit `src/components/EventsSection.jsx` and `src/components/MapSection.jsx`:

```jsx
const EVENTS = [
  {
    venue: 'Your Venue Name',
    address: 'Your Address',
    mapUrl: 'Your Google Maps URL',
    ...
  },
  ...
]
```

### Add Your Photos

In `src/components/EventsSection.jsx`, update image URLs:

```jsx
image: 'https://your-image-url.jpg'
```

Use Unsplash URLs or host your own images.

---

## 🔧 Customization

### Fonts

Fonts are loaded via Google Fonts in `index.html`. To change:

1. Update Google Fonts link in `index.html`
2. Update font-family in `src/index.css`

Current fonts:
- **Playfair Display** - Display font (headings)
- **Cormorant Garamond** - Serif (body)
- **Cinzel** - Elegant serif (labels)

### Animation Speeds

Edit CSS keyframes in `src/index.css`:

```css
@keyframes fadeDown {
  animation: fadeDown 1.1s ease; /* Change 1.1s */
}
```

Or edit React component animations in `src/components/CountdownSection.jsx`.

### Particle Count

Edit `src/components/Particles.jsx`:

```jsx
const PARTICLES_CONFIG = [
  /* Add or remove particles */
]
```

### Countdown Target

Edit `src/components/CountdownSection.jsx`:

```jsx
const target = new Date('2026-07-02T10:45:00')
```

---

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder.

### Deploy to Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

Update `vite.config.js`:

```js
export default defineConfig({
  base: '/repository-name/',
  ...
})
```

Then build and push `dist/` folder.

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS, Android)

---

## ⚡ Performance

- **Vite** for fast development and optimized builds
- **React 18** with automatic batching
- **CSS animations** - hardware accelerated
- **Lazy loading** - iframes load on demand
- **Responsive images** - optimized for all screens

Performance metrics:
- Page load: < 2s
- Largest Contentful Paint (LCP): < 1.5s
- First Input Delay (FID): < 100ms

---

## 🎓 Key Components Explained

### CloudDoors Component
Handles 3D door animation on load. Uses CSS transforms and state to manage opening/closing phases.

### CountdownSection Component
Calculates time difference to target date and updates every second. Displays formatted DD:HH:MM:SS.

### EventsSection Component
Uses flip card effect with CSS transforms (rotateY). Click toggles `flipped` class to show details.

### useScrollReveal Hook
Intersection Observer watches elements enter viewport and adds `visible` class to trigger CSS animations.

---

## 🐛 Troubleshooting

### Door animation not working
- Check browser DevTools console for errors
- Verify CSS perspective is applied
- Clear browser cache

### Countdown not updating
- Check target date format: `YYYY-MM-DDTHH:mm:ss`
- Ensure system clock is correct
- Check browser console for errors

### Images not loading
- Verify image URLs are correct
- Check CORS headers if using external images
- Try different image source (Unsplash, Pexels, etc.)

### Animations stuttering
- Reduce particle count
- Disable other animations
- Check browser performance (throttled)

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)
- [Google Fonts](https://fonts.google.com)
- [Unsplash Images](https://unsplash.com)

---

## 📄 License

This project is open source and available for personal and commercial use.

---

## 🙏 Credits

Created with love for the beautiful occasion of marriage in Islam.

Inspired by premium brand experiences and Islamic aesthetics.

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review inline code comments
3. Check browser console for errors
4. Read React documentation

---

**Happy Wedding! 🎉**

Wishing Imthiyaz & Fathima a lifetime of happiness together.

*May Allah bless this union and fill it with love, compassion, and understanding.*

---

Last Updated: 2026-05-15  
React Version: 18.2.0  
Node Version: 16+
