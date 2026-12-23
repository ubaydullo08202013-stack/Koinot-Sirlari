export const COSMOS_IMAGES = {
  earthHorizon: '/src/assets/images/earth_orbital_horizon_1798011287367.jpg',
  milkyWay: '/src/assets/images/milky_way_galaxy_1798011288193.jpg',
  blackHole: '/src/assets/images/black_hole_accretion_1798011288248.jpg',
  eagleNebula: '/src/assets/images/eagle_nebula_pillars_1798011289086.jpg',
  webbTelescope: '/src/assets/images/webb_telescope_orbit_1798011288473.jpg',
} as const;

export type BodyCategory = 'star' | 'terrestrial' | 'gas' | 'ice' | 'dwarf' | 'moon';

export interface CelestialBody {
  id: string;
  name: string;
  englishName: string;
  category: BodyCategory;
  categoryLabel: string;
  summary: string;
  description: string;
  color: string;
  accentColor: string;
  diameterKm: number;
  distanceLabel: string;
  distanceAu: number;
  orbitalPeriodDays: number;
  orbitalPeriodLabel: string;
  rotationPeriodLabel: string;
  gravityMs2: number;
  gravityRatio: number; // relative to Earth
  avgTempC: string;
  moonsCount: string;
  massLabel: string;
  atmosphere: string;
  discoveryNote: string;
  facts: string[];
  // 3D scene properties
  in3D?: boolean;
  orbitRadius3D?: number;
  radius3D?: number;
  orbitSpeed3D?: number;
  axialTiltDeg?: number;
  hasRings?: boolean;
}

