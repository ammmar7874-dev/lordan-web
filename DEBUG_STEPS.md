# Debug Steps for White Screen

## Step 1: Check Browser Console
1. Open Chrome DevTools (Press F12)
2. Go to the **Console** tab
3. Look for any **red error messages**
4. **Copy and share the error messages** you see

## Step 2: Check if Server is Running
1. Look at your terminal where you ran `npm run dev`
2. You should see something like:
   ```
   VITE v5.0.0  ready in 500 ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```
3. Make sure you're opening `http://localhost:5173` in your browser

## Step 3: Test Simple Version

Temporarily replace `src/App.jsx` with this simple version:

```jsx
import React from 'react'

function App() {
  console.log('App is rendering!')
  return (
    <div style={{ 
      padding: '40px', 
      background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #6366f1 100%)',
      minHeight: '100vh',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>LORDAN</h1>
      <p style={{ fontSize: '24px' }}>React is working!</p>
      <p>If you see this, React is rendering correctly.</p>
      <p>Check the browser console (F12) for any errors.</p>
    </div>
  )
}

export default App
```

Then:
1. Save the file
2. Refresh your browser
3. **Do you see the blue gradient background with "LORDAN" text?**
   - **YES**: React is working, the issue is with components
   - **NO**: There's a React setup issue

## Step 4: Check Network Tab
1. Open Chrome DevTools (F12)
2. Go to the **Network** tab
3. Refresh the page (F5)
4. Look for any files with **red status** (failed to load)
5. Check if `main.jsx` and `index.css` are loading

## Step 5: Clear Cache
1. Close all browser tabs with localhost
2. Stop the dev server (Ctrl+C in terminal)
3. Run:
   ```bash
   npm run dev
   ```
4. Open a **new incognito/private window**
5. Go to `http://localhost:5173`

## Step 6: Verify Files
Make sure these files exist:
- ✅ `index.html` (in root folder)
- ✅ `src/main.jsx`
- ✅ `src/App.jsx`
- ✅ `src/index.css`
- ✅ `vite.config.js`
- ✅ `tailwind.config.js`
- ✅ `postcss.config.js`

## Common Issues and Solutions

### Issue: Port 5173 is already in use
**Solution:** Change port in `vite.config.js`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
```

### Issue: Tailwind CSS not loading
**Solution:** Check if `tailwind.config.js` has correct content paths

### Issue: JavaScript errors
**Solution:** Check browser console for specific error messages

### Issue: React not mounting
**Solution:** Check if `#root` element exists in `index.html`

## Still Having Issues?

Please share:
1. **Browser console errors** (screenshot or copy-paste)
2. **Terminal output** when running `npm run dev`
3. **What you see** in the browser (white screen, error message, etc.)
4. **Steps you've tried** from above
