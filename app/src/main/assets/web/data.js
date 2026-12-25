// Mavzular ma'lumotlari. Har bir mavzu: tushuntirish (sections), test (quiz), uy vazifasi (homework).
const COURSES = [
{
  id: "g8",
  title: "8-sinf",
  subtitle: "O‘zbekiston tabiiy geografiyasi",
  topics: [
  {
    id: "g8-1", title: "O‘zbekistonning geografik o‘rni",
    sections: [
      { h: "Joylashuvi", p: ["O‘zbekiston Markaziy Osiyoning markaziy qismida, Yevrosiyo materigi ichida joylashgan.", "Maydoni taxminan 449 ming km² ga teng."] },
      { h: "Chegaralari", p: ["Mamlakat 5 ta davlat bilan chegaradosh: shimol va g‘arbda Qozog‘iston, sharqda Qirg‘iziston va Tojikiston, janubda Afg‘oniston, janubi-g‘arbda Turkmaniston.", "Dengizga chiqish imkoniyati yo‘q, shuning uchun u quruqlikdagi davlat hisoblanadi."] },
      { h: "Vaqt mintaqasi", p: ["Mamlakatda yagona vaqt mintaqasi amal qiladi: UTC+5. Bu ma’lumot tabiiy va ijtimoiy jarayonlarni taqqoslashda muhim."] },
      { h: "Ahamiyati", p: ["Geografik o‘rin mamlakat iqlimi, transport yo‘llari va xalqaro aloqalariga ta’sir qiladi.", "Dengizdan uzoqligi sababli quruqlik transporti va kontinental iqlim ustunlik qiladi."] }
    ],
    quiz: [
      { q: "O‘zbekiston bilan chegaradosh bo‘lmagan davlat qaysi?", options: ["Qozog‘iston", "Qirg‘iziston", "Eron", "Turkmaniston"], answer: 2, explain: "Eron O‘zbekiston bilan chegaradosh emas." },
      { q: "O‘zbekistonda qaysi vaqt mintaqasi amal qiladi?", options: ["UTC+3", "UTC+4", "UTC+5", "UTC+6"], answer: 2, explain: "Mamlakatda UTC+5 vaqt mintaqasi amal qiladi." },
      { q: "O‘zbekistonning dengizga chiqish imkoniyati bormi?", options: ["Ha, Orol dengizi orqali", "Yo‘q", "Ha, Kaspiy dengizi orqali", "Ha, Qora dengiz orqali"], answer: 1, explain: "O‘zbekiston quruqlikdagi davlat, dengizga chiqishi yo‘q." },
      { q: "O‘zbekistonning taxminiy maydoni qancha?", options: ["90 ming km²", "449 ming km²", "900 ming km²", "2 mln km²"], answer: 1, explain: "Maydoni taxminan 449 ming km²." }
    ],
    homework: [
      { task: "Xaritada O‘zbekiston chegaradosh davlatlarini belgilang va ularning yo‘nalishini (shimol, janub, sharq va boshqalar) daftarga yozing." },
      { task: "O‘zbekiston quruqlikdagi davlat ekanligining iqtisodiyotga qanday ta’sir qilishi mumkinligini 5–6 gap bilan yozing." },
      { task: "Toshkent va Nukus shaharlari orasidagi vaqt farqini aniqlang: ikkala shahar ham bir vaqt mintaqasida ekanligini izohlang." }
    ]
  },
  {
    id: "g8-2", title: "Yer yuzasi (relyef)",
    sections: [
      { h: "Tekisliklar", p: ["Qizilqum (qumli cho‘l) mamlakatning markaziy va g‘arbiy qismini egallaydi.", "Ustyurt yassi-qirli plato bo‘lib, asosan g‘arbiy qismda joylashgan."] },
      { h: "Tog‘lar", p: ["Sharqiy va janubiy-sharqiy qismda Tyan-Shan va Pomir-Oloy tog‘ tizimlarining tarmoqlari: Chotqol, Qurama, Hisor, Zarafshon va Nurota tog‘lari.", "Tog‘lar balandligi bir necha ming metrga yetadi."] },
      { h: "Vodiylar", p: ["Farg‘ona vodiysi mamlakatdagi eng katta vodiy bo‘lib, tog‘lar bilan o‘ralgan va juda zich aholi yashaydi.", "Surxon-Sherobod vodiysi janubda joylashgan."] },
      { h: "Ahamiyati", p: ["Relyef iqlim, suv oqimi va aholi joylashuviga ta’sir qiladi. Tekisliklarda qishloq xo‘jaligi, tog‘larda esa rekreatsiya va suv resurslari rivojlangan."] }
    ],
    quiz: [
      { q: "Mamlakatning markaziy qismini qaysi qumli cho‘l egallaydi?", options: ["Qoraqum", "Qizilqum", "Ustyurt", "Betpakdala"], answer: 1, explain: "Qizilqum mamlakat markaziy qismida joylashgan." },
      { q: "Qaysi yer shakli yassi-qirli plato hisoblanadi?", options: ["Ustyurt", "Farg‘ona vodiysi", "Hisor tog‘lari", "Qizilqum"], answer: 0, explain: "Ustyurt yassi-qirli plato." },
      { q: "Mamlakatdagi eng katta vodiy qaysi?", options: ["Zarafshon vodiysi", "Surxon-Sherobod vodiysi", "Farg‘ona vodiysi", "Chirchiq vodiysi"], answer: 2, explain: "Farg‘ona vodiysi mamlakatdagi eng katta vodiy." },
      { q: "Sharqiy qismdagi tog‘ tizimi qaysi?", options: ["Tyan-Shan tizimi tarmoqlari", "Kaspiy tog‘lari", "Ural tog‘lari", "Kavkaz tog‘lari"], answer: 0, explain: "Chotqol va Qurama tog‘lari Tyan-Shan tizimiga kiradi." }
    ],
    homework: [
      { task: "Xaritadan Qizilqum, Ustyurt va Farg‘ona vodiysini toping va ularning joylashuvini bir jumlada yozing." },
      { task: "Tekislik va tog‘ hududlarida aholi zichligi qanday farq qilishini ikki gap bilan izohlang." },
      { task: "Mahalliy hududingiz relyefi haqida 4–5 gap yozing: tekislikmi, tog‘mi yoki vodiymi." }
    ]
  },
  {
    id: "g8-3", title: "Iqlim",
    sections: [
      { h: "Iqlim turi", p: ["O‘zbekiston iqlimi keskin kontinental va asosan quruq. Yoz issiq va uzoq davom etadi, qish esa sovuq bo‘ladi.", "Quyoshli kunlar soni juda ko‘p."] },
      { h: "Yog‘in", p: ["Tekislik va cho‘llarda yillik yog‘in kam bo‘ladi, ayrim joylarda bir necha yuz millimetrdan oshmaydi.", "Tog‘larda yog‘in miqdori ancha ko‘p bo‘lib, bu daryolarning suv manbai hisoblanadi."] },
      { h: "Harorat", p: ["Yoz oylarida kunduzgi harorat ba’zan 40°C dan oshadi.", "Tog‘ mintaqasida balandlik oshgani sari harorat pasayadi."] },
      { h: "Ahamiyati", p: ["Iqlim qishloq xo‘jaligi uchun sug‘orishni zarur qiladi. Suv tanqisligi esa asosiy muammolardan biridir."] }
    ],
    quiz: [
      { q: "O‘zbekiston iqlimi qanday?", options: ["Dengiz iqlimi", "Keskin kontinental", "Tropik nam", "Qutb iqlimi"], answer: 1, explain: "Mamlakat iqlimi keskin kontinental va quruq." },
      { q: "Yog‘in eng ko‘p qaysi hududlarda tushadi?", options: ["Cho‘llarda", "Tekisliklarda", "Tog‘larda", "Ustyurtda"], answer: 2, explain: "Tog‘larda yog‘in miqdori eng ko‘p." },
      { q: "Yoz oylarida harorat qanchagacha ko‘tariladi?", options: ["20°C gacha", "40°C dan oshishi mumkin", "60°C", "10°C"], answer: 1, explain: "Yozda kunduzi harorat ba’zan 40°C dan oshadi." },
      { q: "Qishloq xo‘jaligi uchun asosiy muammo nima?", options: ["Ortiqcha yog‘in", "Suv tanqisligi", "Muzliklar", "Dengiz namligi"], answer: 1, explain: "Quruq iqlim sababli sug‘orish va suv tanqisligi muhim muammo." }
    ],
    homework: [
      { task: "Bir yillik ob-havo kuzatuvi: 1 hafta davomida kunlik haroratni yozib boring va o‘rtacha qiymatni hisoblang." },
      { task: "Iqlim va sug‘orish o‘rtasidagi bog‘liqlikni 5 gap bilan tushuntiring." },
      { task: "Tog‘ va tekislikdagi iqlim farqlarini jadval ko‘rinishida taqqoslang (yog‘in, harorat, namlik)." }
    ]
  },
  {
    id: "g8-4", title: "Ichki suvlar va suv boyliklari",
    sections: [
      { h: "Asosiy daryolar", p: ["Amudaryo va Sirdaryo mamlakatning eng yirik daryolari hisoblanadi.", "Amudaryo Pomir tog‘laridan boshlanadi, Sirdaryo esa Tyan-Shan tog‘laridan."] },
      { h: "Boshqa daryolar", p: ["Zarafshon, Qashqadaryo, Surxondaryo va Chirchiq daryolari ham muhim ahamiyatga ega.", "Zarafshon daryosi suvi asosan Samarqand va Buxoro vohalarini sug‘oradi."] },
      { h: "Ko‘llar va suv omborlari", p: ["Tabiiy ko‘llar kam, eng mashhurlari Aydarko‘l va Sariqamish.", "Chorvoq, Tuyamo‘yin va Andijon suv omborlari suvni tartibga solish va elektr energiyasi ishlab chiqarish uchun xizmat qiladi."] },
      { h: "Orol muammosi", p: ["Amudaryo va Sirdaryo suvining katta qismi sug‘orishga sarflanganligi sababli Orol dengizi qisqardi.", "Bu ekologik falokatga olib keldi va mintaqa iqlimi hamda aholi hayotiga ta’sir qildi."] }
    ],
    quiz: [
      { q: "O‘zbekistonning eng yirik daryolaridan biri qaysi?", options: ["Neva", "Amudaryo", "Volga", "Nil"], answer: 1, explain: "Amudaryo mamlakatning yirik daryolaridan biri." },
      { q: "Sirdaryo qaysi tog‘lardan boshlanadi?", options: ["Pomir", "Tyan-Shan", "Kavkaz", "Alp"], answer: 1, explain: "Sirdaryo Tyan-Shan tog‘laridan boshlanadi." },
      { q: "Orol dengizi qisqarishining asosiy sababi nima?", options: ["Zilzila", "Daryo suvining sug‘orishga ko‘p sarflanishi", "Muzlar erishi", "Vulqon otilishi"], answer: 1, explain: "Daryo suvining katta qismi sug‘orishga ishlatilgani sababli dengiz qisqardi." },
      { q: "Quyidagilardan qaysi biri sun’iy suv ombori?", options: ["Aydarko‘l", "Sariqamish", "Chorvoq", "Tuzkon"], answer: 2, explain: "Chorvoq suv ombori sun’iy ravishda yaratilgan." }
    ],
    homework: [
      { task: "Xaritada Amudaryo va Sirdaryo oqimini chizing va qaysi dengizga/ko‘lga quyilishini yozing." },
      { task: "Orol dengizi muammosi haqida 6–8 gap yozing: sabab, oqibat va mumkin bo‘lgan yechim." },
      { task: "Mahalliy hududingizdagi suv manbalarini sanab, ulardan qanday foydalanilishini yozing." }
    ]
  },
  {
    id: "g8-5", title: "Tuproqlar",
    sections: [
      { h: "Asosiy tuproq turlari", p: ["Tekisliklarda bo‘z tuproqlar keng tarqalgan. Ular sug‘orish yordamida paxta va bug‘doy yetishtirishga yaroqli.", "Tog‘ oldi hududlarida sur-qo‘ng‘ir tuproqlar uchraydi."] },
      { h: "Maxsus tuproqlar", p: ["Taqir tuproqlar sirti tekis va yoriqlar bilan qoplangan, namlik tez bug‘lanadi.", "Vodiy va daryo bo‘ylarida o‘tloqi tuproqlar shakllangan."] },
      { h: "Muammolar", p: ["Sug‘orish noto‘g‘ri olib borilganda tuproq sho‘rlanadi (sho‘rxoklar paydo bo‘ladi).", "Tuproq eroziyasi va unumdorlik pasayishi ham muhim muammolar."] }
    ],
    quiz: [
      { q: "Tekisliklarda keng tarqalgan tuproq turi qaysi?", options: ["Bo‘z tuproq", "Qora tuproq", "Podzol", "Torf"], answer: 0, explain: "Bo‘z tuproqlar tekisliklarda keng tarqalgan." },
      { q: "Taqir tuproqning asosiy belgisi nima?", options: ["Sirti yoriqli va tekis", "Juda nam va botqoq", "Qumli", "Qora rangli, tabiiy o‘rmon ostida"], answer: 0, explain: "Taqirlarning sirti yoriqli va tekis bo‘ladi." },
      { q: "Tuproq sho‘rlanishining asosiy sababi nima?", options: ["Noto‘g‘ri sug‘orish", "Ko‘p yomg‘ir", "Sovuq havo", "O‘simliklar ko‘pligi"], answer: 0, explain: "Noto‘g‘ri sug‘orish va drenajning yo‘qligi tuproqni sho‘rlantiradi." },
      { q: "Daryo bo‘ylarida qanday tuproq uchraydi?", options: ["O‘tloqi tuproq", "Cho‘l qumi", "Muzlik tuproqlari", "Vulqon kuli"], answer: 0, explain: "Daryo vodiylarida o‘tloqi tuproqlar shakllanadi." }
    ],
    homework: [
      { task: "Bo‘z tuproq va taqir tuproqni farqlovchi 3 ta belgini jadvalga yozing." },
      { task: "Sho‘rlangan tuproqni yaxshilash uchun 3 ta chora taklif qiling." },
      { task: "Mahalliy hududingizda qanday tuproq ko‘proq uchrashini aniqlab, uning xususiyatlarini yozing." }
    ]
  },
  {
    id: "g8-6", title: "O‘simlik va hayvonot dunyosi",
    sections: [
      { h: "Cho‘l o‘simliklari", p: ["Cho‘llarda saksovul, cherkez, juzg‘un va yantoq kabi kserofit (qurg‘oqchilikka chidamli) o‘simliklar o‘sadi."] },
      { h: "Tog‘ o‘simliklari", p: ["Tog‘larda archa, pista va yovvoyi meva daraxtlari uchraydi. Tog‘ yonbag‘irlarida yaylov o‘simliklari keng tarqalgan."] },
      { h: "Tugay o‘rmonlari", p: ["Daryo bo‘ylarida tol, terak va qamish o‘sadigan tugay o‘rmonlari bor. Ular daryo qirg‘oqlarini mustahkamlaydi."] },
      { h: "Hayvonot dunyosi", p: ["Cho‘llarda gazel (jayron), qum kaltakesagi va turli sudralib yuruvchilar uchraydi.", "Tog‘larda va o‘rmonlarda bo‘ri, tulki va turli qushlar yashaydi. Ayrim turlar Qizil kitobga kiritilgan."] }
    ],
    quiz: [
      { q: "Cho‘lga xos xarakterli butalar qaysi?", options: ["Saksovul", "Archa", "Qayin", "Bambuk"], answer: 0, explain: "Saksovul cho‘lda o‘sadigan xarakterli butadir." },
      { q: "Daryo bo‘ylarida o‘sadigan o‘rmon turi qaysi?", options: ["Tugay", "Ignabargli", "Mangrov", "Bargli o‘rmon"], answer: 0, explain: "Daryo bo‘yidagi o‘rmonlar tugay deb ataladi." },
      { q: "Tog‘larda o‘sadigan ignabargli daraxt qaysi?", options: ["Archa", "Terak", "Tol", "Saksovul"], answer: 0, explain: "Archa tog‘larda uchraydigan ignabargli daraxt." },
      { q: "Cho‘l hayvonlaridan biri qaysi?", options: ["Gazel", "Ayiq", "Pingvin", "Lama"], answer: 0, explain: "Gazel (jayron) cho‘l va dasht hayvonidir." }
    ],
    homework: [
      { task: "Cho‘l va tog‘ o‘simliklarining 2 tadan vakilini yozing va ularning moslashish belgisini izohlang." },
      { task: "Tugay o‘rmonlarining daryo qirg‘oqlarini himoya qilishdagi rolini 5 gap bilan yozing." },
      { task: "Qizil kitobga kiritilgan bitta hayvon haqida qisqa ma’lumot tayyorlang." }
    ]
  },
  {
    id: "g8-7", title: "Tabiiy boyliklar va ularni muhofaza qilish",
    sections: [
      { h: "Yoqilg‘i resurslari", p: ["Tabiiy gaz mamlakatning eng muhim boyliklaridan biri. Shurtan va Mingbuloq konlari yirik hisoblanadi.", "Neft va ko‘mir ham qazib olinadi. Angren ko‘mir koni muhim ahamiyatga ega."] },
      { h: "Ma’danlar", p: ["Olmaliq mis va qo‘rg‘oshin konlari, Muruntau oltin koni dunyoda mashhur.", "Uran va boshqa noyob metallar ham uchraydi."] },
      { h: "Muhofaza", p: ["Tabiiy boyliklardan oqilona foydalanish zarur, chunki ularning ko‘pi tiklanmaydi.", "Qo‘riqxonalar, milliy bog‘lar (masalan, Chotqol milliy bog‘i) va Qizil kitob tabiatni saqlash uchun tashkil etilgan."] }
    ],
    quiz: [
      { q: "Mamlakatning eng muhim yoqilg‘i boyliklaridan biri qaysi?", options: ["Tabiiy gaz", "Tuz", "Oltin", "Gips"], answer: 0, explain: "Tabiiy gaz mamlakatning asosiy yoqilg‘i boyligi." },
      { q: "Mis konlari qaysi shahar yaqinida joylashgan?", options: ["Olmaliq", "Angren", "Nukus", "Termiz"], answer: 0, explain: "Olmaliq mis koni bilan mashhur." },
      { q: "Qaysi koni dunyoda oltin qazib olish bilan mashhur?", options: ["Muruntau", "Shurtan", "Angren", "Mingbuloq"], answer: 0, explain: "Muruntau oltin koni dunyoga mashhur." },
      { q: "Tabiatni muhofaza qilish uchun nima tashkil etiladi?", options: ["Qo‘riqxonalar", "Yangi shaharlar", "Aeroportlar", "Kanallar"], answer: 0, explain: "Qo‘riqxonalar va milliy bog‘lar tabiatni himoya qiladi." }
    ],
    homework: [
      { task: "Tabiiy gaz, ko‘mir va mis konlarining joylashgan joylarini xaritada belgilang." },
      { task: "Qayta tiklanmaydigan boyliklardan tejab foydalanish uchun 3 ta maslahat yozing." },
      { task: "Qizil kitob va qo‘riqxona o‘rtasidagi farqni 3 gapda tushuntiring." }
    ]
  },
  {
    id: "g8-8", title: "Tabiiy geografik o‘lkalar: Quyi Amudaryo va Ustyurt",
    sections: [
      { h: "Quyi Amudaryo", p: ["Quyi Amudaryo Xorazm viloyati hududida joylashgan. Daryo bu yerda deltaga bo‘linib, ko‘p sonli tarmoqlar hosil qiladi.", "Tugay o‘rmonlari, qamishzorlar va sug‘oriladigan dehqonchilik xususiyatlidir."] },
      { h: "Ustyurt", p: ["Ustyurt Qoraqalpog‘iston hududining g‘arbiy qismida joylashgan yassi plato.", "Bu yerda neft va tabiiy gaz konlari bor, iqlimi juda quruq."] },
      { h: "Ahamiyati", p: ["Har bir tabiiy geografik o‘lka o‘ziga xos tabiiy sharoit va xo‘jalik yo‘nalishiga ega."] }
    ],
    quiz: [
      { q: "Quyi Amudaryo qaysi viloyatda joylashgan?", options: ["Xorazm", "Samarqand", "Andijon", "Surxondaryo"], answer: 0, explain: "Quyi Amudaryo Xorazm hududida joylashgan." },
      { q: "Ustyurt qaysi hududda joylashgan?", options: ["Qoraqalpog‘iston g‘arbida", "Toshkent shahrida", "Farg‘onada", "Samarqandda"], answer: 0, explain: "Ustyurt Qoraqalpog‘istonning g‘arbiy qismida." },
      { q: "Ustyurt hududi qanday shakldagi yer?", options: ["Yassi-qirli plato", "Botqoq", "Vulqon", "Muzlik"], answer: 0, explain: "Ustyurt yassi-qirli plato." },
      { q: "Amudaryo quyi oqimida daryo nima hosil qiladi?", options: ["Delta", "Sharsharа", "Fyord", "Lagun"], answer: 0, explain: "Quyi oqimda Amudaryo deltani hosil qiladi." }
    ],
    homework: [
      { task: "Quyi Amudaryo va Ustyurt xaritada qayerda joylashganini belgilang." },
      { task: "Ikki tabiiy o‘lkaning iqlim va xo‘jalik farqlarini jadvalda taqqoslang." },
      { task: "Quyi Amudaryo deltasida qanday xo‘jalik yuritilishini 5 gap bilan yozing." }
    ]
  }
  ]
},
{
  id: "g9",
  title: "9-sinf",
  subtitle: "O‘zbekiston iqtisodiy va ijtimoiy geografiyasi",
  topics: [
  {
    id: "g9-1", title: "Tabiiy boyliklar va iqtisodiy ahamiyati",
    sections: [
      { h: "Tabiiy resurslar turlari", p: ["Qayta tiklanadigan resurslar: suv, o‘rmon, quyosh va shamol energiyasi, unumdor tuproq.", "Qayta tiklanmaydigan resurslar: neft, gaz, ko‘mir, rudalar va boshqa foydali qazilmalar."] },
      { h: "Iqtisodiy ahamiyati", p: ["Tabiiy boyliklar sanoat va energetikaning asosini tashkil etadi.", "Qishloq xo‘jaligi esa suv va unumdor tuproqqa bog‘liq."] },
      { h: "Muammo va yechim", p: ["Resurslardan haddan ortiq foydalanish tabiiy muvozanatni buzadi.", "Tejamkor texnologiyalar va ekologik nazorat bu muammoni kamaytiradi."] }
    ],
    quiz: [
      { q: "Quyidagilardan qaysi biri qayta tiklanmaydigan resurs?", options: ["Suv", "O‘rmon", "Gaz", "Quyosh energiyasi"], answer: 2, explain: "Tabiiy gaz qayta tiklanmaydigan resurs." },
      { q: "Qishloq xo‘jaligi qaysi resursga eng ko‘p bog‘liq?", options: ["Suv va tuproq", "Neft", "Oltin", "Ko‘mir"], answer: 0, explain: "Qishloq xo‘jaligi suv va unumdor tuproqqa tayanadi." },
      { q: "Resurslardan haddan ortiq foydalanishning oqibati nima?", options: ["Tabiiy muvozanat buziladi", "Iqlim sovuqlashadi", "Yer maydoni ortadi", "Daryolar qayta paydo bo‘ladi"], answer: 0, explain: "Haddan ortiq foydalanish tabiiy muvozanatni buzadi." },
      { q: "Qaysi resurs sanoat energetikasining asosi hisoblanadi?", options: ["Tabiiy gaz", "Tuz", "Qum", "Bambuk"], answer: 0, explain: "Tabiiy gaz energetika uchun asosiy resurs." }
    ],
    homework: [
      { task: "Qayta tiklanadigan va qayta tiklanmaydigan resurslarni ikki ustunli jadvalda yozing." },
      { task: "Mahalliy hududingizdagi tabiiy boylikni tanlab, uning iqtisodiy ahamiyatini 5 gap bilan yozing." },
      { task: "Tabiiy resurslarni tejash uchun 3 ta shaxsiy amaliy tavsiya yozing." }
    ]
  },
  {
    id: "g9-2", title: "Aholi va aholi manzillari",
    sections: [
      { h: "Aholi soni va o‘sishi", p: ["O‘zbekiston aholisi 36 million kishidan oshadi va bu Markaziy Osiyoda eng ko‘p aholi.", "Aholining katta qismi yosh avlodga tegishli, bu mehnat resurslarini kengaytiradi."] },
      { h: "Joylashuvi", p: ["Aholi bir tekis joylashmagan: Farg‘ona vodiysi eng zich joy hisoblanadi.", "Cho‘l va tog‘li hududlarda aholi zichligi past."] },
      { h: "Shaharlar", p: ["Toshkent mamlakatning eng yirik shahri va siyosiy-iqtisodiy markazi.", "Samarqand, Namangan, Andijon, Buxoro va Farg‘ona ham yirik shaharlar hisoblanadi."] },
      { h: "Ma’muriy birliklar", p: ["Mamlakat 12 ta viloyat, Qoraqalpog‘iston Respublikasi va Toshkent shahridan iborat."] }
    ],
    quiz: [
      { q: "Aholi eng zich joylashgan hudud qaysi?", options: ["Qizilqum", "Farg‘ona vodiysi", "Ustyurt", "Nurota tog‘lari"], answer: 1, explain: "Farg‘ona vodiysida aholi zichligi eng yuqori." },
      { q: "Mamlakatning eng yirik shahri qaysi?", options: ["Samarqand", "Toshkent", "Buxoro", "Nukus"], answer: 1, explain: "Toshkent eng yirik shahar va poytaxt." },
      { q: "O‘zbekistonda nechta viloyat bor?", options: ["10", "12", "14", "16"], answer: 1, explain: "Mamlakatda 12 ta viloyat bor." },
      { q: "Aholi zichligi qaysi hududda past?", options: ["Farg‘ona vodiysi", "Cho‘l va tog‘li hududlar", "Toshkent viloyati", "Samarqand viloyati"], answer: 1, explain: "Cho‘l va tog‘li joylarda aholi kam." }
    ],
    homework: [
      { task: "Xaritada eng zich aholi yashaydigan hudud va eng kam aholi yashaydigan hududni belgilang." },
      { task: "Shahar va qishloq aholisining mehnat faoliyatidagi farqini 5 gap bilan yozing." },
      { task: "O‘z viloyatingiz ma’muriy markazini va 3 ta yirik tumanini sanab chiqing." }
    ]
  },
  {
    id: "g9-3", title: "Qishloq xo‘jaligi (agrosanoat majmuasi)",
    sections: [
      { h: "Sug‘orma dehqonchilik", p: ["O‘zbekiston qishloq xo‘jaligi asosan sug‘orishga tayanadi. Suv manbalari Amudaryo va Sirdaryo hisoblanadi."] },
      { h: "Asosiy ekinlar", p: ["Paxta mamlakatning asosiy texnik ekini. Asosan Farg‘ona vodiysi, Surxondaryo va Qashqadaryoda yetishtiriladi.", "Bug‘doy, sabzavot, poliz va meva (uzum, olma, anor) ham keng ekiladi."] },
      { h: "Chorvachilik", p: ["Qoramol, qo‘y va echki boqiladi. Buxoro viloyatida qorakol zotli qo‘ylar mashhur."] },
      { h: "Ipakchilik va qayta ishlash", p: ["Ipakchilik ham an’anaviy soha. Paxtani tozalash, meva-sabzavotni qayta ishlash va konserva sanoati agrosanoat majmuasining bir qismi."] }
    ],
    quiz: [
      { q: "Mamlakatning asosiy texnik ekini qaysi?", options: ["Paxta", "Choy", "Kakao", "Kofe"], answer: 0, explain: "Paxta O‘zbekistonning asosiy texnik ekini." },
      { q: "Qishloq xo‘jaligi asosan qaysi usulga tayanadi?", options: ["Sug‘orish", "Yomg‘ir suvi", "Qor suvi", "Bug‘lash"], answer: 0, explain: "Mamlakat qishloq xo‘jaligi sug‘orishga tayanadi." },
      { q: "Qorakol zotli qo‘ylar qaysi viloyatda mashhur?", options: ["Buxoro", "Toshkent", "Andijon", "Surxondaryo"], answer: 0, explain: "Qorakol zoti Buxoro viloyatida mashhur." },
      { q: "Agrosanoat majmuasiga nima kirmaydi?", options: ["Paxtani tozalash", "Meva-sabzavotni qayta ishlash", "Ipakchilik", "Yer osti gaz quvuri"], answer: 3, explain: "Gaz quvurlari transport tarmog‘iga kiradi, agrosanoatga emas." }
    ],
    homework: [
      { task: "Paxta yetishtiriladigan 3 ta viloyatni xaritada belgilang." },
      { task: "Sug‘orish nima uchun O‘zbekiston uchun muhimligini 5 gap bilan yozing." },
      { task: "Mahalliy hududingizda yetishtiriladigan 3 ta asosiy qishloq xo‘jaligi mahsulotini sanang." }
    ]
  },
  {
    id: "g9-4", title: "Sanoat",
    sections: [
      { h: "Energetika", p: ["Issiqlik elektr stansiyalari (Angren, Toshkent va Sirdaryo issiqlik elektr stansiyalari) mamlakat energiyasini ta’minlaydi.", "Tabiiy gaz energetikaning asosiy yoqilg‘isi bo‘lib qolmoqda."] },
      { h: "Kimyo va metallurgiya", p: ["Navoiy kon-metallurgiya va kimyo kombinatlari, Olmaliq kon-metallurgiya kombinati (mis, qo‘rg‘oshin) muhim.", "Bekobod metallurgiya zavodi ham yirik korxonalardan biri."] },
      { h: "Mashinasozlik", p: ["Asaka shahridagi avtomobil zavodi va Toshkentdagi sanoat korxonalari mashinasozlik sohasini rivojlantirmoqda."] },
      { h: "Yengil va oziq-ovqat sanoati", p: ["To‘qimachilik, tikuvchilik, paxta tozalash va oziq-ovqat sanoati ko‘p mehnat talab qiladi va aholi bandligini oshiradi."] }
    ],
    quiz: [
      { q: "Mis va qo‘rg‘oshin ishlab chiqaradigan yirik kombinat qaysi?", options: ["Olmaliq", "Asaka", "Angren", "Xiva"], answer: 0, explain: "Olmaliq kon-metallurgiya kombinati mis va qo‘rg‘oshin ishlab chiqaradi." },
      { q: "Avtomobil zavodi qaysi shahar yaqinida joylashgan?", options: ["Asaka", "Nukus", "Termiz", "Guliston"], answer: 0, explain: "Asaka shahrida yirik avtomobil zavodi bor." },
      { q: "Energetika sanoatining asosiy yoqilg‘isi nima?", options: ["Tabiiy gaz", "Qum", "Oltin", "Tuz"], answer: 0, explain: "Tabiiy gaz energetikada asosiy yoqilg‘i." },
      { q: "Qaysi sanoat tarmog‘i aholi bandligini ko‘proq oshiradi?", options: ["Yengil va oziq-ovqat sanoati", "Yadro sanoati", "Kosmik sanoat", "Dengiz kemasozligi"], answer: 0, explain: "Yengil va oziq-ovqat sanoati ko‘p ish o‘rinlari yaratadi." }
    ],
    homework: [
      { task: "Olmaliq, Navoiy va Asaka sanoat korxonalarini xaritada belgilang va har birining ixtisosligini yozing." },
      { task: "Energetika sanoati uchun tabiiy gazning ahamiyatini 5 gap bilan yozing." },
      { task: "Mahalliy hududingizdagi 3 ta sanoat korxonasini ro‘yxatlang." }
    ]
  },
  {
    id: "g9-5", title: "Transport va aloqa",
    sections: [
      { h: "Avtomobil transporti", p: ["Avtomobil transporti yo‘lovchi va yuk tashishning asosiy turlaridan biri. Shahar ichida ham, shaharlararo ham keng qo‘llaniladi."] },
      { h: "Temir yo‘l", p: ["Temir yo‘l yirik shaharlarni bog‘laydi. Toshkent, Samarqand, Buxoro va Qarshi orasidagi yo‘nalishlar muhim."] },
      { h: "Havo va shahar transporti", p: ["Toshkent xalqaro aeroporti mamlakatning asosiy havo darvozasi.", "Toshkent metropoliteni shahar transportining zamonaviy turi hisoblanadi."] },
      { h: "Quvur va aloqa", p: ["Gaz va neft quvurlari energiya tashishda muhim. Aloqa tarmog‘i (internet, mobil aloqa) so‘nggi yillarda keskin rivojlandi."] }
    ],
    quiz: [
      { q: "Mamlakatning asosiy havo darvozasi qaysi?", options: ["Toshkent xalqaro aeroporti", "Nukus aeroporti", "Termiz aeroporti", "Andijon aeroporti"], answer: 0, explain: "Toshkent xalqaro aeroporti asosiy havo darvozasi." },
      { q: "Gaz va neftni uzoq masofaga tashish uchun nima ishlatiladi?", options: ["Quvur", "Kema", "Velosiped", "Paraşyut"], answer: 0, explain: "Quvur tarmog‘i gaz va neftni tashiydi." },
      { q: "Toshkentda qaysi shahar transporti mavjud?", options: ["Metropoliten", "Tramvay yo‘q", "Fyunikulyor", "Monorels"], answer: 0, explain: "Toshkentda metropoliten ishlaydi." },
      { q: "Yirik shaharlarni bog‘lovchi transport turi qaysi?", options: ["Temir yo‘l", "Qishloq yo‘li", "Cho‘l yo‘li", "Muz yo‘li"], answer: 0, explain: "Temir yo‘l yirik shaharlarni bog‘laydi." }
    ],
    homework: [
      { task: "Toshkentdan Samarqandga borishning 2 ta transport turini solishtiring (vaqt, qulaylik, narx)." },
      { task: "Transport turlaridan birini tanlab, uning afzallik va kamchiliklarini yozing." },
      { task: "Aloqa tarmog‘ining kundalik hayotda ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-6", title: "Ijtimoiy majmua va xizmat ko‘rsatish",
    sections: [
      { h: "Ijtimoiy majmua", p: ["Ijtimoiy majmuaga ta’lim, sog‘liqni saqlash, madaniyat, sport va ijtimoiy ta’minot kiradi."] },
      { h: "Xizmat ko‘rsatish sohasi", p: ["Savdo, maishiy xizmat, turizm, bank va transport xizmatlari shu sohaga kiradi.", "Xizmat sohasi shaharlarda, ayniqsa Toshkentda, ancha rivojlangan."] },
      { h: "Ahamiyati", p: ["Ijtimoiy xizmatlar aholi turmush sifatini belgilaydi va yangi ish o‘rinlari yaratadi."] }
    ],
    quiz: [
      { q: "Quyidagilardan qaysi biri ijtimoiy majmuaga kiradi?", options: ["Ta’lim", "Neft qazib olish", "Paxta tozalash", "Gaz quvuri"], answer: 0, explain: "Ta’lim ijtimoiy majmua tarkibiga kiradi." },
      { q: "Xizmat ko‘rsatish sohasi asosan qayerda rivojlangan?", options: ["Shaharlarda", "Cho‘llarda", "Tog‘ cho‘qqilarida", "Daryo bo‘yida yo‘q"], answer: 0, explain: "Xizmat sohasi shaharlarda ko‘proq rivojlangan." },
      { q: "Sog‘liqni saqlash qaysi majmuaga kiradi?", options: ["Ijtimoiy majmua", "Yoqilg‘i sanoati", "Transport", "Qishloq xo‘jaligi"], answer: 0, explain: "Sog‘liqni saqlash ijtimoiy majmua tarkibida." },
      { q: "Quyidagilardan qaysi biri xizmat ko‘rsatish sohasiga kiradi?", options: ["Bank xizmati", "Paxta yig‘ish", "Ko‘mir qazish", "Tuz ishlab chiqarish"], answer: 0, explain: "Bank xizmati xizmat ko‘rsatish sohasiga kiradi." }
    ],
    homework: [
      { task: "Mahalliy hududingizdagi 5 ta xizmat ko‘rsatish obyektini (maktab, bank, klinika va boshqalar) sanab yozing." },
      { task: "Qishloq va shaharda ijtimoiy xizmatlar sifatidagi farqni jadvalda taqqoslang." },
      { task: "Ta’lim xizmatining jamiyat rivojidagi rolini 5 gap bilan yozing." }
    ]
  },
  {
    id: "g9-7", title: "Iqtisodiy rayonlar",
    sections: [
      { h: "Rayonlashtirish mohiyati", p: ["Iqtisodiy rayon — tabiiy sharoit, resurslar va xo‘jalik tarmoqlari o‘xshash hududlarning birlashmasi.", "Har bir rayon o‘ziga xos ixtisoslashuvga ega."] },
      { h: "Asosiy rayonlar", p: ["Toshkent rayoni: sanoat, xizmat ko‘rsatish va ta’lim markazi.", "Farg‘ona vodiysi: zich aholi, paxta, ipakchilik va sanoat.", "Zarafshon va Qashqadaryo-Surxondaryo hududlari: paxta, gaz, ma’dan va qishloq xo‘jaligi.", "Xorazm va Qoraqalpog‘iston: sug‘orma dehqonchilik, gaz va tabiiy resurslar."] }
    ],
    quiz: [
      { q: "Iqtisodiy rayon nima?", options: ["Bir xil xo‘jalik xususiyatiga ega hududlar birlashmasi", "Faqat shahar", "Faqat tog‘lar", "Dengiz qirg‘og‘i"], answer: 0, explain: "Iqtisodiy rayon xo‘jalik xususiyatlari o‘xshash hududlar birlashmasi." },
      { q: "Qaysi rayon zich aholi va paxta ishlab chiqarishi bilan mashhur?", options: ["Farg‘ona vodiysi", "Ustyurt", "Qizilqum", "Nukus"], answer: 0, explain: "Farg‘ona vodiysi zich aholi va paxtachilik bilan mashhur." },
      { q: "Toshkent rayoni asosan nimasi bilan ajralib turadi?", options: ["Sanoat va xizmat ko‘rsatish", "Faqat cho‘l chorvachiligi", "Muzliklar", "Dengiz portlari"], answer: 0, explain: "Toshkent rayoni sanoat va xizmat markazi." },
      { q: "Xorazm qaysi xo‘jalik turi bilan bog‘liq?", options: ["Sug‘orma dehqonchilik", "Dengiz baliqchiligi", "Muz qazib olish", "Kosmik sanoat"], answer: 0, explain: "Xorazmda sug‘orma dehqonchilik rivojlangan." }
    ],
    homework: [
      { task: "Xaritada 4 ta iqtisodiy rayonni belgilang va har birining asosiy xo‘jalik tarmog‘ini yozing." },
      { task: "Farg‘ona vodiysi va Xorazm rayonini xo‘jalik jihatidan taqqoslang." },
      { task: "Mahalliy hududingiz qaysi iqtisodiy rayonga kirishini aniqlab, uning ixtisosligini izohlang." }
    ]
  },
  {
    id: "g9-8", title: "Turizm va rekreatsiya",
    sections: [
      { h: "Tarixiy-madaniy turizm", p: ["Samarqand (Registon), Buxoro, Xiva (Ichan qal‘a) va Shahrisabz tarixiy yodgorliklari bilan mashhur.", "Ichan qal‘a Xiva shahrida joylashgan va YUNESKO Jahon merosi ro‘yxatiga kiritilgan."] },
      { h: "Tabiat va sog‘lomlashtirish turizmi", p: ["Chimyon, Chorvoq va Chotqol tog‘lari dam olish uchun qulay.", "Tog‘ havosi va chiroyli landshaftlar ekoturizm uchun imkoniyat yaratadi."] },
      { h: "Ahamiyati", p: ["Turizm xizmat ko‘rsatish sohasining muhim qismi, u ish o‘rinlari yaratadi va mahalliy aholi daromadini oshiradi."] }
    ],
    quiz: [
      { q: "Registon maydoni qaysi shaharda joylashgan?", options: ["Samarqand", "Toshkent", "Xiva", "Termiz"], answer: 0, explain: "Registon Samarqandda joylashgan." },
      { q: "Ichan qal‘a qaysi shaharda?", options: ["Xiva", "Buxoro", "Nukus", "Qarshi"], answer: 0, explain: "Ichan qal‘a Xiva shahrida." },
      { q: "Qaysi joy tog‘ dam olish maskani hisoblanadi?", options: ["Chimyon", "Aydarko‘l", "Sariqamish", "Ustyurt"], answer: 0, explain: "Chimyon tog‘ kurorti sifatida mashhur." },
      { q: "Turizm qaysi xizmat turiga kiradi?", options: ["Xizmat ko‘rsatish", "Qazib olish sanoati", "Qishloq xo‘jaligi", "Energetika"], answer: 0, explain: "Turizm xizmat ko‘rsatish sohasiga kiradi." }
    ],
    homework: [
      { task: "Turistik marshrut tuzing: 3 ta shahar yoki maskanni tanlab, ularning tarixiy yoki tabiiy ahamiyatini yozing." },
      { task: "Tarixiy turizm va tabiat turizmi o‘rtasidagi farqni jadvalda ko‘rsating." },
      { task: "Mahalliy hududingizdagi bitta turistik joyni tavsiflab, uni targ‘ib qilish uchun 5 gaplik matn yozing." }
    ]
  }
  ]
}
];