export const CELESTIAL_BODIES: CelestialBody[] = [
  {
    id: 'sun',
    name: 'Quyosh',
    englishName: 'Sun',
    category: 'star',
    categoryLabel: 'Yulduz (G2V)',
    summary: 'Quyosh tizimining markazi va butun hayotning asosiy energiya manbai.',
    description:
      'Quyosh — bu Somon Yo‘li galaktikasining Orion qo‘lida joylashgan o‘rtacha kattalikdagi sariq mitti yulduz. Uning massasi butun Quyosh tizimi massasining 99,86 foizini tashkil qiladi. Yadrosida har soniyada 600 million tonnadan ortiq vodorod geliyga aylanib, ulkan yorug‘lik va issiqlik energiyasi ajralib chiqadi.',
    color: '#F59E0B',
    accentColor: '#FDE68A',
    diameterKm: 1392700,
    distanceLabel: '0 km (Markaz)',
    distanceAu: 0,
    orbitalPeriodDays: 0,
    orbitalPeriodLabel: '230 mln yil (Galaktika atrofida)',
    rotationPeriodLabel: '25 kun (ekvatorda)',
    gravityMs2: 274,
    gravityRatio: 27.9,
    avgTempC: '5 500 °C (sirti), 15 mln °C (yadrosi)',
    moonsCount: '8 sayyora',
    massLabel: '1,989 × 10³⁰ kg',
    atmosphere: '73% vodorod, 25% geliy, 2% og‘ir elementlar',
    discoveryNote: 'Qadim zamonlardan beri ma’lum. 16-asrda Nikolay Kopernik tizim markazi ekanini isbotlagan.',
    facts: [
      'Quyosh ichiga taxminan 1,3 millionta Yer sayyorasi sig‘adi.',
      'Quyosh nuri Yerga 8 daqiqa 20 soniyada yetib keladi.',
      'Yoshi taxminan 4,6 milliard yil va yana 5 milliard yil porlab turadi.',
      'Quyosh sirtidagi dog‘lar magnit maydonlarining kuchli to‘plami bo‘lib, atrofdagi joylardan sovuqroqdir.',
    ],
    in3D: true,
    orbitRadius3D: 0,
    radius3D: 3.6,
    orbitSpeed3D: 0,
    axialTiltDeg: 7.25,
  },
  {
    id: 'mercury',
    name: 'Merkuriy',
    englishName: 'Mercury',
    category: 'terrestrial',
    categoryLabel: 'Toshli sayyora',
    summary: 'Quyoshga eng yaqin, eng kichik va eng tez harakatlanadigan sayyora.',
    description:
      'Merkuriy qalin atmosferaga ega bo‘lmagani sababli uning yuzasi meteorit kraterlari bilan qoplangan va Oyga juda o‘xshaydi. Kunduzi sirti qo‘rg‘oshinni eritadigan darajada qizisa, kechasi qattiq sovuqqa tushib ketadi.',
    color: '#94A3B8',
    accentColor: '#CBD5E1',
    diameterKm: 4879,
    distanceLabel: '57,9 mln km',
    distanceAu: 0.39,
    orbitalPeriodDays: 88,
    orbitalPeriodLabel: '88 Yer kuni',
    rotationPeriodLabel: '58,6 Yer kuni',
    gravityMs2: 3.7,
    gravityRatio: 0.38,
    avgTempC: '-180 °C dan +430 °C gacha',
    moonsCount: '0 ta',
    massLabel: '3,30 × 10²³ kg',
    atmosphere: 'Juda yupqa (kislorod, natriy, vodorod izlari)',
    discoveryNote: 'Oddiy ko‘z bilan ko‘rinadigan 5 sayyoradan biri. Mariner-10 va MESSENGER tomonidan o‘rganilgan.',
    facts: [
      'Quyosh atrofida soniyasiga 47,4 km tezlikda aylanadi.',
      'Temir yadrosi sayyora radiusining qariyb 85 foizini tashkil qiladi.',
      'Qutblaridagi chuqur kraterlarda Quyosh nuri tushmaydigan muz qoldiqlari topilgan.',
    ],
    in3D: true,
    orbitRadius3D: 6.8,
    radius3D: 0.45,
    orbitSpeed3D: 1.65,
    axialTiltDeg: 0.03,
  },
  {
    id: 'venus',
    name: 'Venera',
    englishName: 'Venus',
    category: 'terrestrial',
    categoryLabel: 'Toshli sayyora',
    summary: 'Quyosh tizimidagi eng issiq va o‘lchami bo‘yicha Yerga eng o‘xshash sayyora.',
    description:
      'Venera qalin karbonat angidrid atmosferasi va sulfat kislota bulutlari bilan o‘ralgan. Kuchli issiqxona effekti tufayli u Merkuriydan uzoqroq bo‘lsa ham, undan ancha issiqroq. Shuningdek, Venera ko‘pchilik sayyoralarga teskari tomonga aylanadi.',
    color: '#D9B27C',
    accentColor: '#F3D9B1',
    diameterKm: 12104,
    distanceLabel: '108,2 mln km',
    distanceAu: 0.72,
    orbitalPeriodDays: 225,
    orbitalPeriodLabel: '225 Yer kuni',
    rotationPeriodLabel: '243 Yer kuni (teskari)',
    gravityMs2: 8.87,
    gravityRatio: 0.9,
    avgTempC: '+465 °C',
    moonsCount: '0 ta',
    massLabel: '4,87 × 10²⁴ kg',
    atmosphere: '96,5% CO₂, 3,5% azot',
    discoveryNote: 'Osmondagi Oydan keyingi eng yorqin tabiiy jism (“Tong yulduzi”).',
    facts: [
      'Venerada bir kun (o‘z o‘qi atrofida aylanishi) bir yildan uzunroq davom etadi.',
      'Yuzasidagi atmosfera bosimi Yernikidan 92 marta yuqori (okeanning 900 metr tubidagidek).',
      'Quyosh u yerda g‘arbdan chiqib, sharqqa botadi.',
    ],
    in3D: true,
    orbitRadius3D: 9.4,
    radius3D: 0.85,
    orbitSpeed3D: 1.18,
    axialTiltDeg: 177.4,
  },
  {
    id: 'earth',
    name: 'Yer',
    englishName: 'Earth',
    category: 'terrestrial',
    categoryLabel: 'Toshli sayyora',
    summary: 'Bizning uyimiz — koinotda hayot borligi aniq ma’lum bo‘lgan yagona sayyora.',
    description:
      'Yer Quyoshdan “yashash zonasi” deb ataladigan ideal masofada joylashgan. Sirtining 71 foizi suyuq suv bilan qoplangan, kuchli magnit maydoni va kislorodga boy atmosferasi uni zararli kosmik nurlanishlardan himoya qiladi.',
    color: '#2563EB',
    accentColor: '#38BDF8',
    diameterKm: 12742,
    distanceLabel: '149,6 mln km (1 AB)',
    distanceAu: 1,
    orbitalPeriodDays: 365.25,
    orbitalPeriodLabel: '365,25 kun',
    rotationPeriodLabel: '23 soat 56 daqiqa',
    gravityMs2: 9.81,
    gravityRatio: 1,
    avgTempC: '+15 °C',
    moonsCount: '1 ta (Oy)',
    massLabel: '5,97 × 10²⁴ kg',
    atmosphere: '78% azot, 21% kislorod, 1% argon va boshqa gazlar',
    discoveryNote: 'Yoshi 4,54 milliard yil. Ilk bir hujayrali hayot 3,8 milliard yil oldin paydo bo‘lgan.',
    facts: [
      'Yer o‘z o‘qiga nisbatan 23,44° og‘gani sababli fasllar almashadi.',
      'Quyosh atrofida soatiga 107 000 km tezlikda harakatlanadi.',
      'Suyuq tashqi temir yadrosi tufayli kuchli magnit qalqoniga ega.',
      'Atmosfera qalinligi tufayli osmon ko‘k rangda ko‘rinadi (Reyli sochilishi).',
    ],
    in3D: true,
    orbitRadius3D: 12.6,
    radius3D: 0.92,
    orbitSpeed3D: 0.92,
    axialTiltDeg: 23.44,
  },
  {
    id: 'mars',
    name: 'Mars',
    englishName: 'Mars',
    category: 'terrestrial',
    categoryLabel: 'Toshli sayyora',
    summary: 'Qizil sayyora — Quyosh tizimidagi eng baland vulqon va ulkan kanyonlar vatani.',
    description:
      'Mars tuprog‘idagi temir oksidi (zang) unga o‘ziga xos qizg‘ish tus beradi. Olimlar milliardlab yillar avval Mars yuzasida daryolar, ko‘llar va hatto okeanlar bo‘lganini aniqlashgan. Bugungi kunda insoniyatning eng asosiy tadqiqot manzili.',
    color: '#C2613A',
    accentColor: '#F59E0B',
    diameterKm: 6779,
    distanceLabel: '227,9 mln km',
    distanceAu: 1.52,
    orbitalPeriodDays: 687,
    orbitalPeriodLabel: '687 Yer kuni',
    rotationPeriodLabel: '24 soat 37 daqiqa',
    gravityMs2: 3.72,
    gravityRatio: 0.38,
    avgTempC: '-63 °C',
    moonsCount: '2 ta (Fobos, Deymos)',
    massLabel: '6,42 × 10²³ kg',
    atmosphere: '95% CO₂, 2,6% azot, 1,9% argon',
    discoveryNote: 'Hozirda Curiosity va Perseverance roverlari uning sirtida faol ishlamoqda.',
    facts: [
      'Olimp tog‘i — balandligi 21,9 km bo‘lgan Quyosh tizimidagi eng baland vulqon.',
      'Mariner vodiysi uzunligi 4 000 km dan oshadi.',
      'Marsda quyosh botishi ko‘k rangda ko‘rinadi.',
    ],
    in3D: true,
    orbitRadius3D: 15.8,
    radius3D: 0.62,
    orbitSpeed3D: 0.72,
    axialTiltDeg: 25.19,
  },
  {
    id: 'jupiter',
    name: 'Yupiter',
    englishName: 'Jupiter',
    category: 'gas',
    categoryLabel: 'Gaz giganti',
    summary: 'Quyosh tizimidagi eng ulkan sayyora va kuchli bo‘ronlar olami.',
    description:
      'Yupiterning massasi qolgan barcha sayyoralarning umumiy massasidan 2,5 barobar katta. U asosan vodorod va geliydan tashkil topgan bo‘lib, qattiq yuzaga ega emas. Buyuk Qizil Dog‘ — bu asrlardan beri to‘xtamayotgan ulkan bo‘rondir.',
    color: '#C99B6D',
    accentColor: '#E6C39E',
    diameterKm: 139820,
    distanceLabel: '778,5 mln km',
    distanceAu: 5.2,
    orbitalPeriodDays: 4333,
    orbitalPeriodLabel: '11,86 Yer yili',
    rotationPeriodLabel: '9 soat 55 daqiqa',
    gravityMs2: 24.79,
    gravityRatio: 2.53,
    avgTempC: '-110 °C',
    moonsCount: '95 ta tasdiqlangan',
    massLabel: '1,90 × 10²⁷ kg',
    atmosphere: '90% vodorod, 10% geliy',
    discoveryNote: '1610-yilda Galiley uning 4 ta eng yirik yo‘ldoshini (Io, Yevropa, Ganimed, Kallisto) kashf etdi.',
    facts: [
      'Quyosh tizimidagi eng tez aylanadigan sayyora — bir kuni 10 soatdan kam.',
      'Buyuk Qizil Dog‘ ichiga Yerdan kattaroq sayyora bemalol sig‘adi.',
      'Kuchli tortishishi bilan ko‘plab kometalarni o‘ziga tortib, Yerni himoya qiladi.',
    ],
    in3D: true,
    orbitRadius3D: 21.8,
    radius3D: 2.15,
    orbitSpeed3D: 0.42,
    axialTiltDeg: 3.13,
  },
  {
    id: 'saturn',
    name: 'Saturn',
    englishName: 'Saturn',
    category: 'gas',
    categoryLabel: 'Gaz giganti',
    summary: 'Muz va toshlardan iborat muhtasham halqalari bilan mashhur gigant.',
    description:
      'Saturnning halqalari yuz minglab kilometrga cho‘zilgan bo‘lsa-da, qalinligi o‘rtacha atigi 10–100 metrni tashkil qiladi. Saturn — Quyosh tizimidagi zichligi suvnikidan ham past bo‘lgan yagona sayyora.',
    color: '#D8C089',
    accentColor: '#EFE1BE',
    diameterKm: 116460,
    distanceLabel: '1,43 mlrd km',
    distanceAu: 9.58,
    orbitalPeriodDays: 10759,
    orbitalPeriodLabel: '29,45 Yer yili',
    rotationPeriodLabel: '10 soat 33 daqiqa',
    gravityMs2: 10.44,
    gravityRatio: 1.07,
    avgTempC: '-140 °C',
    moonsCount: '146 ta tasdiqlangan',
    massLabel: '5,68 × 10²⁶ kg',
    atmosphere: '96% vodorod, 3,2% geliy',
    discoveryNote: 'Halqalarini ilk bor 1610-yilda Galiley ko‘rgan, 1655-yilda Gyuygens aniqlashtirgan.',
    facts: [
      'Shimoliy qutbida olti burchakli ulkan atmosfera bo‘roni (geksagon) mavjud.',
      'Eng katta yo‘ldoshi Titan — qalin atmosferaga va metan ko‘llariga ega.',
      'O‘rtacha zichligi 0,687 g/sm³ — agar yetarlicha katta okean bo‘lsa, suvda suzardi.',
    ],
    in3D: true,
    orbitRadius3D: 28.4,
    radius3D: 1.78,
    orbitSpeed3D: 0.31,
    axialTiltDeg: 26.73,
    hasRings: true,
  },
  {
    id: 'uranus',
    name: 'Uran',
    englishName: 'Uranus',
    category: 'ice',
    categoryLabel: 'Muz giganti',
    summary: 'Orbita tekisligida yonboshlab aylanadigan zangori muz giganti.',
    description:
      'Uranning atmosferasidagi metan gazi qizil nurni yutib, ko‘k-yashil nurni qaytaradi. Boshqa sayyoralardan farqli o‘laroq, uning aylanish o‘qi 97,8° ga og‘gan — go‘yo Quyosh atrofida yumalab ketayotgandek.',
    color: '#6BB6C8',
    accentColor: '#A5E3F0',
    diameterKm: 50724,
    distanceLabel: '2,87 mlrd km',
    distanceAu: 19.2,
    orbitalPeriodDays: 30687,
    orbitalPeriodLabel: '84 Yer yili',
    rotationPeriodLabel: '17 soat 14 daqiqa (teskari)',
    gravityMs2: 8.87,
    gravityRatio: 0.9,
    avgTempC: '-195 °C',
    moonsCount: '28 ta',
    massLabel: '8,68 × 10²⁵ kg',
    atmosphere: '83% vodorod, 15% geliy, 2,3% metan',
    discoveryNote: '1781-yilda Uilyam Gershel tomonidan teleskop yordamida kashf etilgan birinchi sayyora.',
    facts: [
      'Quyosh tizimida qayd etilgan eng sovuq atmosfera harorati (-224 °C) Uranga tegishli.',
      'Uning 13 ta xira va tor halqalari mavjud.',
      'Qutblarida qariyb 42 yil uzluksiz kunduz va 42 yil uzluksiz tun bo‘ladi.',
    ],
    in3D: true,
    orbitRadius3D: 34.4,
    radius3D: 1.25,
    orbitSpeed3D: 0.22,
    axialTiltDeg: 97.77,
  },
  {
    id: 'neptune',
    name: 'Neptun',
    englishName: 'Neptune',
    category: 'ice',
    categoryLabel: 'Muz giganti',
    summary: 'Quyoshdan eng uzoq sayyora — soatiga 2 100 km shamollar olami.',
    description:
      'Neptun ko‘z bilan ko‘rishdan oldin matematik hisob-kitoblar orqali bashorat qilingan ilk sayyoradir. Quyoshdan juda uzoqda bo‘lsa-da, ichki issiqlik manbai tufayli uning atmosferasida Quyosh tizimidagi eng tez shamollar esadi.',
    color: '#3B66D1',
    accentColor: '#7EA6FF',
    diameterKm: 49244,
    distanceLabel: '4,5 mlrd km',
    distanceAu: 30.05,
    orbitalPeriodDays: 60190,
    orbitalPeriodLabel: '164,8 Yer yili',
    rotationPeriodLabel: '16 soat 6 daqiqa',
    gravityMs2: 11.15,
    gravityRatio: 1.14,
    avgTempC: '-200 °C',
    moonsCount: '16 ta',
    massLabel: '1,02 × 10²⁶ kg',
    atmosphere: '80% vodorod, 19% geliy, 1,5% metan',
    discoveryNote: '1846-yilda Leverye va Adams hisoblari asosida kashf etilgan.',
    facts: [
      '2011-yilda kashf etilganidan beri Quyosh atrofida birinchi to‘liq aylanishini yakunladi.',
      'Eng yirik yo‘ldoshi Triton teskari yo‘nalishda aylanadi va azot geyzerlariga ega.',
      'Neptundan Quyosh Yerdagidan 900 marta xiraroq ko‘rinadi.',
    ],
    in3D: true,
    orbitRadius3D: 39.8,
    radius3D: 1.2,
    orbitSpeed3D: 0.16,
    axialTiltDeg: 28.32,
  },
  {
    id: 'moon',
    name: 'Oy',
    englishName: 'Moon',
    category: 'moon',
    categoryLabel: 'Yerning tabiiy yo‘ldoshi',
    summary: 'Yer okeanlarida suv ko‘tarilishi va pasayishini boshqaruvchi sadoqatli hamrohimiz.',
    description:
      'Oy taxminan 4,5 milliard yil avval yosh Yerga Mars kattaligidagi Teya jismi urilishi natijasida hosil bo‘lgan deb hisoblanadi. Inson qadami yetgan yagona Yerdan tashqari osmon jismi.',
    color: '#A1A9B8',
    accentColor: '#E2E8F0',
    diameterKm: 3474,
    distanceLabel: '384 400 km (Yerdan)',
    distanceAu: 0.00257,
    orbitalPeriodDays: 27.3,
    orbitalPeriodLabel: '27,3 kun',
    rotationPeriodLabel: '27,3 kun (sinxron)',
    gravityMs2: 1.62,
    gravityRatio: 0.165,
    avgTempC: '-173 °C dan +127 °C gacha',
    moonsCount: 'Yo‘q',
    massLabel: '7,35 × 10²² kg',
    atmosphere: 'Deyarli vakuum (ekzosfera)',
    discoveryNote: '1969-yilda Apollon-11 missiyasida Nil Armstrong va Bazz Oldrin Oy sirtiga qadam qo‘ydilar.',
    facts: [
      'Oy har yili Yerdan taxminan 3,8 sm uzoqlashib bormoqda.',
      'Yerga doim bir tomoni qarab turadi (sinxron aylanish).',
      'Oyda tortishish kuchi Yernikidan 6 barobar kam.',
    ],
  },
  {
    id: 'pluto',
    name: 'Pluton',
    englishName: 'Pluto',
    category: 'dwarf',
    categoryLabel: 'Mitti sayyora',
    summary: 'Koyper belbog‘idagi muz yurakli mashhur mitti sayyora.',
    description:
      '2006-yilgacha 9-sayyora sifatida tanilgan Pluton, hozirda mitti sayyoralar sinfiga kiradi. 2015-yilda “New Horizons” zondi unda yurak shaklidagi ulkan azot muzligini — Tombau hududini suratga oldi.',
    color: '#BFA792',
    accentColor: '#E6D6C6',
    diameterKm: 2376,
    distanceLabel: '5,9 mlrd km',
    distanceAu: 39.48,
    orbitalPeriodDays: 90560,
    orbitalPeriodLabel: '248 Yer yili',
    rotationPeriodLabel: '6,4 Yer kuni (teskari)',
    gravityMs2: 0.62,
    gravityRatio: 0.063,
    avgTempC: '-229 °C',
    moonsCount: '5 ta (Xaron eng yirigi)',
    massLabel: '1,30 × 10²² kg',
    atmosphere: 'Yupqa azot, metan va CO qatlami',
    discoveryNote: '1930-yilda Klayd Tombo tomonidan kashf etilgan.',
    facts: [
      'Maydoni Rossiya hududidan kichikroq.',
      'Eng katta yo‘ldoshi Xaron Plutonning yarmiga teng — ular umumiy markaz atrofida aylanadi.',
      'Orbital yo‘li ba’zan Neptunnikidan ham Quyoshga yaqinroq keladi.',
    ],
  },
  {
    id: 'europa',
    name: 'Yevropa',
    englishName: 'Europa',
    category: 'moon',
    categoryLabel: 'Yupiter yo‘ldoshi',
    summary: 'Muz qobig‘i ostida ulkan suyuq okean yashiringan sirli dunyo.',
    description:
      'Yevropaning silliq muz qatlami ostida 100 km chuqurlikdagi sho‘r suv okeani bor deb taxmin qilinadi. Bu uni Quyosh tizimida yerdan tashqari mikroskopik hayot izlash uchun eng umidli joylardan biriga aylantiradi.',
    color: '#C7D3DF',
    accentColor: '#E2F1FF',
    diameterKm: 3121,
    distanceLabel: '671 000 km (Yupiterdan)',
    distanceAu: 5.2,
    orbitalPeriodDays: 3.55,
    orbitalPeriodLabel: '3,55 Yer kuni',
    rotationPeriodLabel: '3,55 Yer kuni',
    gravityMs2: 1.31,
    gravityRatio: 0.134,
    avgTempC: '-171 °C',
    moonsCount: 'Yo‘q',
    massLabel: '4,80 × 10²² kg',
    atmosphere: 'Juda yupqa kislorod',
    discoveryNote: '1610-yilda Galileo Galiley kashf etgan.',
    facts: [
      'Okeanida Yerdagi barcha okeanlardagidan 2 barobar ko‘p suv bo‘lishi mumkin.',
      'Muz yuzasidagi qizil yoriqlar ichkaridan chiqqan mineral tuzlardir.',
    ],
  },
  {
    id: 'titan',
    name: 'Titan',
    englishName: 'Titan',
    category: 'moon',
    categoryLabel: 'Saturn yo‘ldoshi',
    summary: 'Qalin atmosferaga, daryolarga va metan ko‘llariga ega yagona yo‘ldosh.',
    description:
      'Titan Quyosh tizimidagi ikkinchi eng katta yo‘ldosh bo‘lib, Merkuriy sayyorasidan ham yirikroq. Unda yomg‘ir yog‘adi, daryolar oqadi va dengizlar bor — lekin suv o‘rniga suyuq metan va etan!',
    color: '#C8924C',
    accentColor: '#F3C88B',
    diameterKm: 5150,
    distanceLabel: '1,22 mln km (Saturndan)',
    distanceAu: 9.58,
    orbitalPeriodDays: 15.95,
    orbitalPeriodLabel: '15,95 Yer kuni',
    rotationPeriodLabel: '15,95 Yer kuni',
    gravityMs2: 1.35,
    gravityRatio: 0.138,
    avgTempC: '-179 °C',
    moonsCount: 'Yo‘q',
    massLabel: '1,35 × 10²³ kg',
    atmosphere: '94% azot, 5,6% metan',
    discoveryNote: '2005-yilda “Gyuygens” zondi uning yuzasiga muvaffaqiyatli qo‘ndi.',
    facts: [
      'Bosimi Yernikidan 1,5 barobar yuqori va tortishish kuchi juda past.',
      'Agar inson qo‘llariga qanot taqsa, Titanda qushdek ucha olardi.',
    ],
  },
  {
    id: 'ceres',
    name: 'Serera',
    englishName: 'Ceres',
    category: 'dwarf',
    categoryLabel: 'Mitti sayyora',
    summary: 'Mars va Yupiter oralig‘idagi asteroid belbog‘ining eng yirik jismi.',
    description:
      'Serera — asosiy asteroid belbog‘idagi yagona mitti sayyora. “Dawn” kosmik apparati uning kraterlari ichida porlab turuvchi yorqin tuz qoldiqlari va qadimgi kriovulqon izlarini aniqlagan.',
    color: '#8E97A4',
    accentColor: '#CBD5E1',
    diameterKm: 940,
    distanceLabel: '414 mln km',
    distanceAu: 2.77,
    orbitalPeriodDays: 1682,
    orbitalPeriodLabel: '4,6 Yer yili',
    rotationPeriodLabel: '9 soat 4 daqiqa',
    gravityMs2: 0.27,
    gravityRatio: 0.028,
    avgTempC: '-105 °C',
    moonsCount: '0 ta',
    massLabel: '9,38 × 10²⁰ kg',
    atmosphere: 'Vaqtinchalik suv bug‘lari',
    discoveryNote: '1801-yilda Juzeppe Pyatssi tomonidan kashf etilgan.',
    facts: [
      'Asteroid belbog‘i umumiy massasining qariyb uchdan bir qismini tashkil qiladi.',
      'Sirti ostida katta miqdorda muz va sho‘r suv qatlami saqlangan.',
    ],
  },
  {
    id: 'eris',
    name: 'Erida',
    englishName: 'Eris',
    category: 'dwarf',
    categoryLabel: 'Mitti sayyora',
    summary: 'Plutondan og‘irroq va Quyoshdan juda olisda aylanuvchi muz dunyo.',
    description:
      'Erida kashf etilganidan keyin astronomlar “sayyora” tushunchasini qayta ko‘rib chiqishga majbur bo‘lishdi va 2006-yilda “mitti sayyora” yangi toifasi yaratildi.',
    color: '#B8C4D4',
    accentColor: '#E2E8F0',
    diameterKm: 2326,
    distanceLabel: '10,1 mlrd km',
    distanceAu: 67.8,
    orbitalPeriodDays: 204199,
    orbitalPeriodLabel: '559 Yer yili',
    rotationPeriodLabel: '25,9 soat',
    gravityMs2: 0.82,
    gravityRatio: 0.084,
    avgTempC: '-243 °C',
    moonsCount: '1 ta (Disnomiya)',
    massLabel: '1,66 × 10²² kg',
    atmosphere: 'Muzlagan metan qatlami',
    discoveryNote: '2005-yilda Maykl Braun guruhi tomonidan kashf etilgan.',
    facts: [
      'Massasi Plutonnikidan 27 foizga ko‘proq.',
      'Quyosh nuri Eridaga 9 soatdan ortiq vaqtda yetib boradi.',
    ],
  },
];

