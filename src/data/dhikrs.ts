export type CategoryId =
  | "istighfar"
  | "salawat"
  | "rizq"
  | "hamm"
  | "taysir"
  | "awrad";

export interface Category {
  id: CategoryId;
  en: string;
  ar: string;
  descEn: string;
}

export const CATEGORIES: Category[] = [
  { id: "istighfar", en: "Istighfar & Taj al-Dhikr", ar: "الاستغفار وتاج الذكر", descEn: "Seeking forgiveness — the crown of dhikr first" },
  { id: "salawat", en: "Salawat on the Prophet ﷺ", ar: "الصلاة على النبي ﷺ", descEn: "Al-Ibrahimiyyah, Salat al-Fatih and other forms" },
  { id: "rizq", en: "Rizq / Provision", ar: "أذكار الرزق", descEn: "Duas and verses concerning provision" },
  { id: "hamm", en: "Distress & Grief", ar: "أذكار الهم والمكروب", descEn: "Al-Hamm wa'l-Makrub — relief from worry" },
  { id: "taysir", en: "Ease in Worship", ar: "التيسير في العبادات", descEn: "Help staying firm and sincere in worship" },
  { id: "awrad", en: "Essential Awrad & Verses", ar: "الأوراد المهمة", descEn: "Al-Fatihah, Ayat al-Kursi, the Mu'awwidhat and more" },
];

export interface Dhikr {
  id: string;
  category: CategoryId;
  titleEn: string;
  titleAr: string;
  arabic: string;
  translationEn: string;
  /** e.g. "Bukhari 6306" — every virtue claim is attributed here. */
  source: string;
  virtueEn: string;
  /** Recommended count, or null for open/free recitation. */
  recommended: number | null;
  timingEn: string;
  timingAr: string;
  keywords: string;
}

