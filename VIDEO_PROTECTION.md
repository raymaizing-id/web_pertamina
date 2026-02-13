# Video Protection System

## Masalah
IDM (Internet Download Manager) dan download manager lainnya otomatis mendeteksi video di website dan memunculkan dialog download, mengganggu user experience.

## Solusi
Sistem proteksi video yang mencegah IDM mendeteksi video dengan beberapa teknik:

### 1. Blob URL Loading
- Video tidak langsung dimuat dari `src` attribute
- Video di-fetch sebagai blob dan dikonversi ke blob URL
- IDM tidak bisa mendeteksi blob URL sebagai video yang bisa didownload

### 2. Lazy Loading dengan Intersection Observer
- Video hanya dimuat ketika masuk viewport
- Menghemat bandwidth dan meningkatkan performa
- Mengurangi kemungkinan deteksi oleh download manager

### 3. Data Attribute System
- Video menggunakan `data-video-id` bukan `src` langsung
- Mapping video dilakukan di JavaScript
- Path video tidak terekspos di HTML

### 4. Security Features
- Disable right-click pada video
- Disable drag video
- Hide download button di video controls
- Prevent text selection pada video container

## Implementasi

### HTML Structure
```html
<video 
  data-video-id="hero-bg"
  autoplay 
  loop 
  muted 
  playsinline
  preload="none"
  style="transition: opacity 0.3s ease;"
>
  <!-- Video loaded dynamically via video-protection.js -->
</video>
```

### Video ID Mapping
Video IDs yang tersedia:
- `hero-bg` → assets/videos/hero-bg.mp4
- `home` → assets/videos/home.mp4
- `slide-001` → assets/videos/slide 001.mp4
- `slide-002` → assets/videos/slide 002.mp4
- `slide-003` → assets/videos/slide 003.mp4
- `slide-004` → assets/videos/slide 004.mp4
- `slide-005` → assets/videos/slide 005.mp4
- `slide-006` → assets/videos/slide 006.mp4

## Files

### JavaScript
- `assets/js/video-protection.js` - Main protection system

### CSS
- `assets/css/video-protection.css` - Video protection styles

## Cara Kerja

1. **Page Load**: Video elements dengan `data-video-id` terdeteksi
2. **Intersection Observer**: Menunggu video masuk viewport
3. **Fetch as Blob**: Video di-fetch sebagai blob object
4. **Create Blob URL**: Blob dikonversi ke URL object
5. **Load Video**: Blob URL di-set sebagai video source
6. **Cleanup**: Blob URL di-revoke saat video error/removed

## Benefits

✅ IDM tidak bisa mendeteksi video  
✅ Video tetap bisa autoplay dan loop  
✅ Performa lebih baik dengan lazy loading  
✅ User experience tidak terganggu  
✅ Video tetap bisa di-play normal  
✅ Bandwidth efficient  

## Browser Compatibility

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Mobile browsers

## Testing

1. Buka website dengan IDM aktif
2. Video tidak akan memunculkan dialog download IDM
3. Video tetap autoplay dan loop normal
4. Right-click pada video tidak menampilkan "Save video as..."

## Notes

- Video menggunakan `preload="none"` untuk mencegah preload otomatis
- Opacity transition memberikan smooth loading effect
- Blob URLs otomatis di-cleanup untuk mencegah memory leak
- System kompatibel dengan semua modern browsers
