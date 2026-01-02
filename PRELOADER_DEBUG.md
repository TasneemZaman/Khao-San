# Preloader Troubleshooting

## If the preloader is not showing:

### Option 1: Clear Browser Session Storage
1. Open your browser DevTools (F12 or Cmd+Option+I on Mac)
2. Go to the "Application" or "Storage" tab
3. Find "Session Storage" on the left sidebar
4. Click on "http://localhost:3003"
5. Right-click and select "Clear"
6. Refresh the page (Cmd+R or Ctrl+R)

### Option 2: Use Incognito/Private Mode
- Open the site in an incognito/private window
- The preloader will always show in a new incognito session

### Option 3: Hard Refresh
- Mac: Cmd + Shift + R
- Windows/Linux: Ctrl + Shift + R

## How the Preloader Works

The preloader only shows ONCE per browser session:
- First visit → Preloader shows
- Navigate to other pages → No preloader
- Close browser and come back → Preloader shows again

This prevents annoying users with repeated preloaders while browsing.

## To Force Preloader on Every Page Load

If you want to see it every time during development, you can temporarily comment out this line in `app/layout.tsx`:

```typescript
// Comment this out to always show preloader
// const hasSeenPreloader = sessionStorage.getItem("preloaderShown");
```
