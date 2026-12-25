# Geografiya ilovasi: texnik hujjat

## 1. Umumiy ma’lumot
- Maqsad: O‘zbekiston geografiyasi bo‘yicha 8–9-sinf o‘quvchilari uchun oflayn o‘quv ilovasi.
- Texnologiya: Android (Kotlin, WebView) ichida ishlovchi veb-ilova (HTML, CSS, JavaScript). Internet talab qilmaydi.
- Versiya: 1.0 (versionCode 1). Paket: `uz.geografiya.app`. Minimal Android: 5.0 (API 21).

## 2. Loyiha tuzilishi
```
GeografiyaApp/
  app/src/main/java/uz/geografiya/app/MainActivity.kt   WebView konteyner, tashqi havolalar
  app/src/main/assets/web/
    index.html   sahifa skeleti
    style.css    milliy uslub (firuza, lazur, oltin, naqsh)
    data.js      mavzular: tushuntirish, test, uy vazifasi
    extras.js    vizual jadvallar, geografik atamalar lug‘ati, xarita nuqtalari
    app.js       barcha modullar mantiqi
    icon.png, favicon.png, apple-icon.png, author.jpg   tasvirlar
  app/src/main/res/mipmap-*/   ilova ikonkasi
  tests/         funksional sinov skriptlari (Playwright)
  .github/workflows/build-apk.yml   GitHub Actions: APK yig‘ish
```

## 3. Modullar
| Modul | Manzil (hash) | Tavsif |
|---|---|---|
| Mavzular (8 va 9-sinf) | `#/course/g8`, `#/course/g9` | 18 + 32 mavzu, bo‘limlar bo‘yicha |
| Nazariya + vizual | `#/topic/<id>` | Matn va vizual jadval (9 mavzuda) |
| Online test | `#/topic/<id>/test` | Har mavzuda 3 savol, izoh bilan |
| Xatolar ustida ishlash | test sahifasida | Noto‘g‘ri javob berilgan savollar qayta beriladi |
| Uy vazifasi | `#/topic/<id>/hw` | Bajarildi belgisi, javob yozish, saqlash, tozalash |
| Qidiruv | bosh sahifa | Mavzu, atama va shahar bo‘yicha |
| Interaktiv xarita | `#/map` | 23 nuqta, filtr, sxematik kontur, ma’lumot kartasi |
| Amaliy mashqlar | `#/tools` | Masofa, zichlik, masshtab, vaqt farqi, 2 ta mashq |
| Geografik lug‘at | `#/glossary` | 31 atama, qidiruv |
| Statistika | `#/stats` | O‘tilgan testlar, o‘rtacha natija, uy vazifasi, zaif mavzular |
| Shaxsiy kabinet | `#/cabinet` | Profil, natijalarni zaxiralash va tiklash |
| Dasturchilar haqida | `#/about` | Muallif ma’lumoti va aloqa |

## 4. Ma’lumotlarni saqlash
Barcha ma’lumot qurilmaning localStorage xotirasida saqlanadi. Kalitlar:
- `geo_results`: mavzu bo‘yicha eng yaxshi natija va urinishlar soni
- `geo_hw`: uy vazifasi holati, javobi va saqlangan vaqti
- `geo_wrong`: mavzu bo‘yicha xato savollar ro‘yxati
- `geo_profile`: ism, sinf, maktab

Eski kalitlar o‘zgarmagan: avvalgi versiyadagi natijalar yo‘qolmaydi. Zaxira `{"v":1, ...}` formatida, kabinetdan nusxalanadi va tiklanadi.

## 5. Dizayn
Milliy uslub: lazur-firuza gradient, oltin chiziqlar, krem fon, geometrik ikat/suzani ruhidagi naqsh. Sarlavhalar Georgia shrifti, matn tizim shrifti. Barcha tugmalar va kartalar ekran o‘lchamiga moslashadi.

## 6. Cheklovlar
- Xarita sxematik: real geografik asos (tile) yo‘q, koordinatalar va chegara kontur taxminiy.
- Savollar soni har mavzuda 3 ta. Kengaytirish `data.js` da mumkin.
- Mavzu tarkibi umumiy bilimga asoslangan. Rasmiy darslik bilan tekshirilishi tavsiya etiladi.

## 7. Funksional sinov natijalari
Sinov: Chromium (headless), 390×780 ekran. Skriptlar `tests/` papkasida.

| Tekshiruv | Natija |
|---|---|
| Bosh sahifa: 8 ta modul kartasi | O‘tdi |
| Qidiruv: “Chirchiq” | O‘tdi |
| Lug‘at: 30+ atama, “delta” filtri | O‘tdi |
| Xarita: nuqta bosilganda ma’lumot | O‘tdi |
| Masofa hisoblash (Toshkent–Nukus) | O‘tdi, ~808 km |
| Aholi zichligi, masshtab, vaqt farqi | O‘tdi |
| Mashq 1 (koordinata) va mashq 2 (zichlik) | O‘tdi |
| Vizual jadval mavzuda ko‘rinadi | O‘tdi |
| Test: natija hisoblash | O‘tdi |
| Xatolar ustida ishlash: xatolar saqlanadi, qayta yuklanganda qoladi | O‘tdi |
| Xatolar to‘g‘rilangach ro‘yxatdan chiqadi | O‘tdi |
| Uy vazifasi: saqlash va tozalash | O‘tdi |
| Kabinet: profil, zaxiralash, tiklash | O‘tdi |
| Statistika ekrani | O‘tdi |
| Dasturchilar haqida | O‘tdi |
| JavaScript xatolari | Yo‘q |

Android APK: GitHub Actions’da muvaffaqiyatli yig‘iladi. Qurilmada qo‘lda sinov (ekran o‘lchamlari, orientatsiya, eski qurilmalar) tavsiya etiladi.
