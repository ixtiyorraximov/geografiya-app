// Qo‘shimcha modullar ma’lumoti: vizual jadvallar, lug‘at, xarita nuqtalari.
// Mavjud mavzular (data.js) o‘zgarmaydi; bu fayl ularni boyitadi.

// Vizual materiallar: mavzu id -> jadval
const VISUALS = {
  "g8-2": { title: "Asosiy relyef shakllari", headers: ["Shakl", "Joylashuvi", "Xususiyati"], rows: [
    ["Qizilqum", "Markaziy-g‘arbda", "Qumli cho‘l"],
    ["Ustyurt", "G‘arbda", "Yassi-qirli plato"],
    ["Farg‘ona vodiysi", "Sharqda", "Tog‘lar orasidagi vodiy"],
    ["Chotqol, Qurama", "Sharqda", "Tyan-Shan tog‘lari"] ] },
  "g8-3": { title: "Tekislik va tog‘ iqlimi solishtirilishi (taxminiy)", headers: ["Ko‘rsatkich", "Tekislik", "Tog‘"], rows: [
    ["Yillik yog‘in", "Kam", "Ko‘p"],
    ["Yozgi harorat", "Yuqori", "Pastroq"],
    ["Qishki harorat", "Sovuq", "Sovuqroq"],
    ["Quyoshli kunlar", "Juda ko‘p", "Ko‘p"] ] },
  "g8-4": { title: "Asosiy daryolar", headers: ["Daryo", "Boshlanishi", "Ahamiyati"], rows: [
    ["Amudaryo", "Pomir", "Eng uzun daryo, Orol tomon oqadi"],
    ["Sirdaryo", "Tyan-Shan", "Farg‘ona va Mirzacho‘l sug‘orilishi"],
    ["Zarafshon", "Tojikiston muzliklari", "Samarqand, Buxoro vohasi"],
    ["Chirchiq", "Chotqol tog‘lari", "Toshkent suv manbai"] ] },
  "g8-5": { title: "Asosiy tuproq turlari", headers: ["Tuproq", "Tarqalgan joyi", "Xususiyati"], rows: [
    ["Bo‘z", "Tekisliklar", "Sug‘orishda unumli"],
    ["Sur-qo‘ng‘ir", "Tog‘ oldi", "Qisman unumli"],
    ["Taqir", "Cho‘l", "Yoriqli, tekis sirt"],
    ["O‘tloqi", "Daryo vodiylari", "Juda unumdor"] ] },
  "g8-6": { title: "Asosiy foydali qazilmalar", headers: ["Boylik", "Asosiy kon", "Hudud"], rows: [
    ["Tabiiy gaz", "Shurtan", "Qashqadaryo"],
    ["Ko‘mir", "Angren", "Toshkent viloyati"],
    ["Mis", "Olmaliq", "Toshkent viloyati"],
    ["Oltin", "Muruntau", "Navoiy viloyati"] ] },
  "g9-7": { title: "Aholi zichligi bo‘yicha hududlar (qiyosiy)", headers: ["Hudud", "Aholi zichligi", "Sabab"], rows: [
    ["Farg‘ona vodiysi", "Eng yuqori", "Unumdor yer, sug‘orish"],
    ["Toshkent viloyati", "Yuqori", "Sanoat va shaharlar"],
    ["Qizilqum, cho‘l", "Juda past", "Suv va iqlim cheklovi"],
    ["Qoraqalpog‘iston", "Past", "Quruq iqlim, katta maydon"] ] },
  "g9-11": { title: "Sanoat tarmoqlari va markazlari", headers: ["Tarmoq", "Markaz", "Mahsulot"], rows: [
    ["Yoqilg‘i-energetika", "Angren, Navoiy", "Elektr energiyasi, gaz"],
    ["Metallurgiya", "Olmaliq, Bekobod", "Mis, qo‘rg‘oshin, metall"],
    ["Mashinasozlik", "Asaka", "Avtomobil"],
    ["Kimyo", "Navoiy, Farg‘ona", "O‘g‘it, kimyoviy mahsulot"] ] },
  "g9-19": { title: "Qishloq xo‘jaligi asosiy mahsulotlari", headers: ["Mahsulot", "Asosiy hudud", "Eslatma"], rows: [
    ["Paxta", "Farg‘ona, Surxondaryo, Qashqadaryo", "Asosiy texnik ekin"],
    ["Bug‘doy", "Sug‘oriladigan tekisliklar", "Don ekini"],
    ["Meva-uzum", "Samarqand, Farg‘ona", "Bog‘dorchilik"],
    ["Qorakol", "Buxoro", "Qo‘ychilik, teri va jun"] ] },
  "g9-21": { title: "Transport turlari", headers: ["Transport", "Ahamiyati", "Misol"], rows: [
    ["Avtomobil", "Eng keng tarqalgan", "Shahar va shaharlararo"],
    ["Temir yo‘l", "Yirik shaharlarni bog‘laydi", "Toshkent–Samarqand"],
    ["Havo", "Uzoq masofaga tez", "Toshkent xalqaro aeroporti"],
    ["Quvur", "Gaz va neftni tashiydi", "Gaz magistrallari"] ] }
};