export const DHIKRS: Dhikr[] = [
  // ── Istighfar & Taj al-Dhikr ──────────────────────────────────────────
  {
    id: "taj-al-dhikr",
    category: "istighfar",
    titleEn: "Sayyid al-Istighfar — Taj al-Dhikr",
    titleAr: "سيد الاستغفار — تاج الذكر",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    translationEn:
      "O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant, and I am upon Your covenant and promise as much as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me — for none forgives sins except You.",
    source: "Sahih al-Bukhari 6306",
    virtueEn:
      "The Prophet ﷺ called this the best form of seeking forgiveness (Sayyid al-Istighfar). Whoever says it with certainty in the morning and dies that day enters Paradise; likewise in the evening.",
    recommended: 1,
    timingEn: "Once in the morning, once in the evening",
    timingAr: "مرة صباحًا ومرة مساءً",
    keywords: "taj dhikr sayyid istighfar crown morning evening",
  },
  {
    id: "astaghfirullah-wa-atubu",
    category: "istighfar",
    titleEn: "Astaghfirullah wa Atubu Ilayh",
    titleAr: "أستغفر الله وأتوب إليه",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    translationEn: "I seek Allah's forgiveness and repent to Him.",
    source: "Sahih al-Bukhari 6307; Sahih Muslim 2702",
    virtueEn:
      "The Prophet ﷺ said: “By Allah, I seek forgiveness more than seventy times a day.” Frequent, sincere istighfar is the Sunnah pattern — not a fixed formula quota.",
    recommended: 100,
    timingEn: "Any time; 100 is a common daily habit",
    timingAr: "في أي وقت، و١٠٠ عادة يومية مشهورة",
    keywords: "istighfar repent forgiveness daily",
  },
  {
    id: "astaghfirullah-al-azim",
    category: "istighfar",
    titleEn: "Astaghfirullah al-'Azim",
    titleAr: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم",
    arabic:
      "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
    translationEn:
      "I seek forgiveness from Allah, the Most Great, besides whom there is no god, the Ever-Living, the Self-Subsisting, and I repent to Him.",
    source: "Abu Dawud 1517; al-Tirmidhi 3577",
    virtueEn:
      "Whoever says this, his sins are forgiven even if he had fled from battle (al-Tirmidhi described the report as hasan gharib).",
    recommended: 100,
    timingEn: "Any time",
    timingAr: "في أي وقت",
    keywords: "istighfar azim hayy qayyum forgiveness major sins",
  },
  {
    id: "hawqala",
    category: "istighfar",
    titleEn: "Hawqala — La Hawla wa La Quwwata illa Billah",
    titleAr: "لا حول ولا قوة إلا بالله",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    translationEn: "There is no power and no strength except by Allah.",
    source: "Sahih Muslim 2704; Sahih al-Bukhari 6409",
    virtueEn:
      "The Prophet ﷺ told Abu Musa al-Ash'ari: “Shall I tell you of a treasure from the treasures of Paradise? La hawla wa la quwwata illa billah.”",
    recommended: 100,
    timingEn: "Any time, especially in moments of difficulty",
    timingAr: "في أي وقت، وخاصة عند الشدة",
    keywords: "hawqala la hawla quwwata treasure paradise",
  },

  // ── Salawat ───────────────────────────────────────────────────────────
  {
    id: "salawat-ibrahimiyyah",
    category: "salawat",
    titleEn: "Al-Salawat al-Ibrahimiyyah",
    titleAr: "الصلاة الإبراهيمية",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
    translationEn:
      "O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim — You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim — You are Praiseworthy, Glorious.",
    source: "Sahih al-Bukhari 3370; Sahih Muslim 406",
    virtueEn:
      "The complete form taught by the Prophet ﷺ when the Companions asked how to send blessings upon him — the form used in the Tashahhud of prayer.",
    recommended: null,
    timingEn: "Any time; also recited in prayer",
    timingAr: "في أي وقت، وتُقال في الصلاة أيضًا",
    keywords: "ibrahimiyyah ibrahim tashahhud prayer complete salawat",
  },
  {
    id: "salat-al-fatih",
    category: "salawat",
    titleEn: "Salat al-Fatih",
    titleAr: "صلاة الفاتح",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، وَالْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، وَالْهَادِي إِلَى صِرَاطِكَ الْمُسْتَقِيمِ، وَعَلَى آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ",
    translationEn:
      "O Allah, bless our master Muhammad, the opener of what was closed, the seal of what preceded, the supporter of truth by truth, and the guide to Your straight path — and bless his family, according to his right and immense worth.",
    source: "Attributed to Muhammad al-Bakri (later formula); general virtue: Sahih Muslim 384",
    virtueEn:
      "A widely loved later formula. No sound, raised hadith establishes a specific virtue or count for this wording itself — its reward rests on the general, authentic virtue of sending blessings upon the Prophet ﷺ: “Whoever sends one blessing upon me, Allah sends ten upon him.” (Muslim 384)",
    recommended: null,
    timingEn: "Any time, with love and presence of heart",
    timingAr: "في أي وقت بحضور القلب",
    keywords: "fatih opener al-bakri sufism salawat",
  },
  {
    id: "salawat-short",
    category: "salawat",
    titleEn: "Short Salawat",
    titleAr: "الصلاة المختصرة على النبي ﷺ",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    translationEn: "O Allah, send blessings and peace upon our Prophet Muhammad.",
    source: "Sahih Muslim 384; Qur'an 33:56",
    virtueEn:
      "“Whoever sends one blessing upon me, Allah sends ten upon him, raises him ten degrees, writes ten good deeds and erases ten sins.” (Muslim 384) Allah and His angels send blessings upon the Prophet ﷺ (33:56).",
    recommended: 100,
    timingEn: "Any time; 100 is a common daily habit",
    timingAr: "في أي وقت",
    keywords: "short salawat blessings ten degrees friday",
  },

  // ── Rizq ──────────────────────────────────────────────────────────────
  {
    id: "rizq-verse",
    category: "rizq",
    titleEn: "Rizq is from Allah — Qur'an 11:6",
    titleAr: "الرزق من الله — هود ٦",
    arabic:
      "وَمَا مِنْ دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا وَيَعْلَمُ مُسْتَقَرَّهَا وَمُسْتَوْدَعَهَا ۚ كُلٌّ فِي كِتَابٍ مُبِينٍ",
    translationEn:
      "And there is no creature on earth but that upon Allah is its provision, and He knows its place of dwelling and place of storage. All is in a clear book.",
    source: "Qur'an 11:6 (Hud)",
    virtueEn:
      "A verse to steady the heart: provision is guaranteed by Allah and written in His Book — a reminder to work earnestly while trusting Him.",
    recommended: 1,
    timingEn: "Read and reflect on, any time",
    timingAr: "تُتلى وتُتدبر في أي وقت",
    keywords: "rizq provision hud verse guarantee trust work",
  },
  {
    id: "rizq-istighfar-nooh",
    category: "rizq",
    titleEn: "Istighfar and Provision — Nuh 71:10–12",
    titleAr: "الاستغفار والرزق — نوح ١٠–١٢",
    arabic:
      "فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُمْ مِدْرَارًا ۝ وَيُمْدِدْكُمْ بِأَمْوَالٍ وَبَنِينَ وَيَجْعَلْ لَكُمْ جَنَّاتٍ وَيَجْعَلْ لَكُمْ أَنْهَارًا",
    translationEn:
      "I said: ‘Seek forgiveness of your Lord; indeed He is ever Forgiving. He will send the sky upon you in a downpour, and give you increase in wealth and children, and provide for you gardens and rivers.’",
    source: "Qur'an 71:10–12 (Nuh)",
    virtueEn:
      "Nuh عليه السلام linked seeking forgiveness to rain, wealth and children by Allah's leave — the Qur'anic basis often cited for istighfar in seeking provision.",
    recommended: 100,
    timingEn: "Istighfar itself, any time (100 is a common habit)",
    timingAr: "الاستغفار في أي وقت",
    keywords: "nooh nuh rain wealth children istighfar provision forgiveness",
  },
  {
    id: "dua-halal-rizq",
    category: "rizq",
    titleEn: "Asking for Lawful Sufficiency",
    titleAr: "الدعاء بالكفاية الحلال",
    arabic:
      "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    translationEn: "O Allah, suffice me with Your halal over Your haram, and enrich me by Your favour over all besides You.",
    source: "Al-Tirmidhi 3563",
    virtueEn:
      "A Prophetic dua teaching contentment: sufficiency through the lawful, independence from people. Al-Tirmidhi graded it hasan.",
    recommended: 1,
    timingEn: "Any time, especially after obligatory prayer",
    timingAr: "في أي وقت، وخاصة بعد الصلاة",
    keywords: "halal haram sufficiency contentment debt poverty",
  },
  {
    id: "dua-against-poverty",
    category: "rizq",
    titleEn: "Refuge from Poverty",
    titleAr: "الاستعاذة من الفقر",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
    translationEn:
      "O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. None has the right to be worshipped but You.",
    source: "Abu Dawud 5090; al-Nasa'i 5516",
    virtueEn:
      "Abu Bakr رضي الله عنه reported that the Prophet ﷺ taught this wording to say three times in the morning and evening (in Abu Dawud's narration).",
    recommended: 3,
    timingEn: "Three times in the morning and evening",
    timingAr: "ثلاث مرات صباحًا ومساءً",
    keywords: "poverty kufr grave refuge morning evening zakat",
  },

  // ── Hamm / Distress ───────────────────────────────────────────────────
  {
    id: "dua-al-hamm",
    category: "hamm",
    titleEn: "Dua of Worry and Grief",
    titleAr: "دعاء الهم والحزن",
    arabic:
      "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
    translationEn:
      "O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from miserliness and cowardice, from the burden of debt, and from being overpowered by men.",
    source: "Sahih al-Bukhari 6369; Sahih Muslim 2706",
    virtueEn:
      "Among the Prophetic duas for relief, covering grief, debt and being overwhelmed — asked of Allah directly, with certainty in His relief.",
    recommended: 3,
    timingEn: "Morning and evening, and in times of worry",
    timingAr: "صباحًا ومساءً وعند الهم",
    keywords: "hamm grief worry sorrow debt laziness distress",
  },
  {
    id: "hasbi-allah",
    category: "hamm",
    titleEn: "Hasbi Allah — Allah Suffices Me",
    titleAr: "حسبي الله",
    arabic:
      "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    translationEn:
      "Allah is sufficient for me; there is no god but He. Upon Him I rely, and He is the Lord of the Mighty Throne.",
    source: "Abu Dawud 5081 (Qur'anic phrase: 9:129)",
    virtueEn:
      "Whoever says it seven times in the morning and seven in the evening, Allah will suffice him in what concerns him of this world and the Hereafter (Abu Dawud 5081).",
    recommended: 7,
    timingEn: "Seven times morning and evening",
    timingAr: "سبع مرات صباحًا ومساءً",
    keywords: "hasbi allah suffices trust tawakkul seven morning evening anxiety",
  },
  {
    id: "hasbunallah-wakeel",
    category: "hamm",
    titleEn: "Hasbunallah wa Ni'mal Wakeel",
    titleAr: "حسبنا الله ونعم الوكيل",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    translationEn: "Allah is sufficient for us, and He is the best Disposer of affairs.",
    source: "Qur'an 3:173; Sahih al-Bukhari 4563",
    virtueEn:
      "Said by the believers when threatened: “Allah is sufficient for us…” — so they returned with favour and bounty from Allah, untouched by harm (3:173–174). Ibrahim عليه السلام said it when cast into the fire (Bukhari).",
    recommended: 7,
    timingEn: "In hardship, fear, or any time",
    timingAr: "عند الشدة والخوف أو في أي وقت",
    keywords: "hasbunallah wakeel threat fear ibrahim trust hardship",
  },
  {
    id: "ya-hayyu-ya-qayyum",
    category: "hamm",
    titleEn: "Ya Hayyu Ya Qayyum",
    titleAr: "يا حي يا قيوم برحمتك أستغيث",
    arabic:
      "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    translationEn:
      "O Ever-Living, O Self-Subsisting, by Your mercy I seek help. Set right all my affairs, and do not leave me to myself for the blink of an eye.",
    source: "Al-Nasa'i; al-Hakim (al-Tirmidhi 3524 for its meaning)",
    virtueEn:
      "The Prophet ﷺ taught this to Fatimah رضي الله عنها to say in the morning and evening — entrusting every affair to Allah's mercy.",
    recommended: 3,
    timingEn: "Morning and evening",
    timingAr: "صباحًا ومساءً",
    keywords: "hayy qayyum mercy help fatimah morning evening affairs",
  },
  {
    id: "dua-yunus",
    category: "hamm",
    titleEn: "Dua of Yunus (Dhikr al-Karb)",
    titleAr: "دعاء ذي النون — دعوة الكرب",
    arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    translationEn: "There is no god but You; glory be to You. Indeed, I was among the wrongdoers.",
    source: "Qur'an 21:87; al-Tirmidhi 3505",
    virtueEn:
      "The dua Yunus عليه السلام made inside the whale. The Prophet ﷺ said no Muslim calls with it in any matter except that Allah responds to him. (Al-Tirmidhi graded it hasan sahih.)",
    recommended: 1,
    timingEn: "In distress, and any time",
    timingAr: "عند الكرب وفي أي وقت",
    keywords: "yunus whale karb distress anxiety prayer relief",
  },
  {
    id: "inna-lillahi-dua",
    category: "hamm",
    titleEn: "Inna Lillahi… & Reward for Calamity",
    titleAr: "إنا لله وإنا إليه راجعون",
    arabic:
      "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ تُؤْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    translationEn:
      "Indeed we belong to Allah, and indeed to Him we return. O Allah, reward me in my calamity and replace it for me with something better.",
    source: "Sahih Muslim 918",
    virtueEn:
      "The Prophet ﷺ said no Muslim struck by a calamity says what Allah commanded — including asking for better replacement — except Allah replaces it with something better.",
    recommended: 1,
    timingEn: "When struck by difficulty or loss",
    timingAr: "عند المصيبة والابتلاء",
    keywords: "calamity loss death sabr patience replacement musibah",
  },

  // ── Taysir / Ease in worship ──────────────────────────────────────────
  {
    id: "allahumma-la-sahla",
    category: "taysir",
    titleEn: "Allahumma La Sahla — Ease",
    titleAr: "دعاء التيسير",
    arabic:
      "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا",
    translationEn:
      "O Allah, there is no ease except that which You make easy, and You make grief easy if You wish.",
    source: "Sahih Ibn Hibban 974",
    virtueEn:
      "A Prophetic dua for ease in difficult tasks — a reminder that ease comes from Allah, sought while doing one's best.",
    recommended: 3,
    timingEn: "Before difficult tasks, study, work or worship",
    timingAr: "قبل المهام الصعبة والعبادة",
    keywords: "ease difficult sahla task exam work study",
  },
  {
    id: "rabbi-ishrah-li-sadri",
    category: "taysir",
    titleEn: "Rabbi Ishrah Li Sadri — Musa's Dua",
    titleAr: "دعاء موسى عليه السلام",
    arabic:
      "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي",
    translationEn:
      "My Lord, expand for me my chest, ease for me my task, and untie a knot from my tongue, that they may understand my speech.",
    source: "Qur'an 20:25–28 (Ta-Ha)",
    virtueEn:
      "Musa's sincere dua before a daunting task, taught in the Qur'an — clarity of heart, ease of task, and clear speech.",
    recommended: 3,
    timingEn: "Before speaking, teaching, praying or any task",
    timingAr: "قبل الكلام والتعليم وأي مهمة",
    keywords: "musa moses speak teach clarity chest task ease tongue",
  },
  {
    id: "allahumma-inni-ala-dhikrika",
    category: "taysir",
    titleEn: "Help on Your Remembrance",
    titleAr: "اللهم أعني على ذكرك",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    translationEn: "O Allah, help me upon Your remembrance, Your gratitude, and excellent worship of You.",
    source: "Abu Dawud 1522; al-Nasa'i 1303",
    virtueEn:
      "The Prophet ﷺ took Mu'adh's hand and told him: “By Allah, I love you — do not neglect to say this after every prayer.”",
    recommended: 1,
    timingEn: "After every obligatory prayer",
    timingAr: "بعد كل صلاة مفروضة",
    keywords: "muadh help remembrance gratitude excellent worship after prayer",
  },
  {
    id: "ya-muqallibal-qulub",
    category: "taysir",
    titleEn: "Ya Muqallibal Qulub — Firmness of Heart",
    titleAr: "يا مقلب القلوب ثبت قلبي على دينك",
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    translationEn: "O Turner of hearts, keep my heart firm upon Your religion.",
    source: "Al-Tirmidhi 3522; Abu Dawud 1526",
    virtueEn:
      "Anas رضي الله عنه said the most frequent dua of the Prophet ﷺ was seeking firmness of heart upon the religion.",
    recommended: 3,
    timingEn: "Any time, especially in sujud",
    timingAr: "في أي وقت وخاصة في السجود",
    keywords: "firm heart steadfast religion qulub sujud",
  },
  {
    id: "la-ilaha-illallah-wahdahu",
    category: "taysir",
    titleEn: "La Ilaha Illallah Wahdahu — 100×",
    titleAr: "لا إله إلا الله وحده لا شريك له",
    arabic:
      "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    translationEn:
      "There is no god but Allah alone, without partner. His is the dominion and His is the praise, and He is over all things competent.",
    source: "Sahih al-Bukhari 3293; Sahih Muslim 2691",
    virtueEn:
      "Whoever says it 100 times in a day has the reward of freeing ten slaves, 100 good deeds written, 100 sins erased, and protection from Shaytan that day until evening.",
    recommended: 100,
    timingEn: "100 times in the morning",
    timingAr: "١٠٠ مرة صباحًا",
    keywords: "tahlil 100 slaves protection shaytan morning kingdom praise",
  },

  // ── Essential Awrad ───────────────────────────────────────────────────
  {
    id: "al-fatihah",
    category: "awrad",
    titleEn: "Surah Al-Fatihah",
    titleAr: "سورة الفاتحة",
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعُودُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾",
    translationEn:
      "In the name of Allah, the Most Gracious, the Most Merciful. All praise is for Allah, Lord of the worlds… You alone we worship, and You alone we ask for help. Guide us along the Straight Path — the path of those You have blessed…",
    source: "Qur'an 1; Sahih Muslim 395 (‘essence of the Qur'an’)",
    virtueEn:
      "The greatest surah of the Qur'an and a pillar of every rak'ah of prayer — praise, worship and asking Allah for guidance in seven verses.",
    recommended: 1,
    timingEn: "In every prayer, and any time",
    timingAr: "في كل صلاة وفي أي وقت",
    keywords: "fatihah opening prayer rakah guidance worship",
  },
  {
    id: "ayat-al-kursi",
    category: "awrad",
    titleEn: "Ayat al-Kursi",
    titleAr: "آية الكرسي",
    arabic:
      "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    translationEn:
      "Allah — there is no god but He, the Ever-Living, the Self-Subsisting. Neither drowsiness nor sleep overtakes Him… His Kursi extends over the heavens and the earth, and preserving them does not tire Him. He is the Most High, the Most Great.",
    source: "Qur'an 2:255; Sahih al-Bukhari 2311",
    virtueEn:
      "The Prophet ﷺ confirmed to Abu Hurayrah that whoever recites it at night has a guardian from Allah over him, and no devil approaches him until morning.",
    recommended: 1,
    timingEn: "After prayer, before sleep, morning & evening",
    timingAr: "بعد الصلاة وعند النوم وصباحًا ومساءً",
    keywords: "kursi protection night sleep guardian throne 255",
  },
  {
    id: "al-ikhlas",
    category: "awrad",
    titleEn: "Surah Al-Ikhlas",
    titleAr: "سورة الإخلاص",
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ قُلْ هُوَ اللَّهُ أَحَدٌ ﴿٢﴾ اللَّهُ الصَّمَدُ ﴿٣﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٤﴾ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ﴿٥﴾",
    translationEn:
      "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, and there is none like Him.",
    source: "Qur'an 112; Sahih al-Bukhari 5015 (equal to a third of the Qur'an)",
    virtueEn:
      "The Prophet ﷺ said it is equivalent to a third of the Qur'an; recited three times with al-Falaq and an-Nas in the morning and evening, they suffice against everything.",
    recommended: 3,
    timingEn: "Three times morning and evening",
    timingAr: "ثلاث مرات صباحًا ومساءً",
    keywords: "ikhlas oneness third morning evening protection",
  },
  {
    id: "al-muawwidhatan",
    category: "awrad",
    titleEn: "Al-Falaq & An-Nas (Mu'awwidhatan)",
    titleAr: "المعوذتان — الفلق والناس",
    arabic:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ۝ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
    translationEn:
      "Say: I seek refuge in the Lord of daybreak, from the evil of what He created, from the evil of darkness when it settles, from the evil of blowers in knots, and from the evil of an envier when he envies. Say: I seek refuge in the Lord of mankind, King of mankind, God of mankind, from the evil of the retreating whisperer…",
    source: "Qur'an 113–114; Abu Dawud 5082; al-Tirmidhi 3575",
    virtueEn:
      "“Recite the Mu'awwidhatan in the morning and evening three times; they will suffice you against everything.” The Prophet ﷺ took refuge with them before sleep.",
    recommended: 3,
    timingEn: "Three times morning and evening; before sleep",
    timingAr: "ثلاث مرات صباحًا ومساءً وعند النوم",
    keywords: "falaq nas muawwidhat refuge envy whisperer protection sleep",
  },
  {
    id: "last-verses-baqarah",
    category: "awrad",
    titleEn: "Last Two Verses of Al-Baqarah",
    titleAr: "آخر آيتين من سورة البقرة",
    arabic:
      "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ﴿٢٨٥﴾ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ ﴿٢٨٦﴾",
    translationEn:
      "The Messenger believes in what was revealed to him from his Lord, and so do the believers… ‘Our Lord, do not impose blame upon us if we forget or err…’ Allah does not burden a soul beyond its capacity… You are our Protector, so help us against the disbelieving people.",
    source: "Qur'an 2:285–286; Sahih al-Bukhari 5009",
    virtueEn:
      "“Whoever recites the last two verses of Surah al-Baqarah at night, they will suffice him.” (agreed upon in meaning)",
    recommended: 1,
    timingEn: "At night before sleep",
    timingAr: "ليلًا قبل النوم",
    keywords: "baqarah last verses night suffice amanar rasul 286",
  },
  {
    id: "subhanallah-wa-bihamdihi",
    category: "awrad",
    titleEn: "Subhanallahi wa Bihamdihi — 100×",
    titleAr: "سبحان الله وبحمده",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    translationEn: "Glory and praise be to Allah.",
    source: "Sahih al-Bukhari 6405; Sahih Muslim 2691",
    virtueEn:
      "Whoever says “Subhanallahi wa bihamdihi” 100 times in a day, his sins are wiped away even if like the foam of the sea. It is also, with Subhanallah al-'Azim, a phrase light on the tongue and heavy on the Scale. (Bukhari 6682, Muslim 2694)",
    recommended: 100,
    timingEn: "100 times in the morning",
    timingAr: "١٠٠ مرة صباحًا",
    keywords: "subhanallah bihamdihi tasbih 100 foam sea sins scale",
  },
];

export const categoryById = (id: CategoryId): Category =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const dhikrById = (id: string): Dhikr =>
  DHIKRS.find((d) => d.id === id) ?? DHIKRS[0];

/** Normalise Arabic for search: strip diacritics/tatweel, unify letterforms. */
export function normalise(s: string): string {
  return s
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/ـ/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase()
    .trim();
}

export function matchesQuery(d: Dhikr, q: string): boolean {
  const query = normalise(q);
  if (!query) return true;
  const hay = normalise(
    [d.titleEn, d.titleAr, d.arabic, d.translationEn, d.virtueEn, d.keywords, d.source]
      .join(" "),
  );
  return query.split(/\s+/).every((w) => hay.includes(w));
}
