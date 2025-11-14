# Troubleshooting White Screen Issue

If you're seeing a white screen when running `npm run dev`, follow these steps:

## Step 1: Check Browser Console
1. Open Chrome DevTools (F12)
2. Go to the Console tab
3. Look for any red error messages
4. Share the error messages you see

## Step 2: Verify Dependencies
```bash
npm install
```

## Step 3: Clear Cache and Reinstall
```bash
rm -rf node_modules
rm -rf .vite
npm install
npm run dev
```

## Step 4: Check if Server is Running
- Look at the terminal where you ran `npm run dev`
- You should see: `Local: http://localhost:5173`
- Make sure you're opening the correct URL in your browser

## Step 5: Check Network Tab
1. Open Chrome DevTools (F12)
2. Go to the Network tab
3. Refresh the page
4. Check if any files are failing to load (red status)

## Step 6: Test Simple Version
If the full app doesn't work, try this simple test:

1. Edit `src/App.jsx` and replace with:
```jsx
import React from 'react'

function App() {
  return (
    <div style={{ padding: '20px', background: '#1e40af', color: 'white', minHeight: '100vh' }}>
      <h1>React is Working!</h1>
    </div>
  )
}

export default App
```

2. Save and refresh the browser
3. If you see "React is Working!", React is fine and the issue is with components
4. If you still see white screen, there's a React setup issue

## Common Issues:

### Issue 1: Tailwind CSS not loading
**Solution:** Check if `tailwind.config.js` and `postcss.config.js` are correct

### Issue 2: Framer Motion error
**Solution:** Try removing framer-motion imports temporarily

### Issue 3: Port already in use
**Solution:** Change port in `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  }
})
```

### Issue 4: Browser cache
**Solution:** 
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Try incognito/private mode

## Still Having Issues?

1. Check the terminal output for errors
2. Check browser console for JavaScript errors
3. Verify all files are saved
4. Make sure you're using Node.js v16 or higher
5. Try: `npm run build` to see if there are build errors
