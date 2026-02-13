# IDM Troubleshooting Guide

## Jika IDM Masih Mendeteksi Video

### Solusi 1: Disable IDM untuk localhost
1. Buka IDM
2. Klik **Downloads** → **Options**
3. Tab **General**
4. Klik **Customize** di bagian "Types of files to download"
5. Tambahkan `localhost` ke **Site Exceptions**
6. Atau tambahkan `127.0.0.1` ke exceptions

### Solusi 2: Disable IDM Browser Integration
1. Buka IDM
2. Klik **Downloads** → **Options**
3. Tab **General**
4. Uncheck **Use advanced browser integration**
5. Restart browser

### Solusi 3: Disable IDM Extension di Browser
**Chrome/Edge:**
1. Buka `chrome://extensions/`
2. Cari "IDM Integration Module"
3. Toggle OFF atau Remove

**Firefox:**
1. Buka `about:addons`
2. Cari "IDM Integration"
3. Disable atau Remove

### Solusi 4: Tambahkan Meta Tag (Sudah diimplementasi)
```html
<meta name="IDM" content="nodownload">
```

### Solusi 5: Gunakan Private/Incognito Mode
- IDM extension biasanya tidak aktif di private mode
- Buka browser dalam mode incognito
- Test website di sana

## Verifikasi Video Protection Bekerja

### Check Console
1. Buka Developer Tools (F12)
2. Tab Console
3. Seharusnya tidak ada error
4. Video loading messages akan muncul

### Check Network Tab
1. Buka Developer Tools (F12)
2. Tab Network
3. Filter: Media
4. Video akan di-fetch sebagai blob
5. URL akan berupa `blob:http://localhost:8081/...`

### Check Video Element
1. Inspect video element
2. Attribute `src` akan berisi blob URL
3. Bukan path file langsung

## Expected Behavior

✅ Video autoplay tanpa dialog IDM  
✅ Video loop seamlessly  
✅ No download popup  
✅ Right-click disabled pada video  
✅ Video controls tidak ada download button  

## Jika Masih Bermasalah

### Option A: Temporary Disable IDM
```
Ctrl + Alt + F9 (Windows)
```
Atau klik icon IDM di system tray → Pause

### Option B: Whitelist localhost di IDM
1. IDM → Downloads → Options
2. Tab "File Types"
3. Tambahkan `*.localhost` ke exceptions

### Option C: Use Different Port
Jika port 8081 masih bermasalah, coba port lain:
```bash
npx http-server -p 3000 -o index.html -c-1
```

## Advanced: Completely Block IDM Detection

### Add to hosts file (Windows)
1. Buka Notepad as Administrator
2. Open: `C:\Windows\System32\drivers\etc\hosts`
3. Tambahkan:
```
127.0.0.1 localhost.dev
```
4. Save
5. Akses via `http://localhost.dev:8081`

## Contact

Jika masih ada masalah, hubungi tim development.

## Notes

- Video protection system menggunakan blob URLs
- IDM tidak bisa mendeteksi blob URLs
- Sistem ini tidak mempengaruhi performa video
- Kompatibel dengan semua modern browsers
