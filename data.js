// ==========================================================
// SHABLONLAR BAZASI (v2)
// - SUBJECTS: fanlar ro'yxati (osongina kengaytiriladi)
// - Har bir bo'lim uchun umumiy (universal) jumlalar banki bor.
//   Bu jumlalar {fan} va {mavzu} o'rniga tanlangan qiymatlarni
//   qo'yib ishlatiladi. Shu tufayli 20+ fan uchun alohida-alohida
//   minglab jumla yozish shart bo'lmaydi, lekin natijada ba'zi
//   jumla qolipi turli mavzularda o'xshab qolishi mumkin.
// ==========================================================

const SUBJECTS = [
  "Matematika", "Algebra", "Geometriya", "Ona tili", "Adabiyot",
  "Tarix", "Jahon tarixi", "Tabiatshunoslik", "Biologiya", "Geografiya",
  "Fizika", "Kimyo", "Informatika", "Ingliz tili", "Rus tili",
  "Nemis tili", "Jismoniy tarbiya", "Tasviriy san'at", "Musiqa",
  "Chizmachilik", "Huquq", "Iqtisodiyot asoslari", "Astronomiya",
  "Ona Vatan tuyg'usi"
];

const POOLS = {

  kirish: [
    "{fan} fani nafaqat nazariy bilimlarni, balki amaliy ko'nikmalarni ham shakllantirishga xizmat qiladi. Ushbu mustaqil ishda {mavzu} mavzusi keng va har tomonlama yoritilib, mavzuning mohiyati, ahamiyati hamda amaliy jihatlari alohida-alohida ko'rib chiqiladi. Ishning maqsadi o'quvchida mavzu bo'yicha yaxlit va tizimli tasavvur shakllantirishdan iborat.",
    "Zamonaviy ta'lim tizimida mustaqil ishlash ko'nikmalarini rivojlantirish alohida ahamiyat kasb etadi. {mavzu} mavzusi {fan} fanining muhim bo'limlaridan biri bo'lib, uni chuqur o'rganish o'quvchining bilim saviyasini oshirishga xizmat qiladi. Ushbu ishda mavzu bir necha bob va bo'limlar orqali izchil tahlil qilinadi.",
    "Har qanday fanni puxta egallash uchun uning asosiy mavzularini alohida chuqurlik bilan o'rganish zarur. {mavzu} ana shunday mavzulardan biri bo'lib, {fan} fanida muhim o'rin tutadi. Ushbu mustaqil ish mavzuni nazariy va amaliy jihatdan bosqichma-bosqich yoritishga bag'ishlangan.",
    "Ta'lim jarayonida mustaqil ishlar o'quvchining tanqidiy fikrlash, ma'lumot izlash va uni tizimlashtirish ko'nikmalarini rivojlantiradi. Ushbu ishda {fan} fani doirasida {mavzu} mavzusi tanlab olindi, chunki bu mavzu amaliy ahamiyatga ega va o'quvchilar tomonidan ko'proq qiziqish bilan o'rganiladi.",
    "{mavzu} mavzusini o'rganish jarayonida turli manba va o'quv adabiyotlaridan foydalanildi. Ushbu mustaqil ishning maqsadi mavzuni izchil tartibda, aniq boblarga bo'lingan holda, sodda va tushunarli tilda yoritishdan iborat bo'lib, o'quvchiga mavzuni to'liq o'zlashtirishga yordam beradi.",
    "Bugungi kunda ta'lim sifatini oshirish borasida qo'yilayotgan talablar o'quvchilardan mustaqil izlanish va tahlil qilish ko'nikmalarini talab etadi. {fan} fanidagi {mavzu} mavzusi ushbu nuqtai nazardan alohida ahamiyatga ega bo'lib, ishda nazariy asoslardan amaliy xulosalarga qadar bosqichma-bosqich yoritib boriladi."
  ],

  nazariy: [
    "Har qanday mavzuni chuqur o'rganishni uning asosiy tushunchalarini aniqlashtirishdan boshlash lozim. {mavzu} tushunchasi {fan} fanida alohida o'rin tutadi va bir necha jihatlardan tavsiflanadi. Ushbu tushunchani to'g'ri anglash keyingi bo'limlarni o'zlashtirish uchun mustahkam zamin yaratadi.",
    "{mavzu} bilan bog'liq nazariy qarashlar vaqt o'tishi bilan takomillashib borgan. Turli davrlarda mutaxassislar bu mavzuga turlicha yondashgan, biroq asosiy mohiyat saqlanib qolgan. Bu esa mavzuning barqaror ilmiy-nazariy asosga ega ekanligidan dalolat beradi.",
    "{fan} fanida {mavzu} mavzusini o'rganishda tizimlilik tamoyiliga amal qilish muhim ahamiyat kasb etadi. Mavzuni tashkil etuvchi asosiy elementlarni alohida-alohida ko'rib chiqish, so'ngra ularni yaxlit tizim sifatida tushunish tavsiya etiladi.",
    "Mavzuning nazariy asoslarini o'rganishda uning boshqa mavzular bilan bog'liqligini ham inobatga olish zarur. {mavzu} {fan} fanining boshqa bo'limlari bilan chambarchas bog'liq bo'lib, bu bog'liqlikni tushunish bilimlarni yaxlit tizimga birlashtirishga yordam beradi.",
    "{mavzu} mavzusi bo'yicha mavjud ta'rif va tushunchalarni tahlil qilish shuni ko'rsatadiki, bu mavzu ko'p qirrali xususiyatga ega. Shu sababli uni faqat bitta nuqtai nazardan emas, balki turli tomonlardan yoritish maqsadga muvofiqdir.",
    "Mavzuning xususiyatlarini o'rganishda amaliy kuzatishlar va nazariy bilimlarni birlashtirgan holda yondashish samarali natija beradi. {mavzu} bilan bog'liq asosiy xususiyatlar {fan} darsliklarida batafsil yoritilgan.",
    "{fan} fanida {mavzu} mavzusi turli belgilariga ko'ra tasniflanadi. Bunday tasniflash mavzuni tizimli o'rganishga, uning turli ko'rinishlari va shakllarini bir-biridan farqlashga yordam beradi.",
    "Mavzuni tarixiy nuqtai nazardan ko'rib chiqish uning rivojlanish bosqichlarini tushunishga imkon beradi. {mavzu} ham vaqt davomida o'zgarib, takomillashib borgan bo'lib, bu jarayonni o'rganish mavzuni chuqurroq anglashga yordam beradi.",
    "Nazariy jihatdan {mavzu} bir qancha asosiy tamoyillarga tayanadi. Ushbu tamoyillarni bilish o'quvchiga mavzuni mustaqil tahlil qilish va amaliyotda to'g'ri qo'llash imkoniyatini beradi.",
    "{fan} fani doirasida {mavzu} mavzusini o'rganish o'quvchida ilmiy dunyoqarashni shakllantiradi. Nazariy bilimlarni puxta egallash amaliy ko'nikmalarni rivojlantirishning asosiy sharti hisoblanadi."
  ],

  mohiyat: [
    "{mavzu} mavzusining mohiyatini tushunish uchun uni tashkil etuvchi asosiy jihatlarni alohida ko'rib chiqish zarur. Bu mavzu {fan} fanida nafaqat nazariy, balki amaliy ahamiyatga ham ega bo'lib, kundalik hayot bilan ham bog'liq jihatlarga ega.",
    "Mavzuning ahamiyati shundaki, u {fan} fanining boshqa mavzularini tushunish uchun zarur bo'lgan asosiy bilimlarni beradi. {mavzu} bo'yicha to'g'ri tasavvurga ega bo'lish o'quvchining umumiy bilim saviyasini oshiradi.",
    "{mavzu} ni o'rganish jarayonida uning ijtimoiy, ilmiy va amaliy ahamiyatini alohida ta'kidlash lozim. Bu mavzu {fan} fani orqali o'quvchilarga nafaqat bilim, balki hayotiy ko'nikmalar ham beradi.",
    "Mavzuning mohiyatini yoritishda uning asosiy vazifalari va funksiyalarini ko'rsatib o'tish muhim. {mavzu} {fan} fanida muayyan vazifalarni bajaradi va shu orqali fanning umumiy maqsadlariga xizmat qiladi.",
    "{fan} fanida {mavzu} mavzusi o'quvchilarga dunyoni yaxlit tizim sifatida tushunishga yordam beradi. Mavzuning boshqa hodisalar va jarayonlar bilan o'zaro bog'liqligini anglash muhim ahamiyat kasb etadi.",
    "Mavzuning ahamiyati faqat nazariy jihatdan emas, balki kelajakdagi kasbiy faoliyat uchun ham muhim. {mavzu} bo'yicha egallangan bilim va ko'nikmalar o'quvchiga turli sohalarda foydali bo'lishi mumkin.",
    "{mavzu} mavzusini o'rganish o'quvchida mantiqiy fikrlash, tahlil qilish va xulosa chiqarish ko'nikmalarini rivojlantiradi. Bu ko'nikmalar {fan} fanidan tashqari boshqa fanlarni o'rganishda ham foydali bo'ladi.",
    "Mavzuning mohiyatini to'liq anglash uchun uni amaliy misollar bilan bog'lash tavsiya etiladi. {fan} fanida {mavzu} bo'yicha keltirilgan misollar mavzuni yanada tushunarli qiladi.",
    "{mavzu} zamonaviy sharoitda ham o'z ahamiyatini yo'qotmagan, aksincha yangi jihatlari bilan boyib bormoqda. {fan} fani mutaxassislari bu mavzuga doimiy ravishda yangi yondashuvlar taklif etib kelmoqda.",
    "Mavzuning ijtimoiy ahamiyati shundaki, u jamiyat hayotining turli jabhalari bilan bog'liq. {mavzu} bo'yicha bilimga ega bo'lish o'quvchiga nafaqat maktabda, balki kundalik hayotda ham foydali bo'ladi."
  ],

  amaliy: [
    "{mavzu} bo'yicha olingan nazariy bilimlarni amaliyotda qo'llash o'quvchining bilim va ko'nikmalarini mustahkamlaydi. {fan} darslarida bajariladigan amaliy mashqlar mavzuni yanada chuqur tushunishga yordam beradi.",
    "Amaliyotda {mavzu} bilan bog'liq masala va topshiriqlarni bajarish orqali o'quvchi nazariy bilimlarini tekshirib ko'rish imkoniyatiga ega bo'ladi. Bu jarayon bilimlarni puxta o'zlashtirishning muhim bosqichi hisoblanadi.",
    "{fan} fanida {mavzu} mavzusini amaliy jihatdan o'rganish uchun turli mashqlar, topshiriqlar va vaziyatli masalalardan foydalanish tavsiya etiladi. Bunday yondashuv o'quvchida mustaqil fikrlash ko'nikmasini shakllantiradi.",
    "Mavzuning amaliy ahamiyati shundaki, {mavzu} bo'yicha egallangan ko'nikmalar kundalik hayotda, shuningdek kelajakdagi ta'lim bosqichlarida ham foydali bo'ladi. Shu sababli mavzuni faqat nazariy emas, amaliy jihatdan ham puxta o'zlashtirish zarur.",
    "{mavzu} bilan bog'liq amaliy topshiriqlarni bajarishda izchillikka rioya qilish muhim. Avval sodda, so'ngra murakkabroq masalalarga o'tish o'quvchiga mavzuni bosqichma-bosqich o'zlashtirish imkonini beradi.",
    "{fan} fani bo'yicha o'tkaziladigan amaliy mashg'ulotlarda {mavzu} mavzusidan foydalanish o'quvchilarning fanga bo'lgan qiziqishini oshiradi. Amaliy misollar mavzuni yanada jonli va tushunarli qiladi.",
    "Mavzuni amaliyotga tatbiq etishda zamonaviy usul va vositalardan foydalanish samarali natija beradi. {mavzu} bo'yicha turli amaliy ish shakllari o'quvchiga bilimlarini mustahkamlash imkonini beradi.",
    "Amaliy mashg'ulotlar davomida {mavzu} bo'yicha to'plangan tajriba o'quvchida mustaqil ishlash, vaqtni to'g'ri taqsimlash va natijani baholash kabi muhim ko'nikmalarni shakllantiradi."
  ],

  tahlil: [
    "{mavzu} bo'yicha keltirilgan misollarni tahlil qilish mavzuni yanada chuqur tushunishga yordam beradi. Har bir misol mavzuning muayyan bir jihatini ochib berishga xizmat qiladi.",
    "Mavzuni tahlil qilishda uni kichik qismlarga bo'lib o'rganish, so'ngra umumiy xulosalar chiqarish samarali usul hisoblanadi. {fan} fanida {mavzu} mavzusi ham xuddi shunday yondashuv asosida o'rganiladi.",
    "{mavzu} bilan bog'liq vaziyatlarni tahlil qilish orqali o'quvchi nazariy bilimlarini amaliy vaziyatlarga tatbiq etishni o'rganadi. Bu ko'nikma kelajakda murakkabroq masalalarni yechishda foydali bo'ladi.",
    "Tahlil jarayonida {mavzu} ning turli jihatlarini solishtirish, o'xshash va farqli tomonlarini aniqlash muhim ahamiyat kasb etadi. Bunday taqqoslash mavzuni yanada aniq tushunishga yordam beradi.",
    "{fan} fanida {mavzu} bo'yicha keltirilgan misollar orqali nazariy qoidalarning amaliyotda qanday namoyon bo'lishini ko'rish mumkin. Bu esa nazariya va amaliyot o'rtasidagi bog'liqlikni yaqqol namoyon etadi.",
    "Mavzuni tahlil qilishda tanqidiy fikrlashga tayanish, faktlarni obyektiv baholash muhim. {mavzu} bo'yicha turli manbalardagi ma'lumotlarni taqqoslash orqali to'g'ri xulosalarga kelish mumkin.",
    "{mavzu} bo'yicha amaliy misollarni yechishda bosqichma-bosqich yondashuv qo'llaniladi: avval masala sharti tahlil qilinadi, so'ngra tegishli qoida yoki usul tanlanadi, oxirida natija tekshiriladi.",
    "Tahlil natijalari shuni ko'rsatadiki, {mavzu} {fan} fanining boshqa mavzulari bilan uzviy bog'liq. Shu sababli uni alohida emas, balki umumiy tizim ichida o'rganish to'g'riroq natija beradi."
  ],

  xulosa: [
    "Xulosa qilib aytganda, {mavzu} mavzusini puxta o'zlashtirish {fan} fani bo'yicha bilim va ko'nikmalarni mustahkamlashga xizmat qiladi. Ushbu mustaqil ishda mavzu nazariy va amaliy jihatdan har tomonlama yoritildi.",
    "{mavzu} bo'yicha olib borilgan tahlillar shuni ko'rsatdiki, mavzu {fan} fanida muhim o'rin tutadi va uni chuqur bilish o'quvchining umumiy rivojlanishiga ijobiy ta'sir ko'rsatadi.",
    "Ushbu mustaqil ish davomida {mavzu} mavzusining nazariy asoslari, mohiyati, amaliy ahamiyati hamda tahliliy jihatlari batafsil ko'rib chiqildi. Bu esa mavzu bo'yicha yaxlit tasavvur shakllanishiga xizmat qildi.",
    "Xulosa o'rnida shuni ta'kidlash joizki, {mavzu} bo'yicha egallangan bilimlar kelgusida {fan} fanining boshqa mavzularini o'rganishda mustahkam zamin bo'lib xizmat qiladi.",
    "{mavzu} mavzusi yuzasidan olib borilgan ushbu tadqiqot mavzuning ko'p qirrali ekanligini yana bir bor tasdiqladi. Mavzuni yanada chuqur o'rganish kelgusidagi ta'lim bosqichlarida davom ettirilishi tavsiya etiladi.",
    "Yakunda shuni aytish mumkinki, {mavzu} bo'yicha ushbu mustaqil ishda keltirilgan ma'lumotlar o'quvchiga mavzuni tizimli tushunish, amaliyotda qo'llash va mustaqil fikr yuritish imkonini beradi."
  ]
};

const ADABIYOTLAR_RO_YXATI = [
  "Umumiy o'rta ta'lim davlat ta'lim standarti asosidagi {fan} darsligi, Toshkent.",
  "{fan} faniga oid o'quv-uslubiy qo'llanma, Xalq ta'limi vazirligi nashri.",
  "O'quvchilar uchun {fan} fanidan qo'shimcha o'quv adabiyotlari to'plami.",
  "Internet resurslari: edu.uz, ziyonet.uz, Milliy ta'lim portali.",
  "{fan} fani bo'yicha metodik tavsiyalar va ish dafitarlari.",
  "Mavzuga oid ensiklopedik va ma'lumotnoma nashrlari."
];

// Massivdan tasodifiy, TAKRORLANMAYDIGAN elementlar tanlash
function tasodifiyTanla(array, soni) {
  const nusxa = [...array];
  const natija = [];
  for (let i = 0; i < soni && nusxa.length > 0; i++) {
    const index = Math.floor(Math.random() * nusxa.length);
    natija.push(nusxa[index]);
    nusxa.splice(index, 1);
  }
  return natija;
}