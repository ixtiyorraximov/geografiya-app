// Mavzular: rasmdagi dastur ro'yxati asosida tuzilgan.
// Course -> groups (bo'limlar) -> topics. Har bir mavzu: sections, quiz (answer = to'g'ri javob indeksi, 0 dan), homework.
const COURSES = [
{
  id: "g8",
  title: "8-sinf",
  subtitle: "O‘zbekiston tabiiy geografiyasi",
  groups: [
  { title: "Tabiiy geografiya", topics: [
  {
    id: "g8-1", title: "O‘zbekistonning geografik o‘rni, chegaralari va maydoni",
    sections: [
      { h: "Joylashuvi", p: ["O‘zbekiston Markaziy Osiyoning markaziy qismida, Yevrosiyo materigi ichida joylashgan.", "Maydoni taxminan 449 ming km² ga teng."] },
      { h: "Chegaralari", p: ["Mamlakat 5 ta davlat bilan chegaradosh: Qozog‘iston, Qirg‘iziston, Tojikiston, Afg‘oniston va Turkmaniston.", "Dengizga chiqish imkoniyati yo‘q, shuning uchun u quruqlikdagi davlat hisoblanadi."] }
    ],
    quiz: [
      { q: "O‘zbekiston bilan chegaradosh bo‘lmagan davlat qaysi?", options: ["Qozog‘iston", "Qirg‘iziston", "Eron", "Turkmaniston"], answer: 2, explain: "Eron O‘zbekiston bilan chegaradosh emas." },
      { q: "O‘zbekistonning taxminiy maydoni qancha?", options: ["90 ming km²", "449 ming km²", "900 ming km²", "2 mln km²"], answer: 1, explain: "Maydoni taxminan 449 ming km²." },
      { q: "O‘zbekistonning dengizga chiqish imkoniyati bormi?", options: ["Ha, Orol dengizi orqali", "Yo‘q", "Ha, Kaspiy orqali", "Ha, Qora dengiz orqali"], answer: 1, explain: "O‘zbekiston quruqlikdagi davlat." }
    ],
    homework: [
      { task: "Xaritada O‘zbekiston chegaradosh davlatlarini belgilang va yo‘nalishini daftarga yozing." },
      { task: "Dengizga chiqishi yo‘qligi iqtisodiyotga qanday ta’sir qilishini 5 gap bilan yozing." }
    ]
  },
  {
    id: "g8-2", title: "Yer yuzasi, geologik tuzilishi va foydali qazilmalari",
    sections: [
      { h: "Yer yuzasi", p: ["Qizilqum va Ustyurt yassi tekisliklar va platolar, sharqda esa Tyan-Shan va Pomir-Oloy tog‘ tizimlari joylashgan.", "Farg‘ona vodiysi tog‘lar orasida yotadigan eng katta vodiy hisoblanadi."] },
      { h: "Geologik tuzilishi", p: ["Mamlakat hududi Turon plitasida joylashgan. Tekisliklar cho‘kindi jinslardan, tog‘lar esa burmali tuzilishdan iborat.", "Foydali qazilmalar asosan cho‘kindi jinslar bilan bog‘liq."] },
      { h: "Foydali qazilmalar", p: ["Tabiiy gaz, neft, ko‘mir, oltin, mis va uran asosiy foydali qazilmalar hisoblanadi."] }
    ],
    quiz: [
      { q: "Mamlakat hududi qaysi plitada joylashgan?", options: ["Turon plitasi", "Hind plitasi", "Tinch okean plitasi", "Afrika plitasi"], answer: 0, explain: "O‘zbekiston Turon plitasida joylashgan." },
      { q: "Qaysi yer shakli yassi-qirli plato?", options: ["Ustyurt", "Farg‘ona vodiysi", "Hisor tog‘lari", "Qizilqum"], answer: 0, explain: "Ustyurt yassi-qirli plato." },
      { q: "Quyidagilardan qaysi biri foydali qazilma?", options: ["Tabiiy gaz", "Archa", "Tugay", "Saksovul"], answer: 0, explain: "Tabiiy gaz foydali qazilma." }
    ],
    homework: [
      { task: "Xaritada Qizilqum, Ustyurt va Farg‘ona vodiysini toping va ularning joylashuvini yozing." },
      { task: "Mahalliy hududingizdagi foydali qazilmani aniqlab, 4 gap bilan tavsiflang." }
    ]
  },
  {
    id: "g8-3", title: "O‘zbekiston iqlimi",
    sections: [
      { h: "Iqlim turi", p: ["O‘zbekiston iqlimi keskin kontinental va asosan quruq. Yoz issiq, qish sovuq bo‘ladi.", "Quyoshli kunlar soni juda ko‘p."] },
      { h: "Yog‘in va harorat", p: ["Tekislik va cho‘llarda yog‘in kam, tog‘larda esa ko‘p bo‘ladi. Yozda kunduzi harorat ba’zan 40°C dan oshadi."] }
    ],
    quiz: [
      { q: "O‘zbekiston iqlimi qanday?", options: ["Dengiz iqlimi", "Keskin kontinental", "Tropik nam", "Qutb iqlimi"], answer: 1, explain: "Iqlim keskin kontinental va quruq." },
      { q: "Yog‘in eng ko‘p qayerda tushadi?", options: ["Cho‘llarda", "Tekisliklarda", "Tog‘larda", "Ustyurtda"], answer: 2, explain: "Tog‘larda yog‘in miqdori eng ko‘p." },
      { q: "Qishloq xo‘jaligi uchun asosiy muammo nima?", options: ["Ortiqcha yog‘in", "Suv tanqisligi", "Muzliklar", "Dengiz namligi"], answer: 1, explain: "Quruq iqlim sababli sug‘orish muhim." }
    ],
    homework: [
      { task: "Bir hafta davomida kunlik haroratni yozib boring va o‘rtacha qiymatni hisoblang." },
      { task: "Tog‘ va tekislikdagi iqlim farqlarini jadvalda taqqoslang." }
    ]
  },
  {
    id: "g8-4", title: "O‘zbekistonning ichki suvlari va suv boyliklari",
    sections: [
      { h: "Asosiy daryolar", p: ["Amudaryo va Sirdaryo mamlakatning eng yirik daryolari. Amudaryo Pomirdan, Sirdaryo esa Tyan-Shandan boshlanadi.", "Zarafshon, Qashqadaryo, Surxondaryo va Chirchiq ham muhim daryolar."] },
      { h: "Ko‘l va suv omborlari", p: ["Tabiiy ko‘llar kam: Aydarko‘l va Sariqamish. Chorvoq va Tuyamo‘yin sun’iy suv omborlari hisoblanadi."] },
      { h: "Orol muammosi", p: ["Daryo suvining katta qismi sug‘orishga sarflangani sababli Orol dengizi qisqardi. Bu ekologik falokatga olib keldi."] }
    ],
    quiz: [
      { q: "Qaysi daryo Pomir tog‘laridan boshlanadi?", options: ["Sirdaryo", "Amudaryo", "Chirchiq", "Zarafshon"], answer: 1, explain: "Amudaryo Pomirdan boshlanadi." },
      { q: "Orol dengizi qisqarishining asosiy sababi?", options: ["Zilzila", "Daryo suvining sug‘orishga ko‘p sarflanishi", "Muzlar erishi", "Vulqon"], answer: 1, explain: "Sug‘orish uchun suv ko‘p olingani sababli dengiz qisqardi." },
      { q: "Quyidagilardan qaysi biri sun’iy suv ombori?", options: ["Aydarko‘l", "Sariqamish", "Chorvoq", "Tuzkon"], answer: 2, explain: "Chorvoq sun’iy suv ombori." }
    ],
    homework: [
      { task: "Amudaryo va Sirdaryo oqimini xaritada chizing va quyilish joyini yozing." },
      { task: "Orol muammosi haqida sabab, oqibat va bitta yechimni 6 gap bilan yozing." }
    ]
  },
  {
    id: "g8-5", title: "O‘zbekiston tuproqlari, o‘simlik va hayvonot dunyosi",
    sections: [
      { h: "Tuproqlar", p: ["Tekisliklarda bo‘z tuproqlar, tog‘ oldida sur-qo‘ng‘ir tuproqlar keng tarqalgan. Taqir tuproqlar sirti yoriqli va tekis bo‘ladi.", "Noto‘g‘ri sug‘orish tuproqni sho‘rlantiradi."] },
      { h: "O‘simlik va hayvonot", p: ["Cho‘llarda saksovul, cherkez va juzg‘un o‘sadi. Tog‘larda archa va pista uchraydi, daryo bo‘ylarida tugay o‘rmonlari bor.", "Cho‘llarda gazel (jayron) va turli sudralib yuruvchilar yashaydi."] }
    ],
    quiz: [
      { q: "Tekisliklarda keng tarqalgan tuproq qaysi?", options: ["Bo‘z tuproq", "Torf", "Podzol", "Muzlik tuprog‘i"], answer: 0, explain: "Bo‘z tuproqlar tekisliklarda keng tarqalgan." },
      { q: "Cho‘lga xos butalar qaysi?", options: ["Saksovul", "Archa", "Qayin", "Bambuk"], answer: 0, explain: "Saksovul cho‘l o‘simligi." },
      { q: "Daryo bo‘yidagi o‘rmon turi qaysi?", options: ["Tugay", "Ignabargli", "Mangrov", "Tundra"], answer: 0, explain: "Daryo bo‘yidagi o‘rmonlar tugay deyiladi." }
    ],
    homework: [
      { task: "Bo‘z va taqir tuproqni farqlovchi 3 ta belgini jadvalga yozing." },
      { task: "Cho‘l o‘simligi va tog‘ o‘simligidan bittadan tanlab, moslashish belgisini izohlang." }
    ]
  },
  {
    id: "g8-6", title: "O‘zbekistonning tabiiy boyliklari va ularni muhofaza qilish",
    sections: [
      { h: "Boyliklar", p: ["Tabiiy gaz mamlakatning asosiy boyligi. Shurtan va Mingbuloq konlari yirik. Angren ko‘mir koni, Olmaliq mis koni, Muruntau oltin koni mashhur."] },
      { h: "Muhofaza", p: ["Ko‘pchilik boyliklar tiklanmaydi, shuning uchun ulardan tejab foydalanish kerak.", "Qo‘riqxonalar, milliy bog‘lar va Qizil kitob tabiatni saqlash uchun xizmat qiladi."] }
    ],
    quiz: [
      { q: "Mamlakatning asosiy yoqilg‘i boyligi qaysi?", options: ["Tabiiy gaz", "Tuz", "Gips", "Oltin"], answer: 0, explain: "Tabiiy gaz asosiy yoqilg‘i boyligi." },
      { q: "Dunyoga mashhur oltin koni qaysi?", options: ["Muruntau", "Angren", "Olmaliq", "Shurtan"], answer: 0, explain: "Muruntau oltin koni." },
      { q: "Tabiatni muhofaza qilish uchun nima tashkil etiladi?", options: ["Qo‘riqxonalar", "Aeroportlar", "Kanallar", "Zavodlar"], answer: 0, explain: "Qo‘riqxonalar tabiatni himoya qiladi." }
    ],
    homework: [
      { task: "Gaz, ko‘mir va mis konlarining joylashgan joyini xaritada belgilang." },
      { task: "Tiklanmaydigan boyliklardan tejab foydalanish uchun 3 ta maslahat yozing." }
    ]
  },
  {
    id: "g8-7", title: "Tabiat komplekslari tavsifi. O‘zbekistonning tabiiy geografik okruglari",
    sections: [
      { h: "Tabiat kompleksi", p: ["Tabiat kompleksi — relyef, iqlim, suv, tuproq va o‘simlik-hayvonot dunyosi o‘zaro bog‘liq holda yaxlit tizim hosil qilgan hudud.", "O‘zbekiston hududi o‘z tabiiy sharoitiga ko‘ra bir nechta tabiiy geografik okruglarga bo‘linadi."] },
      { h: "Okruglar", p: ["Okruglar tekislik, tog‘ va vodiy hududlarini o‘z ichiga oladi. Har bir okrug tabiiy sharoiti, iqlimi va xo‘jalik yo‘nalishi bilan farqlanadi."] }
    ],
    quiz: [
      { q: "Tabiat kompleksi nimalardan iborat?", options: ["Faqat relyefdan", "Relyef, iqlim, suv, tuproq va o‘simlik-hayvonot dunyosi", "Faqat aholidan", "Faqat sanoatdan"], answer: 1, explain: "Tabiat kompleksi tabiiy elementlarning yaxlit tizimi." },
      { q: "Tabiiy geografik okrug nima?", options: ["Tabiiy sharoiti o‘xshash hudud", "Faqat shahar", "Sun’iy kanal", "Dengiz qirg‘og‘i"], answer: 0, explain: "Okrug tabiiy sharoiti o‘xshash hudud." },
      { q: "Okruglar nimalar bilan farqlanadi?", options: ["Tabiiy sharoit va xo‘jalik yo‘nalishi", "Faqat rang", "Faqat aholi soni", "Faqat sana"], answer: 0, explain: "Okruglar tabiiy sharoit va xo‘jalik bilan farqlanadi." }
    ],
    homework: [
      { task: "Xaritada 5 ta tabiiy geografik okrugni belgilang va ularning joylashuvini yozing." },
      { task: "Tekislik va tog‘ okruglarining farqini jadvalda ko‘rsating." }
    ]
  },
  {
    id: "g8-8", title: "Chirchiq-Ohangaron tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Okrug Toshkent viloyatining shimoli-sharqida, tog‘ oldi va vodiy hududlarida joylashgan.", "Chirchiq va Ohangaron daryolari okrug orqali oqadi."] },
      { h: "Xo‘jalik", p: ["Meva-sabzavotchilik, uzumchilik va sanoat (Toshkent atrofi) rivojlangan. Tog‘ yonbag‘ri dam olish uchun ham qulay."] }
    ],
    quiz: [
      { q: "Chirchiq-Ohangaron okrugi qayerda joylashgan?", options: ["Toshkent viloyati shimoli-sharqida", "Xorazmda", "Surxondaryoda", "Ustyurtda"], answer: 0, explain: "Okrug Toshkent viloyatining shimoli-sharqida." },
      { q: "Okrugdan oqib o‘tadigan daryolardan biri?", options: ["Chirchiq", "Amudaryo", "Zarafshon", "Qashqadaryo"], answer: 0, explain: "Chirchiq daryosi okrug orqali oqadi." },
      { q: "Okrugda qaysi xo‘jalik turi rivojlangan?", options: ["Meva-sabzavotchilik", "Dengiz baliqchiligi", "Muz qazib olish", "Tuya chorvachiligi"], answer: 0, explain: "Meva-sabzavotchilik okrugda rivojlangan." }
    ],
    homework: [
      { task: "Chirchiq va Ohangaron daryolarini xaritada toping va ularning oqish yo‘nalishini yozing." },
      { task: "Okrugning xo‘jalik afzalliklarini 4 gap bilan tavsiflang." }
    ]
  },
  {
    id: "g8-9", title: "Farg‘ona tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi va tabiati", p: ["Farg‘ona vodiysi tog‘lar bilan o‘ralgan, mamlakatning sharqida joylashgan eng katta vodiy.", "Sirdaryo vodiy bo‘ylab oqadi, iqlimi mo‘tadil va unumdor tuproqlar bor."] },
      { h: "Xo‘jalik", p: ["Paxtachilik, ipakchilik, meva-sabzavotchilik va sanoat rivojlangan. Aholi zichligi mamlakatda eng yuqori."] }
    ],
    quiz: [
      { q: "Farg‘ona okrugi qaysi tog‘lar bilan o‘ralgan?", options: ["Tog‘lar bilan o‘ralgan vodiy", "Dengiz bilan", "Cho‘l bilan", "Muzliklar bilan"], answer: 0, explain: "Farg‘ona vodiysi tog‘lar bilan o‘ralgan." },
      { q: "Vodiy bo‘ylab qaysi daryo oqadi?", options: ["Sirdaryo", "Amudaryo", "Zarafshon", "Surxondaryo"], answer: 0, explain: "Sirdaryo Farg‘ona vodiysi bo‘ylab oqadi." },
      { q: "Okrugda eng ko‘p ekiladigan ekin qaysi?", options: ["Paxta", "Kakao", "Choy", "Kofe"], answer: 0, explain: "Paxta ekish keng tarqalgan." }
    ],
    homework: [
      { task: "Farg‘ona vodiysi chegarasini xaritada chizing." },
      { task: "Aholi zichligi yuqori bo‘lishining sabablarini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g8-10", title: "Mirzacho‘l tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Mirzacho‘l Sirdaryo va Zarafshon daryolari orasida, asosan Jizzax viloyatida joylashgan.", "Hudud cho‘l-dasht tabiatiga ega va bir qismi sug‘orish orqali o‘zlashtirilgan."] },
      { h: "Xo‘jalik", p: ["Sug‘oriladigan dehqonchilik va paxtachilik rivojlangan. Kanallar orqali suv keltiriladi."] }
    ],
    quiz: [
      { q: "Mirzacho‘l qaysi daryolar orasida joylashgan?", options: ["Sirdaryo va Zarafshon", "Amudaryo va Murg‘ob", "Chirchiq va Ohangaron", "Pskem va Qoradaryo"], answer: 0, explain: "Mirzacho‘l Sirdaryo va Zarafshon orasida." },
      { q: "Mirzacho‘lning asosiy tabiiy turi qaysi?", options: ["Cho‘l-dasht", "Tundra", "Tropik o‘rmon", "Muzlik"], answer: 0, explain: "Mirzacho‘l cho‘l-dasht tabiatiga ega." },
      { q: "Hududda suv qanday keltiriladi?", options: ["Kanallar orqali", "Dengiz orqali", "Yomg‘ir bilan", "Muzlik erishi bilan"], answer: 0, explain: "Sug‘orish kanallari orqali amalga oshiriladi." }
    ],
    homework: [
      { task: "Mirzacho‘lning xaritadagi o‘rnini toping va chegaralarini yozing." },
      { task: "Sug‘orish cho‘l hududlarida nega muhimligini 4 gap bilan tushuntiring." }
    ]
  },
  {
    id: "g8-11", title: "O‘rta Zarafshon tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Okrug Zarafshon daryosining o‘rta oqimi bo‘ylab joylashgan. Samarqand va Navoiy viloyatlarining bir qismi shu yerda.", "Tabiiy sharoit vohalarda sug‘orma dehqonchilikka qulay."] },
      { h: "Xo‘jalik", p: ["Paxta, bug‘doy, meva-sabzavot ekiladi. Navoiy hududida kon-metallurgiya sanoati rivojlangan."] }
    ],
    quiz: [
      { q: "Okrug qaysi daryo bo‘ylab joylashgan?", options: ["Zarafshon", "Sirdaryo", "Chirchiq", "Pskem"], answer: 0, explain: "Okrug Zarafshonning o‘rta oqimi bo‘ylab." },
      { q: "Okrug qaysi shahar atrofida joylashgan?", options: ["Samarqand", "Nukus", "Termiz", "Andijon"], answer: 0, explain: "Samarqand okrug hududida." },
      { q: "Navoiy hududida qaysi sanoat rivojlangan?", options: ["Kon-metallurgiya", "Baliqchilik", "Choy", "Dengiz kemasozligi"], answer: 0, explain: "Navoiyda kon-metallurgiya sanoati rivojlangan." }
    ],
    homework: [
      { task: "Zarafshon daryosi o‘rta oqimidagi yirik shaharlarni xaritada belgilang." },
      { task: "Vohada sug‘orma dehqonchilik qulay bo‘lishining sabablarini yozing." }
    ]
  },
  {
    id: "g8-12", title: "Qashqadaryo tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Okrug janubi-g‘arbda, Qashqadaryo viloyati hududida joylashgan. Hudud tog‘ va tog‘ oldi zonalarini o‘z ichiga oladi.", "Qashqadaryo daryosi okrug orqali oqadi."] },
      { h: "Xo‘jalik", p: ["Paxtachilik, chorvachilik va neft-gaz sanoati rivojlangan. Shahrisabz tarixiy shahar sifatida mashhur."] }
    ],
    quiz: [
      { q: "Qashqadaryo okrugi mamlakatning qaysi qismida?", options: ["Janubi-g‘arbida", "Shimoli-sharqida", "Shimolida", "Markazida"], answer: 0, explain: "Okrug janubi-g‘arbda joylashgan." },
      { q: "Okrug orqali oqadigan daryo qaysi?", options: ["Qashqadaryo", "Amudaryo", "Sirdaryo", "Chirchiq"], answer: 0, explain: "Qashqadaryo daryosi." },
      { q: "Shahrisabz nima bilan mashhur?", options: ["Tarixiy shahar", "Dengiz porti", "Muz saroyi", "Ustyurt konlari"], answer: 0, explain: "Shahrisabz tarixiy shahar." }
    ],
    homework: [
      { task: "Qashqadaryo okrugi chegaralarini xaritada belgilang." },
      { task: "Tog‘ oldi zonasi xo‘jaligi haqida 4 gap yozing." }
    ]
  },
  {
    id: "g8-13", title: "Surxondaryo tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi va iqlimi", p: ["Okrug mamlakatning eng janubida, Surxon vodiysida joylashgan. Iqlimi juda issiq va quruq, subtropik xususiyatga ega.", "Amudaryo okrugning janubiy chegarasi bo‘ylab oqadi."] },
      { h: "Xo‘jalik", p: ["Paxtachilik, sabzavot va poliz, chorvachilik rivojlangan. Termiz va Boysun shu hududda."] }
    ],
    quiz: [
      { q: "Surxondaryo okrugi qaerda joylashgan?", options: ["Mamlakatning eng janubida", "Eng shimolida", "Sharqida tog‘larda", "G‘arbida dengiz yonida"], answer: 0, explain: "Okrug mamlakatning eng janubida." },
      { q: "Okrugning iqlimi qanday?", options: ["Issiq va quruq", "Muzlik", "Sovuq va nam", "Dengiz iqlimi"], answer: 0, explain: "Iqlim issiq va quruq." },
      { q: "Termiz qaysi okrugda joylashgan?", options: ["Surxondaryo", "Farg‘ona", "Mirzacho‘l", "Ustyurt"], answer: 0, explain: "Termiz Surxondaryo okrugida." }
    ],
    homework: [
      { task: "Amudaryoning Surxondaryo okrugi bo‘ylab o‘tishini xaritada ko‘rsating." },
      { task: "Okrugda issiq iqlim qanday ekinlar yetishtirishga qulayligini yozing." }
    ]
  },
  {
    id: "g8-14", title: "Quyi Zarafshon tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Okrug Zarafshon daryosining quyi oqimida, Buxoro viloyatining bir qismida joylashgan.", "Daryo suvi quyi oqimda kamayadi va cho‘l hududlariga yetib bormaydi."] },
      { h: "Xo‘jalik", p: ["Sug‘oriladigan dehqonchilik, qoraqo‘l qo‘ychiligi (karakul) va paxtachilik rivojlangan."] }
    ],
    quiz: [
      { q: "Quyi Zarafshon qaysi viloyatda joylashgan?", options: ["Buxoro", "Xorazm", "Toshkent", "Termiz"], answer: 0, explain: "Okrug Buxoro viloyatining bir qismida." },
      { q: "Okrugda qaysi chorvachilik rivojlangan?", options: ["Qoraqo‘l qo‘ychiligi", "Baliqchilik", "Tuyachilik", "Arichilik"], answer: 0, explain: "Karakul (qoraqo‘l) qo‘ychiligi rivojlangan." },
      { q: "Quyi oqimda daryo suvi qanday holatga keladi?", options: ["Kamayadi", "Ko‘payadi", "Muzlaydi", "Dengizga aylanadi"], answer: 0, explain: "Quyi oqimda suv kamayadi." }
    ],
    homework: [
      { task: "Zarafshon daryosining quyi oqimini xaritada kuzating va yozing." },
      { task: "Karakul chorvachiligining iqtisodiy ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g8-15", title: "Qizilqum tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi va tabiati", p: ["Qizilqum Amudaryo va Sirdaryo orasida joylashgan yirik qumli cho‘l. Hudud asosan tekislikdan iborat.", "Iqlimi juda quruq, yozi issiq, qumlar harakatchan."] },
      { h: "Xo‘jalik", p: ["Qumli cho‘l o‘simliklari (saksovul, cherkez) chorvasi bor. Ayrim hududlarda gaz, oltin va boshqa foydali qazilmalar qazib olinadi."] }
    ],
    quiz: [
      { q: "Qizilqum qaysi daryolar orasida joylashgan?", options: ["Amudaryo va Sirdaryo", "Zarafshon va Chirchiq", "Surxondaryo va Qashqadaryo", "Pskem va Qoradaryo"], answer: 0, explain: "Qizilqum Amudaryo va Sirdaryo orasida." },
      { q: "Qizilqumning asosiy tabiiy turi qaysi?", options: ["Qumli cho‘l", "Tog‘", "O‘rmon", "Muzlik"], answer: 0, explain: "Qizilqum qumli cho‘l." },
      { q: "Qizilqumda qaysi o‘simlik keng tarqalgan?", options: ["Saksovul", "Archa", "Pista", "Qamish"], answer: 0, explain: "Saksovul cho‘lda keng tarqalgan." }
    ],
    homework: [
      { task: "Qizilqumni xaritada belgilang va uning chegaralarini yozing." },
      { task: "Qumli cho‘l iqlimining xo‘jalikka ta’sirini 4 gap bilan tushuntiring." }
    ]
  },
  {
    id: "g8-16", title: "Quyi Amudaryo tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Okrug Xorazm viloyati hududida, Amudaryoning quyi oqimida joylashgan.", "Daryo bu yerda deltaga bo‘linadi va ko‘plab tarmoqlar hosil qiladi."] },
      { h: "Xo‘jalik", p: ["Sug‘oriladigan dehqonchilik, tugay o‘rmonlari va qamishzorlar mavjud. Xiva tarixiy shahar sifatida mashhur."] }
    ],
    quiz: [
      { q: "Quyi Amudaryo qaysi viloyatda?", options: ["Xorazm", "Samarqand", "Andijon", "Farg‘ona"], answer: 0, explain: "Okrug Xorazm viloyatida." },
      { q: "Amudaryo quyi oqimida qanday hudud hosil qiladi?", options: ["Delta", "Vodiy", "Plato", "Muzlik"], answer: 0, explain: "Daryo deltani hosil qiladi." },
      { q: "Xiva nima bilan mashhur?", options: ["Tarixiy shahar", "Metro", "Dengiz porti", "Aeroport"], answer: 0, explain: "Xiva tarixiy shahar." }
    ],
    homework: [
      { task: "Amudaryo deltasini xaritada belgilang va tarmoqlar sonini taxmin qiling." },
      { task: "Quyi Amudaryo xo‘jaligini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g8-17", title: "Ustyurt tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi va tabiati", p: ["Ustyurt Qoraqalpog‘iston hududining g‘arbida joylashgan yassi-qirli plato.", "Iqlimi juda quruq, o‘simlik kam, relyef tekis."] },
      { h: "Xo‘jalik", p: ["Hududda neft va tabiiy gaz konlari bor. Chorva boqish va sanoat asosiy yo‘nalishlar."] }
    ],
    quiz: [
      { q: "Ustyurt qaysi hududda joylashgan?", options: ["Qoraqalpog‘istonning g‘arbida", "Toshkentda", "Farg‘onada", "Samarqandda"], answer: 0, explain: "Ustyurt Qoraqalpog‘istonning g‘arbida." },
      { q: "Ustyurt qanday yer shakli?", options: ["Yassi-qirli plato", "Vodiy", "Delta", "Muzlik"], answer: 0, explain: "Ustyurt yassi-qirli plato." },
      { q: "Ustyurtda qaysi foydali qazilma bor?", options: ["Neft va gaz", "Oltin", "Mis", "Tuz"], answer: 0, explain: "Neft va tabiiy gaz konlari bor." }
    ],
    homework: [
      { task: "Ustyurtni xaritada toping va uning chegaralarini yozing." },
      { task: "Ustyurt iqlimi nega quruq ekanligini 4 gap bilan tushuntiring." }
    ]
  },
  {
    id: "g8-18", title: "Orol tabiiy geografik okrugi",
    sections: [
      { h: "Joylashuvi", p: ["Okrug Orol dengizi atrofida, Qoraqalpog‘iston hududida joylashgan.", "Dengiz qurib qolgan tubi (Orolbo‘yi) hozirda cho‘lga aylangan."] },
      { h: "Ekologik muammo", p: ["Orol dengizi qisqarishi natijasida tuz-chang bo‘ronlari, iqlim o‘zgarishi va aholi salomatligiga zarar yuzaga keldi.", "Muynak shahri dengiz bilan bog‘lanishni yo‘qotgan."] }
    ],
    quiz: [
      { q: "Orol okrugi qaysi hududda?", options: ["Qoraqalpog‘iston", "Toshkent", "Farg‘ona", "Surxondaryo"], answer: 0, explain: "Orol okrugi Qoraqalpog‘iston hududida." },
      { q: "Orol dengizi qisqarishi qanday oqibat keltirdi?", options: ["Tuz-chang bo‘ronlari", "Qor yog‘ishi ko‘paydi", "Yangi tog‘lar paydo bo‘ldi", "Dengiz kengaydi"], answer: 0, explain: "Qurib qolgan tubdan tuz-chang ko‘tariladi." },
      { q: "Muynak shahri nima bilan bog‘liq?", options: ["Orol dengizi", "Pamir", "Ustyurt gazi", "Zarafshon"], answer: 0, explain: "Muynak Orol dengizi bilan bog‘liq shahar." }
    ],
    homework: [
      { task: "Orol dengizi chegaralarining o‘zgarishini xaritada solishtiring." },
      { task: "Orol muammosini kamaytirish uchun 3 ta chora yozing." }
    ]
  }
  ] }
  ]
},
{
  id: "g9",
  title: "9-sinf",
  subtitle: "O‘zbekiston iqtisodiy va ijtimoiy geografiyasi",
  groups: [
  { title: "1. O‘zbekistonning geografik o‘rni va ma’muriy-hududiy tuzilishi", topics: [
  {
    id: "g9-1", title: "O‘zbekistonga sayohat",
    sections: [
      { h: "Tanishuv", p: ["O‘zbekiston Markaziy Osiyoda joylashgan, tarixiy Ipak yo‘li bo‘ylab yirik shaharlar va yodgorliklari bilan tanilgan.", "Mamlakatda turizm uchun Samarqand, Buxoro, Xiva va tog‘ kurortlari qulay."] }
    ],
    quiz: [
      { q: "O‘zbekiston tarixiy qaysi yo‘l bo‘ylab mashhur bo‘lgan?", options: ["Ipak yo‘li", "Temir yo‘l", "Dengiz yo‘li", "Havo yo‘li"], answer: 0, explain: "Ipak yo‘li bo‘ylab yirik shaharlar bo‘lgan." },
      { q: "Qaysi shahar tarixiy yodgorliklari bilan mashhur?", options: ["Samarqand", "Nukus", "Olmaliq", "Angren"], answer: 0, explain: "Samarqand tarixiy yodgorliklari bilan mashhur." },
      { q: "Mamlakatda turizm uchun qaysi tog‘ kurorti mashhur?", options: ["Chimyon", "Ustyurt", "Qizilqum", "Orol"], answer: 0, explain: "Chimyon tog‘ kurorti." }
    ],
    homework: [
      { task: "Samarqand, Buxoro va Xivadan birini tanlab, uning tarixiy ahamiyatini 4 gap bilan yozing." },
      { task: "O‘zbekistonga kelgan sayyohga 3 ta yo‘nalish tavsiya qiling." }
    ]
  },
  {
    id: "g9-2", title: "O‘zbekistonning geografik o‘rni",
    sections: [
      { h: "Geografik o‘rin", p: ["O‘zbekiston Markaziy Osiyoda, Yevrosiyo materigining ichki qismida joylashgan. Dengizga chiqishi yo‘q.", "Geografik o‘rin iqtisodiyot va transport yo‘nalishlariga ta’sir qiladi."] }
    ],
    quiz: [
      { q: "O‘zbekiston qaysi mintaqada joylashgan?", options: ["Markaziy Osiyo", "Janubiy Amerika", "Skandinaviya", "Avstraliya"], answer: 0, explain: "O‘zbekiston Markaziy Osiyoda." },
      { q: "O‘zbekistonning dengizga chiqishi bormi?", options: ["Yo‘q", "Ha", "Faqat Orol", "Faqat Kaspiy"], answer: 0, explain: "Mamlakat dengizga chiqmaydi." },
      { q: "Geografik o‘rin nimaga ta’sir qiladi?", options: ["Transport va iqtisodiyotga", "Faqat ob-havoga", "Faqat tilga", "Faqat sportga"], answer: 0, explain: "Geografik o‘rin transport va iqtisodiyotga ta’sir qiladi." }
    ],
    homework: [
      { task: "Xaritada O‘zbekistonning qo‘shni davlatlarini belgilang." },
      { task: "Dengizga chiqish imkoniyati yo‘qligi transportga qanday ta’sir qilishini yozing." }
    ]
  },
  {
    id: "g9-3", title: "Ma’muriy-hududiy tuzilishi",
    sections: [
      { h: "Tuzilish", p: ["O‘zbekiston 12 ta viloyat, Qoraqalpog‘iston Respublikasi va Toshkent shahridan iborat.", "Har bir viloyat o‘z markazi va tumanlariga ega."] }
    ],
    quiz: [
      { q: "O‘zbekistonda nechta viloyat bor?", options: ["10", "12", "14", "16"], answer: 1, explain: "Mamlakatda 12 ta viloyat." },
      { q: "Qoraqalpog‘iston qanday birlik?", options: ["Respublika", "Viloyat", "Tuman", "Shahar"], answer: 0, explain: "Qoraqalpog‘iston Respublikasi." },
      { q: "Toshkent qanday birlik?", options: ["Shahar", "Tuman", "Respublika", "Mahalla"], answer: 0, explain: "Toshkent shahri." }
    ],
    homework: [
      { task: "O‘z viloyatingiz markazini va 3 ta tumanini sanab chiqing." },
      { task: "Xaritada viloyatlar chegaralarini belgilang." }
    ]
  },
  {
    id: "g9-4", title: "Ijtimoiy-iqtisodiy xaritasi",
    sections: [
      { h: "Xarita", p: ["Ijtimoiy-iqtisodiy xarita mamlakatdagi sanoat, qishloq xo‘jaligi va aholi joylashuvini ko‘rsatadi.", "Xaritadan shaharlar, konlar va yirik korxonalar o‘rnini aniqlash mumkin."] }
    ],
    quiz: [
      { q: "Ijtimoiy-iqtisodiy xarita nimani ko‘rsatadi?", options: ["Sanoat va aholi joylashuvini", "Faqat daryolarni", "Faqat tog‘larni", "Faqat o‘simliklarni"], answer: 0, explain: "Xarita iqtisodiy va ijtimoiy joylashuvni ko‘rsatadi." },
      { q: "Xaritada nimani aniqlash mumkin?", options: ["Konlar va korxonalar o‘rnini", "Ob-havo prognozini", "Sport natijalarini", "Tarjimalarni"], answer: 0, explain: "Konlar va korxonalar o‘rni xaritada ko‘rinadi." },
      { q: "Xarita nima uchun kerak?", options: ["Hududiy taqsimotni o‘rganish uchun", "Musiqa yozish uchun", "Kitob bosish uchun", "Ovqat pishirish uchun"], answer: 0, explain: "Xarita hududiy taqsimotni o‘rganadi." }
    ],
    homework: [
      { task: "Xaritadan 3 ta yirik sanoat markazini toping va ularni yozing." },
      { task: "Aholi zich joylashgan hududni xaritada belgilang." }
    ]
  }
  ] },
  { title: "2. O‘zbekistonning tabiiy boyliklari, aholisi, mehnat resurslari", topics: [
  {
    id: "g9-5", title: "Tabiiy sharoit va tabiiy boyliklar",
    sections: [
      { h: "Tabiiy sharoit", p: ["Tabiiy sharoit — relyef, iqlim, suv va tuproq kabi tabiiy omillar yig‘indisi.", "Tabiiy boyliklar — foydali qazilma, suv, o‘rmon va tuproq resurslari."] }
    ],
    quiz: [
      { q: "Tabiiy boyliklarga nimalar kiradi?", options: ["Foydali qazilma va suv", "Faqat shaharlar", "Faqat yo‘llar", "Faqat aholi"], answer: 0, explain: "Foydali qazilma, suv va tuproq tabiiy boyliklar." },
      { q: "Tabiiy sharoitga nimalar kiradi?", options: ["Relyef va iqlim", "Faqat sanoat", "Faqat transport", "Faqat ta’lim"], answer: 0, explain: "Relyef va iqlim tabiiy sharoitni tashkil etadi." },
      { q: "Qayta tiklanmaydigan boylik qaysi?", options: ["Tabiiy gaz", "Suv", "O‘rmon", "Quyosh energiyasi"], answer: 0, explain: "Tabiiy gaz tiklanmaydi." }
    ],
    homework: [
      { task: "Tabiiy boyliklarni qayta tiklanadigan va tiklanmaydiganlarga ajratib jadval tuzing." },
      { task: "Mahalliy hududingizdagi tabiiy boylikni tanlab, 4 gap yozing." }
    ]
  },
  {
    id: "g9-6", title: "Tabiiy sharoit va tabiiy boyliklarning milliy iqtisodiyotdagi ahamiyati",
    sections: [
      { h: "Ahamiyati", p: ["Tabiiy boyliklar sanoat va energetikaning asosini tashkil etadi.", "Qishloq xo‘jaligi suv va unumdor tuproqqa bog‘liq. Resurslar eksportning muhim qismi hisoblanadi."] }
    ],
    quiz: [
      { q: "Energetikaning asosi nima?", options: ["Tabiiy gaz", "Qum", "Tuz", "Oltin"], answer: 0, explain: "Tabiiy gaz energetika asosi." },
      { q: "Qishloq xo‘jaligi qaysi resursga bog‘liq?", options: ["Suv va tuproq", "Neft", "Oltin", "Ko‘mir"], answer: 0, explain: "Qishloq xo‘jaligi suv va tuproqqa bog‘liq." },
      { q: "Resurslardan haddan ortiq foydalanish qanday oqibatga olib keladi?", options: ["Tabiiy muvozanat buziladi", "Yer maydoni oshadi", "Iqlim sovuqlashadi", "Daryolar paydo bo‘ladi"], answer: 0, explain: "Haddan ortiq foydalanish muvozanatni buzadi." }
    ],
    homework: [
      { task: "Tabiiy resurslarning iqtisodiyotdagi ahamiyatini 5 gap bilan yozing." },
      { task: "Resurslarni tejash uchun 2 ta amaliy tavsiya yozing." }
    ]
  },
  {
    id: "g9-7", title: "O‘zbekiston aholisi",
    sections: [
      { h: "Aholi soni", p: ["O‘zbekiston aholisi 36 million kishidan oshadi va Markaziy Osiyoda eng ko‘p aholili davlat hisoblanadi.", "Aholining katta qismi yoshlardan iborat."] },
      { h: "Joylashuvi", p: ["Aholi notekis joylashgan: Farg‘ona vodiysi eng zich, cho‘l va tog‘li hududlarda aholi kam."] }
    ],
    quiz: [
      { q: "Aholi eng zich joylashgan hudud qaysi?", options: ["Farg‘ona vodiysi", "Qizilqum", "Ustyurt", "Nurota tog‘lari"], answer: 0, explain: "Farg‘ona vodiysida aholi zichligi eng yuqori." },
      { q: "O‘zbekiston aholisi taxminan qancha?", options: ["36 milliondan ortiq", "3 million", "360 ming", "360 million"], answer: 0, explain: "Aholi 36 milliondan ortiq." },
      { q: "Aholi qayerda kam joylashgan?", options: ["Cho‘l va tog‘li hududlar", "Farg‘ona vodiysi", "Toshkent", "Samarqand"], answer: 0, explain: "Cho‘l va tog‘li hududlarda aholi kam." }
    ],
    homework: [
      { task: "Xaritada aholi eng zich va eng kam joylashgan hududlarni belgilang." },
      { task: "Aholi soni ko‘p bo‘lishining iqtisodiy afzalligini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-8", title: "O‘zbekiston aholisining tarkibi",
    sections: [
      { h: "Tarkib", p: ["Aholi tarkibi yosh, jins va mehnat qilish imkoniyatiga ko‘ra tahlil qilinadi.", "Yoshlar ulushi yuqori bo‘lgani uchun mehnat resurslari ko‘p."] }
    ],
    quiz: [
      { q: "Aholi tarkibi qaysi belgilar bo‘yicha tahlil qilinadi?", options: ["Yosh va jins", "Faqat rang", "Faqat kasb", "Faqat ism"], answer: 0, explain: "Yosh va jins asosiy belgilar." },
      { q: "Aholi tarkibida yoshlar ulushi qanday?", options: ["Yuqori", "Juda past", "Nolga teng", "O‘zgarmas"], answer: 0, explain: "Yoshlar ulushi yuqori." },
      { q: "Yoshlar ko‘p bo‘lishi nimani anglatadi?", options: ["Mehnat resurslari ko‘p", "Aholi kamayadi", "Qarilar ko‘p", "Shahar yo‘q"], answer: 0, explain: "Yoshlar mehnat resursi." }
    ],
    homework: [
      { task: "Aholi yoshini guruhlarga bo‘lib jadval tuzing." },
      { task: "Mehnat resurslari nima ekanligini 3 gap bilan yozing." }
    ]
  },
  {
    id: "g9-9", title: "Aholi punktlari",
    sections: [
      { h: "Turlari", p: ["Aholi punktlari shahar va qishloqqa bo‘linadi. Shaharlar sanoat va xizmat markazi hisoblanadi.", "Qishloqlar qishloq xo‘jaligi bilan shug‘ullanadi."] }
    ],
    quiz: [
      { q: "Aholi punktlarining asosiy turlari qaysi?", options: ["Shahar va qishloq", "Dengiz va tog‘", "Cho‘l va o‘rmon", "Ko‘l va daryo"], answer: 0, explain: "Asosiy turlari shahar va qishloq." },
      { q: "Shaharlar asosan nima markazi?", options: ["Sanoat va xizmat", "Faqat qishloq xo‘jaligi", "Faqat chorvachilik", "Faqat baliqchilik"], answer: 0, explain: "Shaharlar sanoat va xizmat markazi." },
      { q: "Qishloqlar asosan nima bilan shug‘ullanadi?", options: ["Qishloq xo‘jaligi", "Kosmik sanoat", "Bank xizmati", "Muz qazish"], answer: 0, explain: "Qishloq xo‘jaligi qishloqning asosiy faoliyati." }
    ],
    homework: [
      { task: "Mahalliy hududingizdagi shahar va qishloqlarni solishtiring." },
      { task: "Toshkent, Samarqand va Namanganni aholi soni bo‘yicha taqqoslang." }
    ]
  }
  ] },
  { title: "3. Milliy iqtisodiyotning tarkibiy tuzilishi", topics: [
  {
    id: "g9-10", title: "O‘zbekiston milliy iqtisodiyotining tuzilishi",
    sections: [
      { h: "Tuzilish", p: ["Milliy iqtisodiyot sanoat, qishloq xo‘jaligi, transport, xizmat ko‘rsatish va boshqa tarmoqlardan iborat.", "Tarmoqlar o‘zaro bog‘liq holda rivojlanadi."] }
    ],
    quiz: [
      { q: "Milliy iqtisodiyotning asosiy tarmoqlari qaysi?", options: ["Sanoat, qishloq xo‘jaligi, transport", "Faqat sport", "Faqat ta’lim", "Faqat turizm"], answer: 0, explain: "Asosiy tarmoqlar shular." },
      { q: "Tarmoqlar qanday rivojlanadi?", options: ["O‘zaro bog‘liq holda", "Alohida", "Tasodifan", "Faqat bittasi"], answer: 0, explain: "Tarmoqlar o‘zaro bog‘liq." },
      { q: "Quyidagilardan qaysi biri xizmat ko‘rsatish tarmog‘i?", options: ["Bank", "Paxta yetishtirish", "Ko‘mir qazish", "Gaz quvuri qurish"], answer: 0, explain: "Bank xizmat ko‘rsatish tarmog‘i." }
    ],
    homework: [
      { task: "Milliy iqtisodiyot tarmoqlarini sxema ko‘rinishida chizing." },
      { task: "Tarmoqlarning o‘zaro bog‘liqligini bitta misolda yozing." }
    ]
  },
  {
    id: "g9-11", title: "Sanoat — milliy iqtisodiyotning tayanch tarmog‘i",
    sections: [
      { h: "Ahamiyati", p: ["Sanoat mamlakat iqtisodiyotining asosiy tayanchi hisoblanadi. U energiya, mahsulot va ish o‘rinlari bilan ta’minlaydi.", "Sanoat tarkibiga yoqilg‘i-energetika, kimyo, metallurgiya va mashinasozlik kiradi."] }
    ],
    quiz: [
      { q: "Sanoat qanday tarmoq?", options: ["Tayanch tarmoq", "Ikkinchi darajali", "Faqat xizmat", "Faqat turizm"], answer: 0, explain: "Sanoat tayanch tarmoq." },
      { q: "Sanoatga qaysi tarmoq kirmaydi?", options: ["Turizm", "Kimyo", "Metallurgiya", "Mashinasozlik"], answer: 0, explain: "Turizm xizmat ko‘rsatish tarmog‘i." },
      { q: "Sanoat nimani ta’minlaydi?", options: ["Energiya, mahsulot va ish o‘rinlari", "Faqat ob-havo", "Faqat aholi", "Faqat sport"], answer: 0, explain: "Sanoat energiya va ish o‘rinlari yaratadi." }
    ],
    homework: [
      { task: "Sanoatning 4 ta tarmog‘ini sanab, har birining mahsulotini yozing." },
      { task: "Sanoatning mahalliy hududingizdagi ahamiyatini 4 gap bilan tavsiflang." }
    ]
  },
  {
    id: "g9-12", title: "Yoqilg‘i-energetika majmuasi",
    sections: [
      { h: "Tarkibi", p: ["Yoqilg‘i-energetika majmuasi gaz, neft, ko‘mir va elektr energiyasi ishlab chiqarishni o‘z ichiga oladi.", "Angren, Navoiy va Toshkent issiqlik elektr stansiyalari muhim."] }
    ],
    quiz: [
      { q: "Yoqilg‘i-energetika majmuasiga nima kiradi?", options: ["Gaz, neft, ko‘mir va elektr", "Faqat paxta", "Faqat meva", "Faqat sport"], answer: 0, explain: "Gaz, neft, ko‘mir va elektr energiyasi." },
      { q: "Qaysi shahar ko‘mir bilan bog‘liq issiqlik stansiyasi bor?", options: ["Angren", "Nukus", "Termiz", "Guliston"], answer: 0, explain: "Angren ko‘mir bilan bog‘liq." },
      { q: "Energetikada asosiy yoqilg‘i qaysi?", options: ["Tabiiy gaz", "Qum", "Tuz", "Oltin"], answer: 0, explain: "Tabiiy gaz asosiy yoqilg‘i." }
    ],
    homework: [
      { task: "Angren, Navoiy va Toshkent energetika markazlarini xaritada belgilang." },
      { task: "Tabiiy gazning energetikadagi ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-13", title: "Kimyo sanoati",
    sections: [
      { h: "Tarmoqlar", p: ["Kimyo sanoati mineral o‘g‘itlar, kimyoviy mahsulotlar va neft-kimyo mahsulotlari ishlab chiqaradi.", "Navoiy va Farg‘ona kimyo korxonalari yirik hisoblanadi."] }
    ],
    quiz: [
      { q: "Kimyo sanoati nimalarni ishlab chiqaradi?", options: ["O‘g‘it va kimyoviy mahsulot", "Faqat non", "Faqat qog‘oz", "Faqat musiqa asbobi"], answer: 0, explain: "O‘g‘it va kimyoviy mahsulotlar." },
      { q: "Yirik kimyo korxonasi qaysi shaharda?", options: ["Navoiy", "Nukus", "Termiz", "Kattaqo‘rg‘on"], answer: 0, explain: "Navoiy yirik kimyo markazi." },
      { q: "Neft-kimyo sanoati nimaga asoslanadi?", options: ["Neft va gazga", "Paxtaga", "Mevaga", "Suvga"], answer: 0, explain: "Neft-kimyo neft va gazga asoslanadi." }
    ],
    homework: [
      { task: "Kimyo sanoati mahsulotlaridan 3 tasini yozing." },
      { task: "Kimyo sanoatining qishloq xo‘jaligiga ta’sirini 4 gap bilan tushuntiring." }
    ]
  },
  {
    id: "g9-14", title: "Metallurgiya sanoati",
    sections: [
      { h: "Tarmoqlar", p: ["Metallurgiya rudalardan metall olishni o‘z ichiga oladi. Olmaliq mis va qo‘rg‘oshin kombinati, Bekobod metallurgiya zavodi yirik korxonalar."] }
    ],
    quiz: [
      { q: "Mis va qo‘rg‘oshin ishlab chiqaradigan yirik kombinat?", options: ["Olmaliq", "Asaka", "Angren", "Xiva"], answer: 0, explain: "Olmaliq kombinati mis va qo‘rg‘oshin ishlab chiqaradi." },
      { q: "Metallurgiya nimani o‘z ichiga oladi?", options: ["Rudadan metall olishni", "Paxta yig‘ishni", "Meva terishni", "Non pishirishni"], answer: 0, explain: "Metallurgiya rudadan metall olishdir." },
      { q: "Bekobod qaysi sanoatning yirik markazi?", options: ["Metallurgiya", "Turizm", "Baliqchilik", "Choy"], answer: 0, explain: "Bekobod metallurgiya zavodi bilan mashhur." }
    ],
    homework: [
      { task: "Olmaliq va Bekobod korxonalarini xaritada toping." },
      { task: "Metallurgiyaning eksportdagi ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-15", title: "Mashinasozlik va uning tarmoqlari",
    sections: [
      { h: "Tarmoqlar", p: ["Mashinasozlik avtomobil, qishloq xo‘jaligi texnikasi va elektr uskunalar ishlab chiqarishni o‘z ichiga oladi.", "Asaka shahridagi avtomobil zavodi va Toshkent korxonalari muhim."] }
    ],
    quiz: [
      { q: "Yirik avtomobil zavodi qaysi shahar yaqinida?", options: ["Asaka", "Nukus", "Termiz", "Angren"], answer: 0, explain: "Asaka shahrida avtomobil zavodi bor." },
      { q: "Mashinasozlikka nima kiradi?", options: ["Avtomobil va qishloq texnikasi", "Faqat non", "Faqat paxta", "Faqat meva"], answer: 0, explain: "Avtomobil va texnika kiradi." },
      { q: "Mashinasozlik qaysi tarmoqqa kiradi?", options: ["Sanoat", "Qishloq xo‘jaligi", "Xizmat ko‘rsatish", "Sport"], answer: 0, explain: "Mashinasozlik sanoat tarmog‘i." }
    ],
    homework: [
      { task: "Mashinasozlikning 3 ta tarmog‘ini yozing va har birida bitta mahsulot ko‘rsating." },
      { task: "Mashinasozlikning iqtisodiy ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-16", title: "Yog‘ochni qayta ishlash va qurilish materiallari sanoati",
    sections: [
      { h: "Tarmoqlar", p: ["Yog‘ochni qayta ishlash mebel va qurilish uchun yog‘och mahsulotlar ishlab chiqaradi. Qurilish materiallari sanoati sement, g‘isht va shisha ishlab chiqaradi."] }
    ],
    quiz: [
      { q: "Qurilish materiallari sanoati nimalarni ishlab chiqaradi?", options: ["Sement va g‘isht", "Faqat non", "Faqat choy", "Faqat kitob"], answer: 0, explain: "Sement va g‘isht qurilish materiallari." },
      { q: "Yog‘ochni qayta ishlash nimani ishlab chiqaradi?", options: ["Mebel va yog‘och mahsulot", "Mashina", "Paxta tolasi", "Oltin"], answer: 0, explain: "Mebel va yog‘och mahsulot." },
      { q: "Bu tarmoq qaysi guruhga kiradi?", options: ["Sanoat", "Qishloq xo‘jaligi", "Transport", "Turizm"], answer: 0, explain: "Bu tarmoq sanoatga kiradi." }
    ],
    homework: [
      { task: "Mahalliy hududingizda qurilish materiallari ishlab chiqariladimi, aniqlang." },
      { task: "Qurilish sanoatining aholi uchun ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-17", title: "Sanoat va ekologik muammolar",
    sections: [
      { h: "Muammolar", p: ["Sanoat havo, suv va tuproqni ifloslantiradi. Ayniqsa kimyo va metallurgiya korxonalari ekologik xavf tug‘diradi.", "Filtr va tozalash inshootlari bu muammoni kamaytiradi."] }
    ],
    quiz: [
      { q: "Sanoat qaysi tabiiy elementlarni ifloslantiradi?", options: ["Havo, suv va tuproq", "Faqat quyosh", "Faqat oy", "Hech qaysi"], answer: 0, explain: "Havo, suv va tuproq ifloslanadi." },
      { q: "Ekologik muammoni kamaytiradigan vosita?", options: ["Filtr va tozalash inshootlari", "Ko‘proq zavod", "Ko‘proq chiqindi", "Sanoatni to‘xtatish"], answer: 0, explain: "Filtr va tozalash inshootlari." },
      { q: "Qaysi tarmoq ko‘proq ekologik xavf tug‘diradi?", options: ["Kimyo va metallurgiya", "Non pishirish", "Kitob chop etish", "Musiqa"], answer: 0, explain: "Kimyo va metallurgiya ekologik xavf tug‘diradi." }
    ],
    homework: [
      { task: "Sanoat ifloslanishini kamaytirish uchun 3 ta chora yozing." },
      { task: "Mahalliy hududingizdagi ekologik muammoni tavsiflang." }
    ]
  },
  {
    id: "g9-18", title: "Sanoatni hududiy tashkil etish va joylashtirish shakllari",
    sections: [
      { h: "Shakllar", p: ["Sanoat korxonalari xom ashyo, energiya va bozorga yaqin joylashtiriladi.", "Sanoat tugunlari va klasterlari hududiy tashkil etishning asosiy shakllari hisoblanadi."] }
    ],
    quiz: [
      { q: "Korxonalar qayerga yaqin joylashtiriladi?", options: ["Xom ashyo va energiyaga", "Faqat dengizga", "Faqat cho‘lga", "Faqat muzlikka"], answer: 0, explain: "Xom ashyo, energiya va bozor muhim." },
      { q: "Sanoat tugunlari nima?", options: ["Hududiy tashkil etish shakli", "Dengiz porti", "Yo‘l turi", "Sport maydoni"], answer: 0, explain: "Sanoat tugunlari hududiy shakl." },
      { q: "Joylashtirishda muhim omil qaysi?", options: ["Xom ashyo", "Ob-havo", "Sport", "Musiqa"], answer: 0, explain: "Xom ashyo muhim omil." }
    ],
    homework: [
      { task: "Korxona joylashtirishning 3 ta omilini yozing." },
      { task: "Sanoat tugunining afzalligini 4 gap bilan tushuntiring." }
    ]
  },
  {
    id: "g9-19", title: "Qishloq xo‘jaligi",
    sections: [
      { h: "Sug‘orma dehqonchilik", p: ["O‘zbekiston qishloq xo‘jaligi sug‘orishga tayanadi. Suv manbalari Amudaryo va Sirdaryo.", "Paxta asosiy texnik ekin, bug‘doy, sabzavot va meva ham keng ekiladi."] },
      { h: "Chorvachilik", p: ["Qoramol, qo‘y va qorakol zotli qo‘ylar boqiladi. Buxoro viloyatida qorakol mashhur."] }
    ],
    quiz: [
      { q: "Mamlakatning asosiy texnik ekini qaysi?", options: ["Paxta", "Choy", "Kakao", "Kofe"], answer: 0, explain: "Paxta asosiy texnik ekin." },
      { q: "Qishloq xo‘jaligi asosan qaysi usulga tayanadi?", options: ["Sug‘orish", "Yomg‘ir suvi", "Qor suvi", "Bug‘lash"], answer: 0, explain: "Sug‘orish asosiy usul." },
      { q: "Qorakol zoti qaysi viloyatda mashhur?", options: ["Buxoro", "Toshkent", "Andijon", "Surxondaryo"], answer: 0, explain: "Qorakol Buxoroda mashhur." }
    ],
    homework: [
      { task: "Paxta yetishtiriladigan 3 ta viloyatni xaritada belgilang." },
      { task: "Sug‘orish O‘zbekiston uchun nima uchun muhimligini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-20", title: "Yengil sanoat",
    sections: [
      { h: "Tarmoqlar", p: ["Yengil sanoat to‘qimachilik, tikuvchilik, paxta tozalash va ipak ishlab chiqarishni o‘z ichiga oladi.", "Bu tarmoq ko‘p ish o‘rinlari yaratadi va paxtani qayta ishlaydi."] }
    ],
    quiz: [
      { q: "Yengil sanoatga nima kiradi?", options: ["To‘qimachilik va tikuvchilik", "Neft qazish", "Ko‘mir qazish", "Gaz quvuri"], answer: 0, explain: "To‘qimachilik va tikuvchilik yengil sanoat." },
      { q: "Yengil sanoat asosan qaysi xom ashyoni qayta ishlaydi?", options: ["Paxta", "Oltin", "Mis", "Ohaktosh"], answer: 0, explain: "Paxta yengil sanoat xom ashyosi." },
      { q: "Yengil sanoatning muhim afzalligi nima?", options: ["Ko‘p ish o‘rinlari yaratadi", "Juda ko‘p ekologik xavf", "Hech qanday ish o‘rni yo‘q", "Faqat eksport"], answer: 0, explain: "Ko‘p ish o‘rinlari yaratadi." }
    ],
    homework: [
      { task: "Yengil sanoat mahsulotlaridan 3 tasini yozing." },
      { task: "Yengil sanoatning aholi bandligiga ta’sirini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-21", title: "Transport geografiyasi",
    sections: [
      { h: "Transport turlari", p: ["Avtomobil, temir yo‘l, havo va quvur transporti mavjud. Avtomobil transporti eng keng tarqalgan.", "Toshkent xalqaro aeroporti va Toshkent metropoliteni muhim."] }
    ],
    quiz: [
      { q: "Eng keng tarqalgan transport turi qaysi?", options: ["Avtomobil", "Kema", "Velosiped", "Paraşyut"], answer: 0, explain: "Avtomobil transporti keng tarqalgan." },
      { q: "Mamlakatning asosiy havo darvozasi?", options: ["Toshkent xalqaro aeroporti", "Nukus aeroporti", "Termiz aeroporti", "Andijon aeroporti"], answer: 0, explain: "Toshkent xalqaro aeroporti asosiy havo darvozasi." },
      { q: "Gaz va neft qaysi transport turi bilan tashiladi?", options: ["Quvur", "Kema", "Velosiped", "Samolyot"], answer: 0, explain: "Quvur transporti gaz va neftni tashiydi." }
    ],
    homework: [
      { task: "Toshkentdan Samarqandga 2 ta transport turini solishtiring." },
      { task: "Transportning iqtisodiyotdagi ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-22", title: "Aholiga xizmat ko‘rsatish sohalari",
    sections: [
      { h: "Sohalar", p: ["Aholiga xizmat ko‘rsatish sohalari ta’lim, sog‘liqni saqlash, savdo, maishiy xizmat va bank xizmatlarini o‘z ichiga oladi.", "Shaharlarda xizmat sohasi ancha rivojlangan."] }
    ],
    quiz: [
      { q: "Quyidagilardan qaysi biri xizmat ko‘rsatish sohasi?", options: ["Ta’lim", "Neft qazish", "Paxta yig‘ish", "Ko‘mir qazish"], answer: 0, explain: "Ta’lim xizmat sohasi." },
      { q: "Xizmat sohasi asosan qayerda rivojlangan?", options: ["Shaharlarda", "Cho‘llarda", "Tog‘ cho‘qqilarida", "Muzliklarda"], answer: 0, explain: "Xizmat sohasi shaharlarda rivojlangan." },
      { q: "Sog‘liqni saqlash qaysi sohaga kiradi?", options: ["Ijtimoiy xizmatlar", "Yoqilg‘i sanoati", "Transport", "Qishloq xo‘jaligi"], answer: 0, explain: "Sog‘liqni saqlash ijtimoiy xizmat." }
    ],
    homework: [
      { task: "Mahalliy hududingizdagi 5 ta xizmat ko‘rsatish obyektini sanang." },
      { task: "Ta’lim xizmatining jamiyatdagi rolini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-23", title: "O‘zbekistonda rekreatsiya va turizm",
    sections: [
      { h: "Turizm", p: ["Samarqand, Buxoro, Xiva va Shahrisabz tarixiy yodgorliklari bilan mashhur. Chimyon, Chorvoq va Chotqol tog‘lari dam olish uchun qulay.", "Turizm ish o‘rinlari yaratadi va mahalliy daromadni oshiradi."] }
    ],
    quiz: [
      { q: "Registon maydoni qaysi shaharda?", options: ["Samarqand", "Toshkent", "Xiva", "Termiz"], answer: 0, explain: "Registon Samarqandda." },
      { q: "Chimyon nima?", options: ["Tog‘ dam olish maskani", "Dengiz porti", "Qumli cho‘l", "Neft koni"], answer: 0, explain: "Chimyon tog‘ kurorti." },
      { q: "Turizm qaysi tarmoqqa kiradi?", options: ["Xizmat ko‘rsatish", "Qazib olish", "Qishloq xo‘jaligi", "Energetika"], answer: 0, explain: "Turizm xizmat ko‘rsatish sohasi." }
    ],
    homework: [
      { task: "3 ta shahar yoki maskandan iborat turistik marshrut tuzing." },
      { task: "Mahalliy turistik joyni tavsiflab, 5 gaplik reklama matni yozing." }
    ]
  },
  {
    id: "g9-24", title: "Tashqi iqtisodiy aloqalar",
    sections: [
      { h: "Aloqalar", p: ["Tashqi iqtisodiy aloqalar mamlakatning boshqa davlatlar bilan savdo, investitsiya va xizmat almashinuvidir.", "Asosiy eksport mahsulotlari orasida paxta, gaz, oltin va mashina ko‘p."] }
    ],
    quiz: [
      { q: "Tashqi iqtisodiy aloqalar nima?", options: ["Boshqa davlatlar bilan savdo va investitsiya", "Ichki bozor", "Faqat turizm", "Faqat sport"], answer: 0, explain: "Tashqi aloqalar savdo va investitsiya." },
      { q: "Quyidagilardan qaysi biri eksport mahsuloti?", options: ["Paxta", "Qor", "Qum", "Muz"], answer: 0, explain: "Paxta muhim eksport mahsuloti." },
      { q: "Eksport qanday aloqa turi?", options: ["Mahsulot sotish", "Mahsulot sotib olish", "Ichki tashish", "Hech qanday"], answer: 0, explain: "Eksport — mahsulotni sotish." }
    ],
    homework: [
      { task: "Mamlakat eksport mahsulotlaridan 3 tasini yozing." },
      { task: "Tashqi aloqalar iqtisodiyotga qanday foyda berishini 4 gap bilan yozing." }
    ]
  }
  ] },
  { title: "4. O‘zbekistonning regional tavsifi", topics: [
  {
    id: "g9-25", title: "O‘zbekiston iqtisodiyotini hududiy tashkil etish",
    sections: [
      { h: "Hududiy tashkil", p: ["Iqtisodiyotni hududiy tashkil etish — tabiiy sharoit, resurs va aholi asosida tarmoqlarni joylashtirishdir.", "Natijada iqtisodiy rayonlar shakllanadi."] }
    ],
    quiz: [
      { q: "Hududiy tashkil etish nimani anglatadi?", options: ["Tarmoqlarni resurs asosida joylashtirish", "Faqat shaharlar qurish", "Faqat tog‘ qurish", "Faqat sport"], answer: 0, explain: "Tarmoqlarni resurs asosida joylashtirish." },
      { q: "Natijada nima shakllanadi?", options: ["Iqtisodiy rayonlar", "Dengiz", "Muzlik", "Cho‘l"], answer: 0, explain: "Iqtisodiy rayonlar shakllanadi." },
      { q: "Hududiy tashkilotga nima asos bo‘ladi?", options: ["Tabiiy sharoit va resurs", "Faqat ob-havo", "Faqat moda", "Faqat sport"], answer: 0, explain: "Tabiiy sharoit va resurs asos." }
    ],
    homework: [
      { task: "Hududiy tashkil etishning 3 ta omilini yozing." },
      { task: "Mahalliy hududingiz iqtisodiy rayonga qanday kirishini izohlang." }
    ]
  },
  {
    id: "g9-26", title: "Toshkent iqtisodiy rayoni",
    sections: [
      { h: "Tavsif", p: ["Toshkent iqtisodiy rayoni mamlakatning siyosiy va iqtisodiy markazi. Sanoat, xizmat ko‘rsatish va ta’lim bu yerda rivojlangan.", "Toshkent shahri rayonning yetakchi shahridir."] }
    ],
    quiz: [
      { q: "Toshkent rayoni asosan nimasi bilan ajralib turadi?", options: ["Sanoat va xizmat", "Cho‘l chorvachiligi", "Muzliklar", "Dengiz portlari"], answer: 0, explain: "Sanoat va xizmat markazi." },
      { q: "Rayonning yetakchi shahri qaysi?", options: ["Toshkent", "Nukus", "Termiz", "Xiva"], answer: 0, explain: "Toshkent yetakchi shahar." },
      { q: "Rayon nima markazi?", options: ["Siyosiy va iqtisodiy", "Faqat sport", "Faqat tog‘", "Faqat cho‘l"], answer: 0, explain: "Siyosiy va iqtisodiy markaz." }
    ],
    homework: [
      { task: "Toshkent rayoni chegaralarini xaritada belgilang." },
      { task: "Rayon sanoatining 3 ta tarmog‘ini yozing." }
    ]
  },
  {
    id: "g9-27", title: "Mirzacho‘l iqtisodiy rayoni",
    sections: [
      { h: "Tavsif", p: ["Mirzacho‘l iqtisodiy rayoni sug‘oriladigan dehqonchilik va paxtachilik bilan ajralib turadi.", "Rayon Jizzax viloyatini o‘z ichiga oladi va kanallar orqali suv bilan ta’minlanadi."] }
    ],
    quiz: [
      { q: "Mirzacho‘l rayoni nima bilan ajralib turadi?", options: ["Sug‘orma dehqonchilik", "Dengiz baliqchiligi", "Muzlik turizmi", "Neft"], answer: 0, explain: "Sug‘orma dehqonchilik." },
      { q: "Rayonga qaysi viloyat kiradi?", options: ["Jizzax", "Nukus", "Surxondaryo", "Xorazm"], answer: 0, explain: "Jizzax viloyati." },
      { q: "Rayon suv bilan qanday ta’minlanadi?", options: ["Kanallar orqali", "Quvur orqali yomg‘ir", "Muzlik orqali", "Dengiz orqali"], answer: 0, explain: "Kanallar orqali." }
    ],
    homework: [
      { task: "Mirzacho‘l rayonini xaritada belgilang." },
      { task: "Rayon xo‘jaligining afzalliklarini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-28", title: "Zarafshon iqtisodiy rayoni",
    sections: [
      { h: "Tavsif", p: ["Zarafshon iqtisodiy rayoni Samarqand, Buxoro va Navoiy hududlarini o‘z ichiga oladi.", "Rayonda qishloq xo‘jaligi, kon-metallurgiya va turizm rivojlangan."] }
    ],
    quiz: [
      { q: "Zarafshon rayoniga qaysi shaharlar kiradi?", options: ["Samarqand, Buxoro, Navoiy", "Toshkent, Nukus", "Termiz, Xiva", "Andijon, Namangan"], answer: 0, explain: "Samarqand, Buxoro va Navoiy." },
      { q: "Rayonda qaysi sanoat rivojlangan?", options: ["Kon-metallurgiya", "Baliqchilik", "Choy", "Dengiz kemasozligi"], answer: 0, explain: "Kon-metallurgiya rivojlangan." },
      { q: "Rayonda qaysi soha ham rivojlangan?", options: ["Turizm", "Muzlik", "Qo‘riqlanmagan o‘rmon", "Neft kemasozligi"], answer: 0, explain: "Turizm rivojlangan." }
    ],
    homework: [
      { task: "Zarafshon rayonining 3 ta yirik shahri va ularning ixtisosligini yozing." },
      { task: "Rayon xo‘jaligi va turizmi o‘rtasidagi bog‘liqlikni 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-29", title: "Farg‘ona iqtisodiy rayoni",
    sections: [
      { h: "Tavsif", p: ["Farg‘ona iqtisodiy rayoni zich aholi, paxtachilik, ipakchilik va sanoat bilan ajralib turadi.", "Rayon Andijon, Farg‘ona va Namangan viloyatlarini o‘z ichiga oladi."] }
    ],
    quiz: [
      { q: "Farg‘ona rayoni nima bilan ajralib turadi?", options: ["Zich aholi va paxtachilik", "Muzliklar", "Cho‘l turizmi", "Dengiz porti"], answer: 0, explain: "Zich aholi va paxtachilik." },
      { q: "Rayonga qaysi viloyatlar kiradi?", options: ["Andijon, Farg‘ona, Namangan", "Xorazm, Nukus", "Samarqand, Buxoro", "Toshkent, Sirdaryo"], answer: 0, explain: "Andijon, Farg‘ona va Namangan." },
      { q: "Rayonda qaysi ekin muhim?", options: ["Paxta", "Kakao", "Choy", "Kofe"], answer: 0, explain: "Paxta muhim ekin." }
    ],
    homework: [
      { task: "Farg‘ona rayoni viloyatlarini xaritada belgilang." },
      { task: "Rayon zich aholisining iqtisodiyotga ta’sirini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-30", title: "Janubiy iqtisodiy rayon",
    sections: [
      { h: "Tavsif", p: ["Janubiy iqtisodiy rayon Surxondaryo va Qashqadaryo viloyatlarini o‘z ichiga oladi.", "Rayonda paxtachilik, chorvachilik, gaz va neft sanoati rivojlangan."] }
    ],
    quiz: [
      { q: "Janubiy rayonga qaysi viloyatlar kiradi?", options: ["Surxondaryo, Qashqadaryo", "Xorazm, Qoraqalpog‘iston", "Toshkent, Sirdaryo", "Navoiy, Buxoro"], answer: 0, explain: "Surxondaryo va Qashqadaryo." },
      { q: "Rayonda qaysi sanoat rivojlangan?", options: ["Gaz va neft", "Baliqchilik", "Choy", "Kemasozlik"], answer: 0, explain: "Gaz va neft sanoati." },
      { q: "Rayonda qaysi chorvachilik rivojlangan?", options: ["Qo‘ychilik", "Baliqchilik", "Arichilik", "Tuyachilik"], answer: 0, explain: "Qo‘ychilik rivojlangan." }
    ],
    homework: [
      { task: "Janubiy rayonni xaritada belgilang." },
      { task: "Rayon paxtachiligining iqtisodiy ahamiyatini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-31", title: "Quyi Amudaryo iqtisodiy rayoni",
    sections: [
      { h: "Tavsif", p: ["Quyi Amudaryo iqtisodiy rayoni Xorazm viloyatini o‘z ichiga oladi. Amudaryo deltasi va sug‘orma dehqonchilik bu yerda muhim.", "Rayonda Xiva tarixiy shahri joylashgan."] }
    ],
    quiz: [
      { q: "Quyi Amudaryo rayoniga qaysi viloyat kiradi?", options: ["Xorazm", "Samarqand", "Toshkent", "Andijon"], answer: 0, explain: "Xorazm viloyati." },
      { q: "Rayonda qaysi hudud muhim?", options: ["Amudaryo deltasi", "Mirzacho‘l", "Qizilqum", "Ustyurt"], answer: 0, explain: "Amudaryo deltasi." },
      { q: "Rayonda qaysi tarixiy shahar bor?", options: ["Xiva", "Nukus", "Termiz", "Olmaliq"], answer: 0, explain: "Xiva tarixiy shahar." }
    ],
    homework: [
      { task: "Quyi Amudaryo rayonini xaritada belgilang." },
      { task: "Delta hududida dehqonchilikning qiyinchiligini 4 gap bilan yozing." }
    ]
  },
  {
    id: "g9-32", title: "Qoraqalpog‘iston Respublikasi",
    sections: [
      { h: "Tavsif", p: ["Qoraqalpog‘iston Respublikasi mamlakatning shimoli-g‘arbida joylashgan. Hududda Ustyurt platosi va Orol dengizi muammolari bor.", "Nukus respublikaning poytaxti hisoblanadi."] }
    ],
    quiz: [
      { q: "Qoraqalpog‘iston qaerda joylashgan?", options: ["Shimoli-g‘arbda", "Janubi-sharqda", "Markazda", "Sharqda"], answer: 0, explain: "Shimoli-g‘arbda joylashgan." },
      { q: "Respublika poytaxti qaysi?", options: ["Nukus", "Toshkent", "Xiva", "Termiz"], answer: 0, explain: "Nukus poytaxt." },
      { q: "Respublikadagi yirik muammo qaysi?", options: ["Orol dengizi qurishi", "Muzliklar erishi", "Vulqon otilishi", "Dengiz toshqini"], answer: 0, explain: "Orol dengizi muammosi." }
    ],
    homework: [
      { task: "Qoraqalpog‘istonning xaritadagi o‘rnini toping." },
      { task: "Orol muammosining Qoraqalpog‘istonga ta’sirini 4 gap bilan yozing." }
    ]
  }
  ] }
  ]
}
];
