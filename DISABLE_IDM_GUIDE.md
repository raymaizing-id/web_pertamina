# Cara Disable IDM untuk Development

## ⚠️ PENTING: IDM Sangat Agresif!

IDM (Internet Download Manager) sangat agresif dalam mendeteksi video. Bahkan dengan blob URLs dan proteksi JavaScript, IDM tetap bisa mendeteksi karena:

1. IDM hook ke browser di level rendah (browser extension)
2. IDM monitor semua network requests
3. IDM detect video berdasarkan MIME type dan file extension

## 🛑 Solusi Terbaik: Disable IDM Sementara

### Metode 1: Pause IDM (RECOMMENDED)
**Paling mudah dan cepat:**

1. Klik icon IDM di system tray (pojok kanan bawah)
2. Klik **"Turn Off"** atau tekan `Ctrl + Alt + F9`
3. IDM akan pause dan tidak mendeteksi download
4. Refresh browser (Ctrl+F5)

### Metode 2: Disable IDM Extension di Browser

**Chrome/Edge:**
1. Buka `chrome://extensions/`
2. Cari "IDM Integration Module"
3. Toggle OFF (disable)
4. Restart browser
5. Test website

**Firefox:**
1. Buka `about:addons`
2. Klik "Extensions"
3. Cari "IDM Integration"
4. Klik "Disable"
5. Restart browser

### Metode 3: Add Exception di IDM

1. Buka IDM
2. **Downloads** → **Options**
3. Tab **"File Types"**
4. Di bagian **"Customize"**, klik button
5. Tambahkan ke **"Site Exceptions"**:
   ```
   localhost
   127.0.0.1
   *.localhost
   ```
6. Klik OK
7. Restart browser

### Metode 4: Use Incognito/Private Mode

IDM extension biasanya tidak aktif di private mode:

**Chrome/Edge:**
- Tekan `Ctrl + Shift + N`
- Buka `http://localhost:8081`

**Firefox:**
- Tekan `Ctrl + Shift + P`
- Buka `http://localhost:8081`

### Metode 5: Use Different Browser

Gunakan browser yang tidak ada IDM extension:
- Firefox Developer Edition
- Brave Browser
- Opera
- Safari (Mac)

## 🔧 Untuk Production

Di production server, video protection akan lebih efektif karena:

1. **Domain berbeda** - IDM bisa di-configure untuk ignore domain tertentu
2. **CDN** - Video di-serve dari CDN dengan custom headers
3. **Streaming** - Video di-stream chunk by chunk, bukan direct download
4. **Authentication** - Video butuh token untuk akses

## ✅ Verification

Setelah disable IDM, test:

1. Buka `http://localhost:8081`
2. Video seharusnya autoplay tanpa popup IDM
3. Buka F12 → Console → tidak ada error
4. Buka F12 → Network → video loaded as blob URL

## 📝 Notes

- **Development**: Disable IDM untuk testing
- **Production**: Video protection akan efektif
- **Alternative**: Gunakan browser tanpa IDM

## 🎯 Quick Test

```bash
# 1. Pause IDM (Ctrl + Alt + F9)
# 2. Refresh browser (Ctrl + F5)
# 3. Check if video plays without popup
```

## 💡 Pro Tip

Untuk development, lebih baik:
1. **Disable IDM extension** di browser development
2. **Keep IDM active** di browser lain untuk browsing normal
3. **Use separate browser profile** untuk development

---

**Bottom Line:** IDM terlalu agresif untuk di-bypass 100% di localhost. Solusi terbaik adalah disable IDM sementara saat development.