// Geografik atamalar lug‘ati
const GLOSSARY = [
  { term: "Aholi zichligi", def: "1 km² maydonga to‘g‘ri keladigan aholi soni. Formula: aholi soni ÷ maydon." },
  { term: "Agrosanoat majmuasi", def: "Qishloq xo‘jaligi va uni xizmat qiladigan sanoat tarmoqlarining yig‘indisi." },
  { term: "Delta", def: "Daryo quyi oqimida oqimning bir necha tarmoqqa bo‘linishi natijasida hosil bo‘lgan tekislik." },
  { term: "Eksport", def: "Mamlakatdan boshqa davlatlarga mahsulot yoki xizmat sotish." },
  { term: "Ekoturizm", def: "Tabiatni asrash bilan birga tabiiy go‘zal joylarga qiziqish asosida sayohat qilish." },
  { term: "Iqlim", def: "Ma’lum hududda uzoq yillar davomida kuzatiladigan ob-havo sharoitlarining o‘rtacha holati." },
  { term: "Iqtisodiy rayon", def: "Tabiiy sharoiti, resursi va xo‘jalik yo‘nalishi o‘xshash hududlarning birlashmasi." },
  { term: "Ixtisoslashuv", def: "Hududning ma’lum tarmoq yoki mahsulot ishlab chiqarishda yetakchi bo‘lishi." },
  { term: "Kenglik", def: "Ekvatordan shimol yoki janubga qarab o‘lchanadigan koordinata (gradusda)." },
  { term: "Kontinental iqlim", def: "Materik ichkarisida, dengizdan uzoqda shakllangan, yozi issiq va qishi sovuq iqlim." },
  { term: "Koordinata", def: "Yer yuzidagi nuqtaning joylashuvini belgilovchi kenglik va uzunlik qiymatlari." },
  { term: "Kserofit", def: "Qurg‘oqchilikka moslashgan o‘simlik (masalan, saksovul, cherkez)." },
  { term: "Kon-metallurgiya", def: "Ma’dan qazib olish va undan metall olish bilan bog‘liq sanoat tarmog‘i." },
  { term: "Masshtab", def: "Xaritadagi masofa bilan yer yuzidagi haqiqiy masofa nisbati, masalan 1:1 000 000." },
  { term: "Mehnat resurslari", def: "Mehnat qilish yoshidagi va mehnatga layoqatli aholi qismi." },
  { term: "Muzlik", def: "Tog‘larda yillar davomida to‘planib qolgan va sekin harakatlanadigan muz massasi." },
  { term: "Okrug (tabiiy geografik)", def: "Tabiiy sharoiti o‘xshash, tabiiy geografik jihatdan yaxlit hudud." },
  { term: "Orol dengizi muammosi", def: "Daryo suvining sug‘orishga ko‘p olinishi natijasida dengizning qisqarishi va ekologik falokat." },
  { term: "Plato", def: "Baland, tekis yuzali yer shakli, atrofidan tik yonbag‘irlar bilan ajralgan." },
  { term: "Qayta tiklanadigan resurs", def: "Tabiatda o‘z-o‘zidan tiklanadigan resurs, masalan suv, o‘rmon, quyosh energiyasi." },
  { term: "Qayta tiklanmaydigan resurs", def: "Tabiatda tiklanmaydigan yoki juda sekin tiklanadigan resurs, masalan neft, gaz, ko‘mir." },
  { term: "Relyef", def: "Yer yuzasining notekisligi: tekisliklar, tog‘lar, vodiylar va platolar yig‘indisi." },
  { term: "Rekreatsiya", def: "Aholining dam olishi va sog‘lig‘ini tiklashi uchun xizmat qiladigan hudud va faoliyat." },
  { term: "Sho‘rlanish", def: "Tuproqda tuzlarning to‘planishi natijasida unumdorlikning pasayishi." },
  { term: "Sug‘orma dehqonchilik", def: "Ekinlarni kanal va boshqa suv inshootlari orqali sun’iy sug‘orish bilan yetishtirish." },
  { term: "Taqir", def: "Cho‘l hududlarida yoriqli, tekis sirtli, sho‘r tuproq turi." },
  { term: "Tabiat kompleksi", def: "Relyef, iqlim, suv, tuproq va o‘simlik-hayvonot dunyosining o‘zaro bog‘liq yaxlit tizimi." },
  { term: "Tugay o‘rmoni", def: "Daryo bo‘ylarida o‘sadigan tol, terak va qamishdan iborat o‘rmon turi." },
  { term: "Urbanizatsiya", def: "Aholining shaharlarda to‘planishi va shahar hayot tarzining kengayishi." },
  { term: "UTC (vaqt mintaqasi)", def: "Greenwich vaqtidan farqni bildiruvchi vaqt zonasi. O‘zbekiston UTC+5 da." },
  { term: "Vodiy", def: "Tog‘lar orasidagi cho‘zilgan past joy, odatda daryo bilan bog‘liq." }
];