export interface EarthLayer {
  id: string;
  group: 'interior' | 'atmosphere';
  name: string;
  depthOrAltitude: string;
  temperature: string;
  composition: string;
  color: string;
  description: string;
  keyFact: string;
}

export const EARTH_LAYERS: EarthLayer[] = [
  {
    id: 'inner-core',
    group: 'interior',
    name: 'Ichki yadro',
    depthOrAltitude: '5 150 – 6 371 km chuqurlik',
    temperature: '5 400 – 5 700 °C',
    composition: 'Qattiq temir va nikel qotishmasi',
    color: '#FDE68A',
    description:
      'Quyosh sirtidagi harorat bilan teng bo‘lishiga qaramay, ulkan bosim (3,6 mln atmosfera) tufayli ichki yadro qattiq holatda turadi. Uning radiusi taxminan 1 220 km.',
    keyFact: 'Ichki yadro sayyoramizning eng zich va eng issiq qismidir.',
  },
  {
    id: 'outer-core',
    group: 'interior',
    name: 'Tashqi yadro',
    depthOrAltitude: '2 890 – 5 150 km chuqurlik',
    temperature: '4 000 – 5 000 °C',
    composition: 'Suyuq temir va nikel',
    color: '#F59E0B',
    description:
      'Suyuq metallarning konveksiya oqimlari va Yerning aylanishi “geodinamo” effektini yaratib, butun sayyorani zararli Quyosh shamolidan himoya qiluvchi magnit maydonini hosil qiladi.',
    keyFact: 'Magnit qalqon bo‘lmaganida, atmosferamiz kosmosga uchib ketgan bo‘lardi.',
  },
  {
    id: 'mantle',
    group: 'interior',
    name: 'Mantiya',
    depthOrAltitude: '35 – 2 890 km chuqurlik',
    temperature: '1 000 – 3 700 °C',
    composition: 'Issiq silikat tog‘ jinslari (magniy, temir)',
    color: '#C2410C',
    description:
      'Yer hajmining 84 foizini tashkil etuvchi eng qalin qatlam. Mantiyadagi juda sekin harakatlar tektonik plitalarni siljitib, tog‘lar, zilzilalar va vulqonlarni yuzaga keltiradi.',
    keyFact: 'Materiklar yiliga tirnoq o‘sishi tezligidek (2–5 sm) siljiydi.',
  },
  {
    id: 'crust',
    group: 'interior',
    name: 'Yer qobig‘i',
    depthOrAltitude: '0 – 70 km chuqurlik',
    temperature: '-50 °C dan +1 000 °C gacha',
    composition: 'Granit, bazalt, kremniy va alyuminiy',
    color: '#64748B',
    description:
      'Biz yashaydigan yupqa tashqi qatlam. Okean tubida 5–10 km, materiklarda esa 35–70 km qalinlikda bo‘ladi. Yer massasining atigi 1 foizidan kamini egallaydi.',
    keyFact: 'Agar Yer olma kattaligida bo‘lsa, qobig‘i uning po‘stlog‘idan ham yupqaroq bo‘lardi.',
  },
  {
    id: 'troposphere',
    group: 'atmosphere',
    name: 'Troposfera',
    depthOrAltitude: '0 – 12 km balandlik',
    temperature: '+15 °C dan -55 °C gacha',
    composition: '78% azot, 21% kislorod, suv bug‘lari',
    color: '#0EA5E9',
    description:
      'Barcha ob-havo hodisalari — bulutlar, yomg‘ir, qor va shamollar aynan shu qatlamda sodir bo‘ladi. Atmosfera massasining qariyb 80 foizi troposferada jamlangan.',
    keyFact: 'Yo‘lovchi samolyotlar odatda troposfera chegarasida (10–12 km) uchadi.',
  },
  {
    id: 'stratosphere',
    group: 'atmosphere',
    name: 'Stratosfera va Ozon',
    depthOrAltitude: '12 – 50 km balandlik',
    temperature: '-55 °C dan 0 °C gacha',
    composition: 'Quruq havo va ozon (O₃) qatlami',
    color: '#2563EB',
    description:
      'Bu yerda Quyoshning xavfli ultrabinafsha nurlarini yutib qoladigan hayotiy ozon qatlami joylashgan. Havo juda tinch bo‘lgani uchun meteorologik zondlar shu qatlamga ko‘tariladi.',
    keyFact: 'Ozon qatlami bo‘lmasa, quruqlikdagi tirik organizmlar yashay olmas edi.',
  },
  {
    id: 'mesosphere',
    group: 'atmosphere',
    name: 'Mezosfera',
    depthOrAltitude: '50 – 85 km balandlik',
    temperature: '0 °C dan -90 °C gacha',
    composition: 'Siqiq bo‘lmagan azot va kislorod',
    color: '#3B82F6',
    description:
      'Atmosferaning eng sovuq qatlami. Koinotdan kirib keladigan millionlab kichik meteoritlar aynan mezosferada ishqalanib yonib ketadi — biz ularni “uchar yulduzlar” deb ataymiz.',
    keyFact: 'Har kuni millionlab mayda meteoroidlar shu qatlamda xavfsiz yonib ketadi.',
  },
  {
    id: 'thermosphere',
    group: 'atmosphere',
    name: 'Termosfera va Exosfera',
    depthOrAltitude: '85 – 10 000 km balandlik',
    temperature: '+500 °C dan +2 000 °C gacha',
    composition: 'Juda siyrak atomar kislorod, geliy, vodorod',
    color: '#1E293B',
    description:
      'Xalqaro kosmik stansiya (400 km) va ko‘plab sun’iy yo‘ldoshlar termosferada aylanadi. Qutb yog‘dulari (aurora) ham Quyosh zarralari shu qatlam bilan to‘qnashganda porlaydi.',
    keyFact: '100 km balandlik — Karman chizig‘i — koinotning rasmiy boshlanishi hisoblanadi.',
  },
];

