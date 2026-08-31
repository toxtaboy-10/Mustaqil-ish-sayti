# 📘 Mustaqil Ish Generatori

Bolalar uchun mustaqil ish (uy vazifasi/referat) generatsiya qiluvchi sayt.
Fan va mavzuni tanlagach, shablon asosida rasmiy hujjat ko'rinishidagi,
bir necha bobdan iborat uzun matn yaratiladi va PDF sifatida yuklab olinadi.

## Qanday ishlaydi

- Bu **haqiqiy AI emas** — umumiy akademik jumlalar banki ({fan} va
  {mavzu} o'rniga tanlangan qiymatlar qo'yiladi) orqali ishlaydi.
  Shuning uchun API kalit kerak emas, butunlay bepul, xavfsiz va
  serversiz (faqat brauzerda) ishlaydi.
- Har bir mustaqil ish quyidagi tuzilishga ega: Titul varag'i → Kirish →
  I BOB (Nazariy asoslari) → II BOB (Mohiyati) → III BOB (Amaliy
  qo'llanilishi) → IV BOB (Tahlil) → Xulosa → Adabiyotlar. Bu tuzilma
  odatda ~8-10 varoqni tashkil qiladi (aniq son brauzer/PDF sozlamalariga
  qarab bir oz farq qilishi mumkin).
- **Muhim eslatma:** shablon jumlalar universal (barcha fanlarga mos)
  qilib yozilgan, shuning uchun ba'zi jumla qoliplari turli mavzularda
  o'xshab qolishi mumkin — bu haqiqiy AI emas, tayyor shablon ekanini
  anglatadi.

## Fayllar

- `index.html` — sahifa tuzilishi
- `assets/js/data.js` — fanlar ro'yxati (24 ta) va jumlalar banki
- `assets/js/app.js` — hujjat generatsiyasi, PDF/Word eksporti, dark/light tema
- `assets/css/style.scss` / `style.css` — dizayn (telefon uchun ham moslashgan)
- `assets/img/` — o'z logotipingizni shu yerga qo'yishingiz mumkin

## PDF va Word yuklab olish

- **PDF** — hujjat aynan ko'ringanidek, sahifama-sahifa (Kirish, har bir
  BOB, Xulosa — har biri alohida varoqda) PDF holida yuklanadi.
- **Word** — `.doc` kengaytmali, Microsoft Word to'liq ochadigan fayl
  yaratiladi. Bu haqiqiy `.docx` (OOXML) format emas, balki Word
  tomonidan qabul qilinadigan HTML-asosli maxsus fayl — hech qanday
  tashqi kutubxonasiz, to'liq brauzerning o'zida ishlaydi. Word'da
  ochilganda ham har bir bo'lim (Kirish, BOB'lar, Xulosa) alohida
  sahifadan boshlanadi.

## Telefon uchun moslashuvchanlik (responsive)

Sayt endi telefon va planshetlarda ham qulay ishlaydi:
- 850px dan tor ekranlarda forma va hujjat bir ustunga tushadi.
- 600px dan tor ekranlarda (telefon) tugmalar bir ustunga joylashadi,
  shrift va bo'shliqlar kichikroq qilib moslashtiriladi, hujjat matni
  ekran eniga sig'adigan qilib ko'rsatiladi.


## GitHub Pages'ga joylash

1. Yangi GitHub repozitoriya yarating.
2. Ushbu papkadagi barcha fayl va papkalarni yuklang.
3. **Settings → Pages → Branch: main → Save**.
4. Bir necha daqiqadan so'ng sayt tayyor bo'ladi.

SCSS fayli GitHub Pages tomonidan avtomatik CSS'ga aylantiriladi.

## Yangi fan qo'shish

`assets/js/data.js` faylidagi `SUBJECTS` massiviga fan nomini qo'shing:

```js
const SUBJECTS = ["Matematika", "... ", "Yangi fan nomi"];
```

Jumlalar banki universal bo'lgani uchun yangi fan qo'shish uchun
boshqa hech narsa yozish shart emas.

## Logotip qo'shish

`assets/img/` papkasiga `logo.png` nomli rasm qo'ying — u avtomatik
ravishda hujjat sarlavhasida ko'rinadi. Agar rasm bo'lmasa, hech qanday
xatolik chiqmaydi, shunchaki logotip o'rni bo'sh qoladi.

## Dark / Light tema

Sahifa yuqorisidagi 🌙/☀️ tugmasi orqali sayt qobig'i (panel va
tugmalar) qorong'i/yorug' rejim orasida almashadi. Tanlov brauzer
xotirasida (localStorage) saqlanadi — server kerak emas. **Hujjatning
o'zi (o'ng tomondagi qog'oz) doim OQ fonda qoladi**, chunki PDF va
chop etishda oq qog'oz kerak bo'ladi.

## Muhim eslatma

Bu vosita o'quvchilarga **shablon va namuna** sifatida yordam berish
uchun mo'ljallangan. Yaratilgan matnni tayyor holicha topshirishdan
ko'ra, o'quvchi uni o'qib, o'z so'zlari bilan to'ldirib borishi
tavsiya etiladi.