// Interaktiv xarita nuqtalari (taxminiy koordinatalar, sxematik ko‘rinish uchun)
const MAP_PLACES = [
  { id: "toshkent", name: "Toshkent", type: "shahar", lat: 41.31, lon: 69.24, info: "Poytaxt va eng yirik shahar. Siyosiy va iqtisodiy markaz." },
  { id: "samarqand", name: "Samarqand", type: "shahar", lat: 39.65, lon: 66.96, info: "Tarixiy shahar. Registon maydoni bilan mashhur." },
  { id: "buxoro", name: "Buxoro", type: "shahar", lat: 39.77, lon: 64.42, info: "Tarixiy shahar, Zarafshon vohasida." },
  { id: "xiva", name: "Xiva", type: "shahar", lat: 41.38, lon: 60.36, info: "Ichan qal‘a bilan mashhur tarixiy shahar, Xorazmda." },
  { id: "nukus", name: "Nukus", type: "shahar", lat: 42.46, lon: 59.60, info: "Qoraqalpog‘iston Respublikasi poytaxti." },
  { id: "farg-ona", name: "Farg‘ona", type: "shahar", lat: 40.38, lon: 71.79, info: "Farg‘ona vodiysining yirik shahri." },
  { id: "andijon", name: "Andijon", type: "shahar", lat: 40.78, lon: 72.34, info: "Farg‘ona vodiysidagi yirik shahar." },
  { id: "namangan", name: "Namangan", type: "shahar", lat: 41.00, lon: 71.67, info: "Farg‘ona vodiysining sharqiy qismidagi shahar." },
  { id: "navoiy", name: "Navoiy", type: "shahar", lat: 40.10, lon: 65.38, info: "Kon-metallurgiya va kimyo sanoati markazi." },
  { id: "termiz", name: "Termiz", type: "shahar", lat: 37.22, lon: 67.28, info: "Surxondaryo viloyati markazi, Amudaryo bo‘yida." },
  { id: "jizzax", name: "Jizzax", type: "shahar", lat: 40.12, lon: 67.84, info: "Mirzacho‘l iqtisodiy rayonining markazi." },
  { id: "angren", name: "Angren", type: "shahar", lat: 41.02, lon: 70.14, info: "Ko‘mir qazib olish va issiqlik elektr stansiyasi." },
  { id: "olmaliq", name: "Olmaliq", type: "shahar", lat: 40.85, lon: 69.60, info: "Mis va qo‘rg‘oshin kon-metallurgiya kombinati." },
  { id: "asaka", name: "Asaka", type: "shahar", lat: 40.64, lon: 72.24, info: "Yirik avtomobil zavodi joylashgan shahar." },
  { id: "qarshi", name: "Qarshi", type: "shahar", lat: 38.86, lon: 65.79, info: "Qashqadaryo viloyati markazi." },
  { id: "urganch", name: "Urganch", type: "shahar", lat: 41.55, lon: 60.63, info: "Xorazm viloyati markazi." },
  { id: "aral", name: "Orol dengizi", type: "suv", lat: 45.00, lon: 60.00, info: "Qisqargan ko‘l. Ekologik muammo markazi." },
  { id: "aydarkul", name: "Aydarko‘l", type: "suv", lat: 40.45, lon: 67.30, info: "Sirdaryo suvi to‘planadigan yirik tabiiy ko‘l." },
  { id: "chorvoq", name: "Chorvoq suv ombori", type: "suv", lat: 41.45, lon: 69.95, info: "Sun’iy suv ombori, elektr energiyasi ishlab chiqaradi." },
  { id: "qizilqum", name: "Qizilqum", type: "relyef", lat: 41.50, lon: 64.50, info: "Markaziy Osiyodagi yirik qumli cho‘l." },
  { id: "ustyurt", name: "Ustyurt", type: "relyef", lat: 43.50, lon: 56.50, info: "G‘arbiy yassi-qirli plato." },
  { id: "chimyon", name: "Chimyon", type: "relyef", lat: 41.62, lon: 69.95, info: "Tog‘ kurorti, dam olish maskani." },
  { id: "shahrisabz", name: "Shahrisabz", type: "shahar", lat: 39.06, lon: 66.83, info: "Qadimiy shahar, Amir Temur tug‘ilgan joy sifatida mashhur." }
];