export type EncyclopediaCategory =
  | 'all'
  | 'stars'
  | 'exotic'
  | 'galaxies'
  | 'cosmology'
  | 'missions';

export interface EncyclopediaArticle {
  id: string;
  title: string;
  category: Exclude<EncyclopediaCategory, 'all'>;
  categoryLabel: string;
  subtitle: string;
  keyMetric: string;
  readTime: string;
  image?: string;
  content: string[];
  highlights: string[];
}

export const ENCYCLOPEDIA_CATEGORIES: { id: EncyclopediaCategory; label: string }[] = [
  { id: 'all', label: 'Barchasi' },
  { id: 'stars', label: 'Yulduzlar' },
  { id: 'exotic', label: 'Qora tuynuklar' },
  { id: 'galaxies', label: 'Galaktikalar' },
  { id: 'cosmology', label: 'Kosmologiya' },
  { id: 'missions', label: 'Missiyalar' },
];

export const ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = [
  {
    id: 'black-holes',
    title: 'Qora tuynuklar va Hodisalar gorizonti',
    category: 'exotic',
    categoryLabel: 'Qora tuynuklar',
    subtitle: 'Hatto yorug‘lik ham qochib chiqa olmaydigan gravitatsiya tuzoqlari',
    keyMetric: 'Sagittarius A*: 4,3 mln Quyosh massasi',
    readTime: '4 daqiqa',
    image: COSMOS_IMAGES.blackHole,
    content: [
      'Qora tuynuk — koinotning shunday hududiki, undagi gravitatsiya tortishishi shu qadar kuchliki, undan hech narsa — hatto soniyasiga 300 000 km tezlikda harakatlanadigan yorug‘lik ham chiqib keta olmaydi. Qaytish nuqtasi yo‘q bo‘lgan chegara “hodisalar gorizonti” deb ataladi.',
      'Yulduz massasidagi qora tuynuklar juda katta yulduzlar o‘z yoqilg‘isini tugatib, o‘ta yangi yulduz sifatida portlaganda va yadrosi o‘z og‘irligi ostida siqilganda paydo bo‘ladi. Supermassiv qora tuynuklar esa deyarli barcha yirik galaktikalar markazida joylashgan.',
      'Qora tuynukning o‘zi ko‘rinmaydi, ammo uning atrofida aylanib qizigan gaz — akkretsiya diski — yorqin nurlanadi. 2019-yilda Event Horizon Telescope ilk bor M87 galaktikasidagi qora tuynukning soyasini suratga oldi.',
    ],
    highlights: [
      'Hodisalar gorizonti yaqinida vaqt tashqi kuzatuvchiga nisbatan keskin sekinlashadi.',
      'Somon Yo‘li markazidagi Sagittarius A* qora tuynugi Yerdan 26 000 yorug‘lik yili uzoqlikda.',
      'Juda yaqin kelgan obyektlar “spagettifikatsiya” — uzun ipdek cho‘zilish jarayoniga uchraydi.',
    ],
  },
  {
    id: 'milky-way',
    title: 'Somon Yo‘li galaktikasi',
    category: 'galaxies',
    categoryLabel: 'Galaktikalar',
    subtitle: '200–400 milliard yulduzni o‘z ichiga olgan bizning ulkan uyimiz',
    keyMetric: 'Diametri: ~105 700 yorug‘lik yili',
    readTime: '3 daqiqa',
    image: COSMOS_IMAGES.milkyWay,
    content: [
      'Somon Yo‘li — spiral shaklidagi ulkan galaktika. Qadimda ajdodlarimiz tungi osmonda yoyilib turgan oqish tasmaga qarab uni “Somon Yo‘li” deb atashgan. Aslida bu biz o‘z galaktikamiz tekisligiga ichkaridan qaraganimizda ko‘rinadigan milliardlab yulduzlar nurlanishidir.',
      'Quyosh tizimi galaktika markazidan taxminan 26 000 yorug‘lik yili uzoqlikdagi Orion qo‘lida joylashgan. U galaktika markazi atrofida soatiga 828 000 km tezlikda aylanadi va bitta to‘liq aylanish (galaktik yil) uchun 230 million yil sarflaydi.',
      'Olimlarning baholashicha, Somon Yo‘lining o‘zida 100 milliarddan ortiq sayyora mavjud bo‘lib, ulardan millionlab tasida suyuq suv bo‘lishi ehtimoli yuqori.',
    ],
    highlights: [
      'Somon Yo‘lining eng yaqin yirik qo‘shnisi — 2,5 mln yorug‘lik yili uzoqlikdagi Andromeda galaktikasi.',
      'Yorug‘lik galaktikaning bir chetidan ikkinchi chetiga yetib borishi uchun 100 000 yildan ortiq vaqt ketadi.',
    ],
  },
  {
    id: 'nebulae',
    title: 'Tumanliklar: Yulduzlar beshigi',
    category: 'galaxies',
    categoryLabel: 'Galaktikalar',
    subtitle: 'Yangi yulduzlar va sayyoralar tug‘iladigan chang va gaz bulutlari',
    keyMetric: 'Burgut tumanligi: 6 500 yorug‘lik yili',
    readTime: '3 daqiqa',
    image: COSMOS_IMAGES.eagleNebula,
    content: [
      'Tumanliklar (nebula) — kosmik fazodagi ulkan vodorod, geliy va chang bulutlaridir. Ba’zi tumanliklar o‘lgan yulduzlarning portlashidan qolgan qoldiqlar bo‘lsa, boshqalari yangi yulduzlar shakllanadigan “yulduz fabrikalari”dir.',
      'Eng mashhur tasvirlardan biri — Burgut tumanligidagi “Yaratilish ustunlari”. Ular balandligi bir necha yorug‘lik yiliga yetadigan zich gaz ustunlari bo‘lib, ichida yosh yulduzlar gravitatsiya ta’sirida yig‘ilib bormoqda.',
      '4,6 milliard yil oldin bizning Quyosh va Yer ham xuddi shunday tumanlik ichidagi chang va gazlarning siqilishidan paydo bo‘lgan.',
    ],
    highlights: [
      'Orion tumanligini qishki osmonda hatto oddiy ko‘z bilan xira nuqta sifatida ko‘rish mumkin.',
      'Qisqichbaqa tumanligi 1054-yilda insonlar ko‘z o‘ngida portlagan o‘ta yangi yulduz qoldig‘idir.',
    ],
  },
  {
    id: 'jwst',
    title: 'Jeyms Uebb kosmik teleskopi',
    category: 'missions',
    categoryLabel: 'Missiyalar',
    subtitle: 'Koinotning eng qadimgi galaktikalarini ko‘rsatayotgan oltin ko‘z',
    keyMetric: 'Masofasi: 1,5 mln km (L2 nuqtasi)',
    readTime: '3 daqiqa',
    image: COSMOS_IMAGES.webbTelescope,
    content: [
      '2021-yil 25-dekabrda uchirilgan Jeyms Uebb (JWST) — insoniyat yaratgan eng qudratli kosmik observatoriya. U 18 ta oltin bilan qoplangan berilliy oynadan iborat 6,5 metrlik ulkan ko‘zguga ega.',
      'U Xabbl teleskopidan farqli ravishda infraqizil diapazonda ishlaydi. Bu unga qalin kosmik chang bulutlari ortini ko‘rish va 13 milliard yildan ko‘proq oldin paydo bo‘lgan eng birinchi galaktikalar nurini qayd etish imkonini beradi.',
      'Teleskop Yerdan 1,5 million km uzoqlikdagi Lagranj-2 (L2) nuqtasida turadi va tennis maydoni kattaligidagi besh qavatli quyosh qalqoni bilan sovuq holatda saqlanadi.',
    ],
    highlights: [
      'Oynadagi oltin qoplama qalinligi atigi 100 nanometr (soch tolasidan 1000 marta yupqa).',
      'Ekzosayyoralar atmosferasida suv bug‘i, metan va karbonat angidridni aniqlashga qodir.',
    ],
  },
  {
    id: 'big-bang',
    title: 'Katta portlash nazariyasi',
    category: 'cosmology',
    categoryLabel: 'Kosmologiya',
    subtitle: 'Vaqt, fazo va materiya qanday paydo bo‘lgan?',
    keyMetric: 'Koinot yoshi: 13,8 mlrd yil',
    readTime: '4 daqiqa',
    content: [
      'Katta portlash (Big Bang) — bu oddiy portlash emas, balki 13,8 milliard yil oldin butun fazoning o‘ta zich va issiq nuqtadan tez kengayishni boshlagan jarayonidir. Bu voqea bilan birga vaqt ham boshlangan.',
      'Birinchi soniyalarda fundamental zarralar, keyin esa vodorod va geliy yadrolari shakllangan. Taxminan 380 000 yildan keyin koinot yetarlicha sovigan va yorug‘lik erkin harakatlana boshlagan. Biz bugun o‘sha nurlanishni “relikt nurlanish” (CMB) sifatida qayd etamiz.',
      'Galaktikalarning bir-biridan uzoqlashishi (Xabbl qonuni) va koinotning kimyoviy tarkibi bu nazariyaning eng kuchli ilmiy dalillaridir.',
    ],
    highlights: [
      'Ko‘rinadigan koinot diametri qariyb 93 milliard yorug‘lik yilini tashkil qiladi.',
      'Koinot hali ham kengayishda davom etmoqda — va bu kengayish tezlashmoqda.',
    ],
  },
  {
    id: 'star-lifecycle',
    title: 'Yulduzlarning tug‘ilishi va o‘limi',
    category: 'stars',
    categoryLabel: 'Yulduzlar',
    subtitle: 'Katta massali yulduzlardan neytron yulduzlargacha',
    keyMetric: 'Neytron yulduz: 1 choy qoshiq = ~1 mlrd tonna',
    readTime: '4 daqiqa',
    content: [
      'Yulduzning taqdirini uning boshlang‘ich massasi belgilaydi. Quyosh kabi o‘rtacha yulduzlar milliardlab yil yashab, oxirida qizil gigantga aylanadi va tashqi qavatini tashlab, kichik “oq mitti” yulduz sifatida soviydi.',
      'Quyoshdan 8 barobar va undan og‘irroq yulduzlar hayotini ulkan o‘ta yangi yulduz (supernova) portlashi bilan yakunlaydi. Portlash vaqtida oltin, kumush, temir va kislorod kabi elementlar butun koinotga tarqaladi.',
      'Portlashdan so‘ng yadro siqilib neytron yulduzga yoki qora tuynukka aylanadi. Ba’zi tez aylanadigan neytron yulduzlar “pulsarlar” deb atalib, mayoqdek muntazam radio impulslar tarqatadi.',
    ],
    highlights: [
      'Vujudimizdagi temir, kalsiy va kislorod atomlari qadimgi yulduzlar ichida yaratilgan.',
      'UY Scuti va Stephenson 2-18 kabi qizil gipergiantlar Quyoshdan 1 700 barobardan ko‘proq kengroq.',
    ],
  },
  {
    id: 'dark-matter',
    title: 'Qorong‘u materiya va Qorong‘u energiya',
    category: 'exotic',
    categoryLabel: 'Qora tuynuklar',
    subtitle: 'Koinotning 95 foizini tashkil etuvchi ko‘rinmas kuchlar',
    keyMetric: 'Oddiy materiya: atigi ~5%',
    readTime: '3 daqiqa',
    content: [
      'Biz ko‘ra oladigan barcha yulduzlar, sayyoralar, galaktikalar va gaz bulutlari koinot umumiy energiya-massasining atigi 5 foizini tashkil qiladi. Qolgan 95 foizi ilm-fan uchun hanuz eng katta jumboqlardan biridir.',
      'Qorong‘u materiya (~27%) yorug‘likni chiqarmaydi ham, yutmaydi ham, biroq uning gravitatsiyasi galaktikalarni parchalab ketmasdan ushlab turadi.',
      'Qorong‘u energiya (~68%) esa koinotning tezlashgan kengayishiga sabab bo‘layotgan sirli antigravitatsion kuch sifatida qaraladi.',
    ],
    highlights: [
      'Galaktika chetidagi yulduzlar kutilganidan ancha tez aylanishi qorong‘u materiya borligini isbotlaydi.',
      '1998-yilda koinot kengayishi tezlashayotgani kashf etilib, bu kashfiyot Nobel mukofotiga sazovor bo‘ldi.',
    ],
  },
  {
    id: 'light-year',
    title: 'Yorug‘lik yili va kosmik masofalar',
    category: 'cosmology',
    categoryLabel: 'Kosmologiya',
    subtitle: 'Koinotdagi ulkan masofalarni o‘lchash usullari',
    keyMetric: '1 yorug‘lik yili = 9,46 trln km',
    readTime: '2 daqiqa',
    content: [
      'Koinot shunchalik kattaki, kilometrlar tezda ma’nosini yo‘qotadi. Shuning uchun astronomlar “astronomik birlik” (AB — Yer va Quyosh orasidagi masofa, ~150 mln km), “yorug‘lik yili” va “parsek” birliklaridan foydalanadilar.',
      'Yorug‘lik yili — bu vaqt emas, masofa birligi: yorug‘lik vakuumda bir yil ichida bosib o‘tadigan yo‘l (9,46 trillion km).',
      'Eng yaqin yulduz tizimi — Proksima Sentavra — bizdan 4,24 yorug‘lik yili uzoqlikda. Demak, biz unga qaraganimizda uning 4 yil oldingi holatini ko‘ramiz.',
    ],
    highlights: [
      'Oyga yorug‘lik 1,3 soniyada yetib boradi.',
      '1 parsek taxminan 3,26 yorug‘lik yiliga teng.',
    ],
  },
  {
    id: 'exoplanets',
    title: 'Ekzosayyoralar va o‘zga dunyolar',
    category: 'stars',
    categoryLabel: 'Yulduzlar',
    subtitle: 'Boshqa yulduzlar atrofida aylanayotgan minglab sayyoralar',
    keyMetric: 'Tasdiqlanganlar: 5 700+ sayyora',
    readTime: '3 daqiqa',
    content: [
      'Quyosh tizimidan tashqarida boshqa yulduzlar atrofida aylanuvchi sayyoralar “ekzosayyoralar” deyiladi. Ularning aksariyati “tranzit usuli” — sayyora o‘z yulduzi oldidan o‘tganda yorug‘lik biroz pasayishini o‘lchash orqali topiladi.',
      'TRAPPIST-1 tizimida Yer o‘lchamidagi 7 ta toshli sayyora topilgan bo‘lib, ulardan uchtasi suyuq suv mavjud bo‘lishi mumkin bo‘lgan “yashash zonasi”da joylashgan.',
      'Ba’zi ekzosayyoralar juda g‘ayrioddiy: shisha yomg‘iri yog‘adigan HD 189733b yoki sirti butunlay erigan lavadan iborat 55 Cancri e.',
    ],
    highlights: [
      'Ilk ekzosayyora 1992-yilda pulsar atrofida, Quyoshga o‘xshash yulduz atrofida esa 1995-yilda kashf etilgan.',
      'Kepler-452b Yerga juda o‘xshash bo‘lib, uni ba’zan “Yerning katta opasi” deb atashadi.',
    ],
  },
  {
    id: 'andromeda',
    title: 'Andromeda va galaktikalar to‘qnashuvi',
    category: 'galaxies',
    categoryLabel: 'Galaktikalar',
    subtitle: '4,5 milliard yildan keyin bizni kutayotgan kosmik birlashish',
    keyMetric: 'Masofasi: 2,537 mln yorug‘lik yili',
    readTime: '2 daqiqa',
    content: [
      'Andromeda (M31) — oddiy ko‘z bilan ko‘rish mumkin bo‘lgan eng uzoq obyekt. U Somon Yo‘lidan ham kattaroq bo‘lib, taxminan 1 trillion yulduzni o‘z ichiga oladi.',
      'Koinot umumiy holda kengayib borayotgan bo‘lsa-da, Andromeda va Somon Yo‘li o‘zaro gravitatsiya ta’sirida bir-biriga soniyasiga 110 km tezlikda yaqinlashmoqda.',
      'Taxminan 4,5 milliard yildan keyin ikkala galaktika qo‘shilib, “Milkomeda” deb ataladigan ulkan elliptik galaktika hosil qiladi. Yulduzlar orasidagi masofa shu qadar kattaki, to‘qnashuvda deyarli hech bir yulduz bir-biriga urilmaydi.',
    ],
    highlights: [
      'Mahalliy galaktikalar guruhida 50 dan ortiq galaktika mavjud.',
      'Uchburchak galaktikasi (M33) — bu guruhning uchinchi eng yirik a’zosi.',
    ],
  },
  {
    id: 'voyager',
    title: 'Voyajer-1 va yulduzlararo sayohat',
    category: 'missions',
    categoryLabel: 'Missiyalar',
    subtitle: 'Insoniyat qo‘li yetgan eng uzoq kosmik apparat',
    keyMetric: 'Masofasi: 24,5 mlrd km+',
    readTime: '3 daqiqa',
    content: [
      '1977-yilda uchirilgan Voyajer-1 Yupiter va Saturnning misli ko‘rilmagan suratlarini yuborib, 2012-yilda Quyosh shamoli hukmron bo‘lgan geliosferadan chiqib, yulduzlararo fazoga kirdi.',
      'Uning bortida “Oltin plastinka” joylashgan bo‘lib, unda Yer tovushlari, musiqa, tabiat suratlari va 55 tilda salomlashuv so‘zlari muhrlangan.',
      '1990-yilda Voyajer-1 ortiga qarab mashhur “Xira moviy nuqta” (Pale Blue Dot) suratini olgan — unda butun Yer sayyorasi Quyosh nuridagi kichkina zarradek ko‘ringan.',
    ],
    highlights: [
      'Radio signal Voyajer-1 dan Yerga 22 soatdan ortiq vaqtda yetib keladi.',
      'Hozirda soatiga 61 000 km tezlikda Quyosh tizimidan uzoqlashib bormoqda.',
    ],
  },
  {
    id: 'relativity-waves',
    title: 'Gravitatsiya to‘lqinlari va Nisbiylik',
    category: 'cosmology',
    categoryLabel: 'Kosmologiya',
    subtitle: 'Eynshteyn bashorat qilgan fazo-vaqt tebranishlari',
    keyMetric: 'Birinchi qayd: 2015-yil (LIGO)',
    readTime: '3 daqiqa',
    content: [
      'Albert Eynshteynning umumiy nisbiylik nazariyasiga ko‘ra, gravitatsiya shunchaki kuch emas, balki massa tufayli fazo-vaqt matosining egilishidir. Yer Quyosh atrofida aynan shu egilgan fazo bo‘ylab harakatlanadi.',
      'Ikkita qora tuynuk yoki neytron yulduz bir-biri bilan to‘qnashganda, fazo-vaqtning o‘zida suvga tosh tashlagandek to‘lqinlar tarqaladi.',
      '2015-yilda LIGO observatoriyasi yuzlab million yorug‘lik yili uzoqlikdagi ikki qora tuynuk qo‘shilishidan hosil bo‘lgan bu to‘lqinlarni ilk bor qayd etib, astronomiyada yangi davrni boshlab berdi.',
    ],
    highlights: [
      'GPS sun’iy yo‘ldoshlari nisbiylik nazariyasi tuzatishlarisiz kuniga 10 km ga xato qilgan bo‘lardi.',
      'Gravitatsiya to‘lqinlari ham yorug‘lik tezligida tarqaladi.',
    ],
  },
];

