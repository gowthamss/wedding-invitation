# React Wedding Invitation - Setup Guide

Complete step-by-step guide to set up and run the React wedding invitation project.

## Prerequisites

Make sure you have these installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org)
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)

Verify installation:
```bash
node --version
npm --version
```

---

## Installation Steps

### 1. Navigate to Project Directory

```bash
cd C:\Users\sbudida\personal\wedding-invitation
```

### 2. Install Dependencies

```bash
npm install
```

This will download and install all required packages listed in `package.json`.

**Or with yarn:**
```bash
yarn install
```

### 3. Start Development Server

```bash
npm run dev
```

**Or with yarn:**
```bash
yarn dev
```

Browser will automatically open at `http://localhost:3000`

---

## What You Should See

1. **First load** - Dark intro screen with couple names
2. **Click anywhere** - Cloud doors open, revealing website
3. **Scroll down** - Smooth animations as content enters view
4. **See sections**:
   - Hero with dates
   - Couple information
   - Countdown timer (real-time)
   - Flip cards for events
   - Maps with venue locations
   - Footer

---

## Project Structure

```
src/
├── components/          # React components
│   ├── CloudDoors.jsx   # Animated intro doors
│   ├── Hero.jsx         # Main title section
│   ├── CountdownSection.jsx  # Countdown timer
│   ├── EventsSection.jsx     # Flip card events
│   └── ... (other components)
│
├── hooks/              # Custom React hooks
│   └── useScrollReveal.js  # Scroll animation hook
│
├── App.jsx            # Main component
├── main.jsx           # React entry
└── index.css          # Global styles
```

---

## Common Commands

### Development

```bash
# Start dev server
npm run dev

# Open at specific port
npm run dev -- --port 3001
```

### Production

```bash
# Build optimized version
npm run build

# Preview production build
npm run preview

# Build with source maps
npm run build -- --sourcemap
```

### Utilities

```bash
# List installed packages
npm list

# Update packages
npm update

# Install specific version
npm install package@1.2.3
```

---

## Customization Quick Reference

### 1. Change Couple Names

File: `src/components/CoupleSection.jsx`

```jsx
const COUPLE_DATA = [
  {
    name: 'New Name',
    quals: 'Your qualifications',
    ...
  }
]
```

### 2. Change Event Dates

Files to edit:
- `src/components/EventsSection.jsx` - Event dates/details
- `src/components/CountdownSection.jsx` - Countdown target

```jsx
const target = new Date('2026-07-02T10:45:00')
```

### 3. Change Colors

File: `src/index.css`

```css
:root {
  --green-deep:  #133d24;     /* Primary dark color */
  --gold-bright: #c9980e;     /* Accent color */
  --gold-pale:   #e8c97a;     /* Light accent */
  /* ...etc */
}
```

### 4. Update Venue Information

File: `src/components/MapSection.jsx` and `EventsSection.jsx`

```jsx
const VENUES = [
  {
    name: 'Your Venue',
    address: 'Your Address',
    mapSrc: 'Your OpenStreetMap URL',
    dirUrl: 'Your Google Maps URL',
  }
]
```

### 5. Add Your Photos

File: `src/components/EventsSection.jsx`

```jsx
image: 'https://your-image-url.jpg'
```

---

## Troubleshooting

### Port Already in Use

```bash
# Run on different port
npm run dev -- --port 3001
```

### Module Not Found Error

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Changes Not Showing

```bash
# Hard refresh browser
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)

# Or clear cache and restart dev server
```

### Build Fails

```bash
# Check for syntax errors
npm run build

# Check Node version
node --version  # Should be 16+

# Try clean rebuild
rm -rf dist
npm run build
```

---

## Deploying to Production

### Vercel (Easiest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
# Follow prompts

# Deploy again (for updates)
vercel --prod
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### GitHub Pages

1. Update `vite.config.js`:
```js
export default defineConfig({
  base: '/repository-name/',
  plugins: [react()],
})
```

2. Build and deploy:
```bash
npm run build
# Upload dist/ folder to GitHub Pages
```

### Traditional Hosting

```bash
# Build
npm run build

# Upload dist/ folder to your hosting provider
# (using FTP, SSH, cPanel, etc.)
```

---

## Performance Optimization

### Before Deployment

```bash
# Analyze bundle size
npm install -g vite-plugin-visualizer
npm run build -- --sourcemap

# Check for unused code
npm install -g webpack-bundle-analyzer
```

### Tips

- ✅ Use Vite's built-in optimization (automatic)
- ✅ Optimize images (reduce file size)
- ✅ Lazy load iframes
- ✅ Cache static assets
- ✅ Enable gzip compression on server

---

## Browser DevTools Tips

### Check for Errors
1. Open DevTools: `F12` or `Right-click → Inspect`
2. Go to **Console** tab
3. Look for red error messages

### Debug React
1. Install [React DevTools Extension](https://react-devtools-tutorial.vercel.app/)
2. Open DevTools
3. Go to **Components** tab to see React component tree

### Monitor Performance
1. Open DevTools
2. Go to **Performance** tab
3. Click Record → Interact with page → Stop
4. Analyze performance metrics

---

## Environment Variables

If you need to add configuration:

1. Create `.env` file in project root:
```
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Wedding Invitation
```

2. Access in code:
```jsx
const apiUrl = import.meta.env.VITE_API_URL
```

---

## Development Workflow

### Recommended Flow

1. **Make changes** in `src/` files
2. **Save file** (Vite hot-reloads automatically)
3. **Check browser** for changes
4. **Test responsiveness** (F12 → Toggle device toolbar)
5. **Check console** for errors
6. **Build** when ready: `npm run build`
7. **Deploy** to production

### Git Workflow

```bash
# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: React wedding invitation"

# Add remote
git remote add origin https://github.com/yourusername/wedding-invitation

# Push to GitHub
git push -u origin main
```

---

## Getting Help

### Common Issues

| Issue | Solution |
|-------|----------|
| **Blank page** | Check console for errors (F12) |
| **Styles not loading** | Clear cache and hard refresh |
| **Slow performance** | Reduce particles, check images |
| **Door animation stutters** | Close other tabs, update browser |
| **Countdown wrong** | Check time zone settings, browser time |

### Resources

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **MDN Web Docs**: https://developer.mozilla.org
- **Stack Overflow**: Search for your error message

### Getting Support

1. Check browser console (F12 → Console)
2. Read error message carefully
3. Search error on Google
4. Check README.md for more info
5. Review code comments in component files

---

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. ✅ Customize couple names and dates
4. ✅ Update venue information
5. ✅ Add your photos
6. ✅ Test on mobile (DevTools toggle)
7. ✅ Build for production: `npm run build`
8. ✅ Deploy to hosting

---

## Useful Links

- **Google Fonts**: https://fonts.google.com - Change fonts
- **Unsplash**: https://unsplash.com - Free images
- **Pexels**: https://pexels.com - More free images
- **Google Maps**: https://maps.google.com - Get directions URLs
- **OpenStreetMap**: https://openstreetmap.org - Get map embeds

---

**Happy coding! 🚀**

For more details, see README.md or explore the component files.

---

Last Updated: 2026-05-15
