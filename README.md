# Geografiya ilovasi (Android)

Bu loyiha veb-ilovani (`app/src/main/assets/web`) Android ichida offline ishga tushiradi.

## APK yig'ish (Android Studio)
1. Android Studio'ni oching (Hedgehog yoki undan yangi).
2. File > Open > `GeografiyaApp` papkasini tanlang. Gradle sinxronlanishini kuting.
3. Build > Build Bundle(s) / APK(s) > Build APK(s). APK `app/build/outputs/apk/debug/` ichida chiqadi.
4. Telefonga o'rnatish: APKni telefonga ko'chirib, o'rnatishga ruxsat bering.

## Mazmunni o'zgartirish
Mavzular, savollar va uy vazifalari `app/src/main/assets/web/data.js` faylida.
Har bir mavzu: `sections` (tushuntirish), `quiz` (test, `answer` — to'g'ri javob indeksi, 0 dan boshlanadi), `homework` (uy vazifasi).
Veb-versiyani brauzerda to'g'ridan-to'g'ri `index.html` ni ochib ham sinash mumkin.

## Eslatma
Bu loyiha Android SDK ni talab qiladi; shu sababli men uni bu muhitda APK ga aylantirib sinab ko'ra olmadim. Veb-qism brauzerda to'liq sinovdan o'tkazildi.
