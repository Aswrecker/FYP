# Tailwind CSS Setup - Troubleshooting

If CSS is not showing in your live server, follow these steps:

## Step 1: Verify Tailwind Installation

Make sure Tailwind CSS v3 is installed:
```bash
cd frontend
npm list tailwindcss
```

Should show: `tailwindcss@3.x.x`

## Step 2: Restart Dev Server

**IMPORTANT:** You MUST restart your dev server for Tailwind to work:

1. Stop the current dev server (Press `Ctrl+C` in the terminal)
2. Start it again:
```bash
cd frontend
npm run dev
```

## Step 3: Verify Configuration Files

Make sure these files exist and are correct:

1. **frontend/tailwind.config.js** - Should have content paths
2. **frontend/postcss.config.js** - Should have tailwindcss and autoprefixer
3. **frontend/src/index.css** - Should have @tailwind directives
4. **frontend/src/main.jsx** - Should import './index.css'

## Step 4: Check Browser Console

Open browser DevTools (F12) and check:
- Are there any errors in the console?
- In the Network tab, is `index.css` being loaded?
- Check if CSS classes are being applied in the Elements inspector

## Step 5: Clear Cache and Hard Refresh

1. Clear browser cache: `Ctrl+Shift+Delete`
2. Hard refresh: `Ctrl+F5` or `Ctrl+Shift+R`

## Common Issues

### Issue: Tailwind classes not working
**Solution:** Restart the dev server after installing/configuring Tailwind

### Issue: Styles not appearing
**Solution:** 
- Verify `./src/index.css` is imported in `main.jsx`
- Check that `@tailwind` directives are in `index.css`
- Ensure content paths in `tailwind.config.js` match your file structure

### Issue: PostCSS errors
**Solution:** Make sure `postcss.config.js` has the correct format:
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

## Quick Test

Add this to any component to test if Tailwind is working:
```jsx
<div className="bg-red-500 text-white p-4">
  If this is red with white text, Tailwind is working!
</div>
```

If you see the red background, Tailwind is configured correctly!




