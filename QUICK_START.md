# Quick Start Guide - Raymaizing Website

## 🚀 Start Development Server

```bash
cd web_raymaizing
npm run dev
```

Atau manual:
```bash
npx http-server -p 8081 -o index.html -c-1
```

Website akan terbuka otomatis di: **http://localhost:8081**

## 📁 Project Structure

```
web_raymaizing/
├── index.html                          # Main HTML file
├── assets/
│   ├── css/
│   │   ├── main.css                   # Main styles
│   │   ├── pricing.css                # Pricing section
│   │   ├── color-override.css         # Pertamina colors
│   │   └── video-protection.css       # Anti-IDM protection
│   ├── js/
│   │   ├── main.js                    # Main JavaScript
│   │   ├── video-protection.js        # Video protection system
│   │   └── pertamina-color-fix.js     # Color fixes
│   ├── img/                           # Images
│   └── videos/                        # Video files
├── VIDEO_PROTECTION.md                # Video protection docs
├── IDM_TROUBLESHOOTING.md            # IDM troubleshooting
└── ANTI_IDM_IMPLEMENTATION.md        # Implementation summary
```

## 🎨 Key Features

### 1. Video Protection System
- ✅ Prevents IDM from detecting videos
- ✅ Uses blob URLs for security
- ✅ Lazy loading for performance
- ✅ No download popups

### 2. Pertamina Branding
- ✅ Custom color scheme (Cyan/Blue)
- ✅ Pertamina red for CTAs
- ✅ Professional design

### 3. Responsive Design
- ✅ Mobile-first approach
- ✅ Works on all devices
- ✅ Touch-friendly

## 🔧 Common Tasks

### Add New Video
1. Add video file to `assets/videos/`
2. Add mapping in `assets/js/video-protection.js`:
```javascript
const videoMap = {
  'my-video': 'assets/videos/my-video.mp4'
};
```
3. Use in HTML:
```html
<video data-video-id="my-video" autoplay loop muted playsinline>
</video>
```

### Change Colors
Edit `assets/css/color-override.css`:
```css
:root {
  --primary-color: #0066CC;  /* Pertamina Blue */
  --accent-color: #00A651;   /* Pertamina Green */
}
```

### Update Content
Edit `index.html` directly - all content is in one file.

## 🐛 Troubleshooting

### IDM Still Detecting Videos?
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+F5)
3. Check `IDM_TROUBLESHOOTING.md`

### Videos Not Playing?
1. Check browser console (F12)
2. Verify video files exist in `assets/videos/`
3. Check video-protection.js is loaded

### Port Already in Use?
```bash
npx http-server -p 3000 -o index.html -c-1
```

## 📝 Development Workflow

1. **Start server**: `npm run dev`
2. **Make changes**: Edit files
3. **Refresh browser**: Ctrl+F5 (hard refresh)
4. **Check console**: F12 for errors
5. **Test**: Verify changes work

## 🧪 Testing Checklist

Before deployment:
- [ ] All videos play correctly
- [ ] No IDM popups
- [ ] Mobile responsive
- [ ] No console errors
- [ ] All links work
- [ ] Forms submit correctly
- [ ] Colors match Pertamina brand

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Upload to Server
1. Upload all files to web server
2. Ensure video files are accessible
3. Test with IDM active
4. Verify all features work

## 🔗 Important Links

- **Local Dev**: http://localhost:8081
- **Documentation**: See `.md` files in root
- **Video Protection**: VIDEO_PROTECTION.md
- **Troubleshooting**: IDM_TROUBLESHOOTING.md

## 💡 Tips

1. **Always use hard refresh** (Ctrl+F5) when testing changes
2. **Check console** for errors before asking for help
3. **Test with IDM active** to verify video protection
4. **Use incognito mode** for clean testing environment
5. **Keep video files optimized** for faster loading

## 🆘 Need Help?

1. Check documentation files (*.md)
2. Look at browser console for errors
3. Verify all files are in correct locations
4. Contact development team

---

**Happy Coding! 🚀**