export interface TimelineEvent {
  id: string;
  era: string;
  title: string;
  category: 'origin' | 'earth' | 'humanity' | 'future';
  summary: string;
  detail: string;
}

export const COSMIC_TIMELINE: TimelineEvent[] = [
  {
    id: 't1',
    era: '13,8 mlrd yil oldin',
    title: 'Katta portlash',
    category: 'origin',
    summary: 'Vaqt, fazo va birlamchi energiya paydo bo‘ldi.',
    detail: 'Dastlabki soniyalarda inflyatsiya jarayoni sodir bo‘lib, koinot atomdan ham kichik hajmdan ulkan miqyosga kengaydi.',
  },
  {
    id: 't2',
    era: '13,6 mlrd yil oldin',
    title: 'Ilk yulduzlar va galaktikalar',
    category: 'origin',
    summary: 'Vodorod bulutlaridan birinchi yulduz avlodlari yondi.',
    detail: 'Bu ulkan yulduzlar tezda yonib portlab, koinotni uglerod, kislorod va temir kabi og‘ir elementlar bilan boyitdi.',
  },
  {
    id: 't3',
    era: '4,6 mlrd yil oldin',
    title: 'Quyosh tizimining tug‘ilishi',
    category: 'origin',
    summary: 'Gaz-chang buluti siqilib, Quyosh va sayyoralar shakllandi.',
    detail: 'Markazda Quyosh yondi, atrofdagi diskdan esa Merkuriydan Neptungacha bo‘lgan sayyoralar va asteroidlar yig‘ildi.',
  },
  {
    id: 't4',
    era: '4,54 mlrd yil oldin',
    title: 'Yer va Oyning paydo bo‘lishi',
    category: 'earth',
    summary: 'Yosh Yerga Teya jismi urilib, Oy vujudga keldi.',
    detail: 'To‘qnashuv natijasida Yerning o‘qi 23,4° ga og‘di va bu bizga bugungi to‘rt faslni taqdim etdi.',
  },
  {
    id: 't5',
    era: '3,8 mlrd yil oldin',
    title: 'Ilk hayot izlari',
    category: 'earth',
    summary: 'Qadimgi okeanlarda bir hujayrali organizmlar paydo bo‘ldi.',
    detail: 'Keyinchalik sianobakteriyalar fotosintez orqali atmosferani kislorod bilan to‘ldira boshladi.',
  },
  {
    id: 't6',
    era: '66 mln yil oldin',
    title: 'Chiksulub asteroidi',
    category: 'earth',
    summary: 'Dinozavrlar davri yakunlandi, sutemizuvchilar yuksaldi.',
    detail: 'Diametri 10 km ga yaqin asteroid Yerga urilib, global iqlim o‘zgarishiga sabab bo‘ldi.',
  },
  {
    id: 't7',
    era: '1961 – 1969',
    title: 'Inson koinotda va Oyda',
    category: 'humanity',
    summary: 'Yuriy Gagarinning ilk parvozi va Apollon-11 missiyasi.',
    detail: '1961-yil 12-aprelda inson ilk bor orbitaga chiqdi; 1969-yilda Nil Armstrong Oy yuzasiga qadam qo‘ydi.',
  },
  {
    id: 't8',
    era: '1990 – 2026',
    title: 'Koinot teleskoplari va Mars',
    category: 'humanity',
    summary: 'Xabbl, XKS, Perseverance va Jeyms Uebb kashfiyotlari.',
    detail: 'Insoniyat minglab ekzosayyoralarni kashf etdi, qora tuynuk soyasini suratga oldi va koinotning ilk davrlarini ko‘rdi.',
  },
  {
    id: 't9',
    era: '+4,5 mlrd yil',
    title: 'Milkomeda galaktikasi',
    category: 'future',
    summary: 'Somon Yo‘li va Andromeda galaktikalari birlashadi.',
    detail: 'Osmonda butunlay yangi yulduz manzaralari paydo bo‘ladi, ammo yulduzlar deyarli bir-biriga urilmaydi.',
  },
  {
    id: 't10',
    era: '+5 mlrd yil',
    title: 'Quyoshning qizil gigant bosqichi',
    category: 'future',
    summary: 'Quyosh kengayib, oxirida sokin oq mittiga aylanadi.',
    detail: 'Yadrodagi vodorod tugagach, tashqi qatlamlar ulkan planetar tumanlik sifatida koinotga tarqaladi.',
  },
];

