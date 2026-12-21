# ทามาก็อตจิ • Pocket Pet (Android + GitHub + Vercel OTA)

ชุดโปรเจกต์พร้อมใช้สำหรับสร้างแอป Android ด้วย **Capacitor 6 + GitHub Actions + Vercel**

## ขั้นตอนใช้งานใน Termux

```bash
pkg update && pkg upgrade -y
pkg install nodejs-lts git unzip -y
termux-setup-storage

mkdir -p ~/tamagotchi-app && cd ~/tamagotchi-app
unzip -o ~/storage/downloads/tamagotchi-android-vercel.zip -d .

npm install
git init && git branch -M main
git add . && git commit -m "Initial Tamagotchi project"
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

## เชื่อม Vercel และเปิด Instant OTA

1. เข้า **vercel.com** → **Add New Project** → เลือก repo นี้ → กด **Deploy**
2. คัดลอก URL ที่ได้ เช่น `https://tamagotchi-pocket.vercel.app`
3. แก้ `capacitor.config.json` เพิ่มบล็อก `server`:

```json
{
  "appId": "com.pocket.tamagotchi",
  "appName": "Tamagotchi",
  "webDir": "www",
  "server": {
    "url": "https://<YOUR-APP>.vercel.app",
    "cleartext": false
  }
}
```

4. Push อัปเดตกลับขึ้น GitHub:

```bash
git add capacitor.config.json
git commit -m "Enable Vercel OTA"
git push
```

5. ไปที่แท็บ **Actions** บน GitHub → โหลด Artifact ชื่อ `tamagotchi-debug-apk` มาแตกไฟล์และติดตั้ง `app-debug.apk` บนมือถือได้เลย

หมายเหตุ: Workflow บน GitHub Actions จะสร้างโฟลเดอร์ `android/` ให้อัตโนมัติหากยังไม่มี จึงไม่ต้องรัน `npx cap add android` ใน Termux ก็ Build APK ได้ครับ