export interface QuizQuestion {
  id: number;
  level: 'Oson' | "O'rta" | 'Qiyin';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    level: 'Oson',
    question: 'Quyosh tizimidagi eng issiq sayyora qaysi?',
    options: ['Merkuriy', 'Venera', 'Mars', 'Yupiter'],
    correctIndex: 1,
    explanation: 'Venera Merkuriydan uzoqroq bo‘lsa-da, qalin CO₂ atmosferasi tufayli kuchli issiqxona effekti yuzaga keladi (+465 °C).',
  },
  {
    id: 2,
    level: 'Oson',
    question: 'Quyosh nuri Yerga qancha vaqtda yetib keladi?',
    options: ['1,3 soniya', '8 daqiqa 20 soniya', '1 soat', '24 daqiqa'],
    correctIndex: 1,
    explanation: 'Yer va Quyosh orasidagi 149,6 mln km masofani yorug‘lik 8 daqiqa 20 soniyada bosib o‘tadi.',
  },
  {
    id: 3,
    level: 'Oson',
    question: 'Quyosh tizimidagi eng baland tog‘ (Olimp vulqoni) qayerda joylashgan?',
    options: ['Yerda', 'Oyda', 'Marsda', 'Venerada'],
    correctIndex: 2,
    explanation: 'Marsdagi Olimp vulqonining balandligi qariyb 21,9 km — Everestdan deyarli 2,5 barobar baland.',
  },
  {
    id: 4,
    level: 'Oson',
    question: 'Yer atmosferasida eng ko‘p uchraydigan gaz qaysi?',
    options: ['Kislorod (21%)', 'Karbonat angidrid', 'Azot (78%)', 'Argon'],
    correctIndex: 2,
    explanation: 'Yer havosining qariyb 78 foizi azotdan, 21 foizi kisloroddan va 1 foizi boshqa gazlardan iborat.',
  },
  {
    id: 5,
    level: "O'rta",
    question: 'Qaysi sayyora o‘z o‘qi atrofida eng tez aylanadi (kuni 10 soatdan kam)?',
    options: ['Merkuriy', 'Yupiter', 'Neptun', 'Saturn'],
    correctIndex: 1,
    explanation: 'Yupiter ulkan bo‘lishiga qaramay, bir marta to‘liq aylanishini atigi 9 soat 55 daqiqada tugatadi.',
  },
  {
    id: 6,
    level: "O'rta",
    question: 'Yorug‘lik yili nimani o‘lchaydigan birlik?',
    options: ['Vaqtni', 'Masofani', 'Yorqinlikni', 'Haroratni'],
    correctIndex: 1,
    explanation: 'Yorug‘lik yili — bu yorug‘lik vakuumda bir yil ichida bosib o‘tadigan masofa (taxminan 9,46 trillion km).',
  },
  {
    id: 7,
    level: "O'rta",
    question: 'Yerda fasllar almashishining asosiy sababi nima?',
    options: [
      'Quyoshgacha masofa o‘zgarishi',
      'Yer o‘qining 23,4° og‘gani',
      'Oyning tortishish kuchi',
      'Quyosh dog‘lari sikli',
    ],
    correctIndex: 1,
    explanation: 'Yer aylanish o‘qining og‘maligi sababli yil davomida shimoliy va janubiy yarimsharlar Quyosh nurini turlicha burchakda oladi.',
  },
  {
    id: 8,
    level: "O'rta",
    question: 'Somon Yo‘li galaktikasining markazidagi supermassiv qora tuynuk qanday nomlanadi?',
    options: ['Andromeda A', 'Sagittarius A*', 'Cygnus X-1', 'Kepler-186f'],
    correctIndex: 1,
    explanation: 'Sagittarius A* (O‘qotar A*) qora tuynugining massasi Quyoshnikidan qariyb 4,3 million barobar katta.',
  },
  {
    id: 9,
    level: 'Qiyin',
    question: 'Koinot umumiy energiya-massasining taxminan necha foizini oddiy materiya tashkil etadi?',
    options: ['~5%', '~27%', '~50%', '~68%'],
    correctIndex: 0,
    explanation: 'Koinotning atigi 5 foizi oddiy materiya, ~27 foizi qorong‘u materiya va ~68 foizi qorong‘u energiyadir.',
  },
  {
    id: 10,
    level: 'Qiyin',
    question: 'Koinotning rasmiy boshlanishi hisoblangan 100 km balandlikdagi chegara nima deb ataladi?',
    options: ['Xabbl chizig‘i', 'Karman chizig‘i', 'Rosh chegarasi', 'Koyper chizig‘i'],
    correctIndex: 1,
    explanation: 'Karman chizig‘i dengiz sathidan 100 km balandlikda joylashgan bo‘lib, kosmik parvozlarning xalqaro chegarasidir.',
  },
  {
    id: 11,
    level: 'Qiyin',
    question: 'Qaysi tabiiy yo‘ldosh qalin azot atmosferasi va suyuq metan ko‘llariga ega?',
    options: ['Yevropa', 'Io', 'Titan', 'Triton'],
    correctIndex: 2,
    explanation: 'Saturnning eng yirik yo‘ldoshi Titan — zich atmosferaga va yuzasida suyuq metan daryolari hamda ko‘llariga ega yagona yo‘ldosh.',
  },
  {
    id: 12,
    level: 'Qiyin',
    question: '2015-yilda gravitatsiya to‘lqinlarini ilk bor qaysi observatoriya qayd etgan?',
    options: ['Jeyms Uebb', 'LIGO', 'Chandra', 'VLT'],
    correctIndex: 1,
    explanation: 'LIGO lazer-interferometr observatoriyasi ikkita qora tuynuk to‘qnashuvidan kelgan fazo-vaqt to‘lqinlarini tarixda ilk bor aniqlagan.',
  },
];

export const EARTH_LANDMARKS_3D = [
  { id: 'uzb', name: 'O‘zbekiston (Toshkent)', lat: 41.3, lon: 69.2, desc: 'Markaziy Osiyo yuragi, qadimiy astronomiya maktabi — Mirzo Ulug‘bek rasadxonasi vatani.' },
  { id: 'everest', name: 'Everest (Jomolungma)', lat: 27.98, lon: 86.92, desc: 'Dengiz sathidan 8 848 metr balandlikdagi Yerning eng yuqori nuqtasi.' },
  { id: 'mariana', name: 'Mariana botig‘i', lat: 11.35, lon: 142.2, desc: 'Tinch okeanida joylashgan qariyb 10 994 metr chuqurlikdagi eng chuqur joy.' },
  { id: 'amazon', name: 'Amazonka o‘rmonlari', lat: -3.46, lon: -62.2, desc: 'Yerning eng yirik tropik o‘rmoni — millionlab turlarning yashash makoni.' },
  { id: 'antarctica', name: 'Antarktida', lat: -82.8, lon: 0, desc: 'Dunyodagi eng sovuq materik; sayyoramiz chuchuk suvining qariyb 70% muz holatida.' },
];
