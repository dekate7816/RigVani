import fs from 'fs';

const htmlFile = fs.readFileSync('file', 'utf-8');

// Extract the MANTRAS array from the HTML file
const startIndex = htmlFile.indexOf('const MANTRAS=[');
const endIndex = htmlFile.indexOf('];', startIndex);

if (startIndex === -1 || endIndex === -1) {
  console.error("Could not find MANTRAS in 'file'");
  process.exit(1);
}

const mantrasStr = htmlFile.slice(startIndex + 14, endIndex + 1);

// We need to parse it carefully. Since it's valid JS (not pure JSON), we can use eval.
let extractedMantras = [];
try {
  extractedMantras = eval('(' + mantrasStr + ')');
} catch (e) {
  console.error("Error evaluating extracted mantras:", e);
  process.exit(1);
}

// Ensure there are 8
console.log(`Extracted ${extractedMantras.length} mantras from 'file'.`);

// New Mantras
const newMantras = [
  {
    id: "vakratunda",
    title: "Vakratunda Mahakaya",
    titleHi: "वक्रतुण्ड महाकाय",
    category: "wisdom",
    icon: "🐘",
    source: "Ganesha Purana",
    sourceHi: "गणेश पुराण",
    deity: "Lord Ganesha",
    deityHi: "भगवान गणेश",
    difficulty: "beginner",
    bestTime: "Before starting any new work",
    bestTimeHi: "किसी भी नए कार्य से पहले",
    reps: 1,
    benefits: ["Removing obstacles", "Success", "Focus", "Auspicious beginnings"],
    benefitsHi: ["बाधा निवारण", "सफलता", "एकाग्रता", "शुभ शुरुआत"],
    tags: ["ganesha", "beginnings", "success", "obstacles"],
    sanskrit: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    trans: "Vakratuṇḍa Mahākāya Sūryakoṭi Samaprabha\nNirvighnaṃ Kuru Me Deva Sarvakāryeṣu Sarvadā",
    meaningSimple: "O Lord Ganesha, of curved trunk, large body, and with the brilliance of a million suns, please make all my works free of obstacles, always.",
    meaningSimpleHi: "हे टेढ़ी सूँड और विशाल शरीर वाले, जो करोड़ों सूर्यों के समान प्रकाशमान हैं, कृपया मेरे सभी कार्यों को सदैव निर्विघ्न पूरा कर दीजिए।",
    meaningDeep: "Ganesha represents the intellect that removes obstacles. The 'curved trunk' symbolizes adaptability and navigating around problems. The 'large body' represents the cosmos. This mantra is a psychological anchor used before starting any endeavor to clear the mind of self-doubt and anxiety, ensuring a focused and positive state of flow.",
    words: [
      { s: "वक्रतुण्ड", r: "Vakratunda", m: "Curved trunk", mHi: "टेढ़ी सूँड वाले" },
      { s: "महाकाय", r: "Mahakaya", m: "Large body", mHi: "विशाल शरीर वाले" },
      { s: "सूर्यकोटि", r: "Suryakoti", m: "Millions of suns", mHi: "करोड़ों सूर्य" },
      { s: "समप्रभ", r: "Samaprabha", m: "Equal in brilliance", mHi: "समान प्रकाशमान" },
      { s: "निर्विघ्नं", r: "Nirvighnam", m: "Free from obstacles", mHi: "बाधा रहित" },
      { s: "कुरु", r: "Kuru", m: "Make/Do", mHi: "कर दीजिए" },
      { s: "मे देव", r: "Me Deva", m: "My Lord", mHi: "हे देव" },
      { s: "सर्वकार्येषु", r: "Sarvakaryeshu", m: "In all works", mHi: "सभी कार्यों में" },
      { s: "सर्वदा", r: "Sarvada", m: "Always", mHi: "सदैव" }
    ]
  },
  {
    id: "guru-vandana",
    title: "Guru Brahma Guru Vishnu",
    titleHi: "गुरु ब्रह्मा गुरु विष्णु",
    category: "wisdom",
    icon: "🕉️",
    source: "Guru Gita (Skanda Purana)",
    sourceHi: "गुरु गीता",
    deity: "The Guru",
    deityHi: "गुरु",
    difficulty: "beginner",
    bestTime: "Morning, before studying",
    bestTimeHi: "प्रातः, अध्ययन से पहले",
    reps: 1,
    benefits: ["Respect for teachers", "Receptivity to knowledge", "Humility"],
    benefitsHi: ["शिक्षकों के सम्मान", "ज्ञान ग्रहणशीलता", "विनम्रता"],
    tags: ["guru", "wisdom", "learning", "gratitude"],
    sanskrit: "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः ।\nगुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ॥",
    trans: "Gururbrahmā Gururviṣṇuḥ Gururdevo Maheśvaraḥ\nGuruḥ Sākṣāt Parabrahma Tasmai Śrīgurave Namaḥ",
    meaningSimple: "The Guru is Brahma (creator), Vishnu (preserver), and Shiva (destroyer). The Guru is the supreme absolute. Salutations to that revered Guru.",
    meaningSimpleHi: "गुरु ही ब्रह्मा, विष्णु और महेश हैं। गुरु ही साक्षात परब्रह्म हैं। ऐसे श्री गुरु को नमस्कार है।",
    meaningDeep: "This profound shloka elevates the teacher to the level of the divine trinity. It teaches that true knowledge creates (Brahma), sustains (Vishnu), and destroys ignorance (Shiva). Psychologically, honoring a teacher cultivates 'epistemic humility' and makes the mind highly receptive to learning, stripping away ego barriers.",
    words: [
      { s: "गुरुः", r: "Guruḥ", m: "Teacher", mHi: "शिक्षक" },
      { s: "ब्रह्मा", r: "Brahmā", m: "Creator", mHi: "सृष्टिकर्ता" },
      { s: "विष्णुः", r: "Viṣṇuḥ", m: "Preserver", mHi: "पालनकर्ता" },
      { s: "महेश्वरः", r: "Maheśvaraḥ", m: "Lord Shiva", mHi: "भगवान शिव" },
      { s: "साक्षात्", r: "Sākṣāt", m: "Directly", mHi: "साक्षात" },
      { s: "परब्रह्म", r: "Parabrahma", m: "Supreme Reality", mHi: "परम सत्य" },
      { s: "नमः", r: "Namaḥ", m: "Salutations", mHi: "नमन" }
    ]
  },
  {
    id: "saraswati",
    title: "Saraswati Vandana",
    titleHi: "सरस्वती वंदना",
    category: "wisdom",
    icon: "📖",
    source: "Traditional",
    sourceHi: "पारंपरिक",
    deity: "Goddess Saraswati",
    deityHi: "देवी सरस्वती",
    difficulty: "intermediate",
    bestTime: "Morning, before study",
    bestTimeHi: "अध्ययन से पहले",
    reps: 1,
    benefits: ["Intellectual growth", "Creativity", "Memory", "Speech clarity"],
    benefitsHi: ["बौद्धिक विकास", "रचनात्मकता", "स्मृति", "वाणी की स्पष्टता"],
    tags: ["saraswati", "learning", "knowledge", "arts"],
    sanskrit: "या कुन्देन्दु-तुषार-हार-धवला या शुभ्र-वस्त्रावृता\nया वीणा-वर-दण्ड-मण्डित-करा या श्वेत-पद्मासना।\nया ब्रह्माच्युत-शङ्कर-प्रभृतिभिर्-देवैः सदा वन्दिता\nसा मां पातु सरस्वती भगवती निःशेष-जाड्यापहा॥",
    trans: "Yā Kundendu-Tuṣāra-Hāra-Dhavalā Yā Śubhra-Vastrāvṛtā\nYā Vīṇā-Vara-Daṇḍa-Maṇḍita-Karā Yā Śveta-Padmāsanā.\nYā Brahmācyuta-Śaṅkara-Prabhṛtibhir-Devaiḥ Sadā Vanditā\nSā Māṃ Pātu Sarasvatī Bhagavatī Niḥśeṣa-Jāḍyāpahā.",
    meaningSimple: "May Goddess Saraswati, who is fair like the jasmine flower, the moon, or snow, who holds a Veena, sits on a white lotus, and is adored by all gods, protect me and remove all my ignorance.",
    meaningSimpleHi: "जो कुंद फूल, चंद्रमा और बर्फ जैसी श्वेत हैं, जो वीणा धारण करती हैं, जिनकी सभी देवता वंदना करते हैं, वे भगवती सरस्वती मेरी अज्ञानता को दूर करें।",
    meaningDeep: "Saraswati is the archetype of pure knowledge and arts. Her white color (Dhavala) symbolizes the purity of absolute truth. The removal of 'Jadya' (lethargy/ignorance) is the ultimate goal of learning. Immersing the mind in this visual imagery before studying primes the brain's creative centers and focuses attention.",
    words: [
      { s: "कुन्देन्दु", r: "Kundendu", m: "Jasmine and Moon", mHi: "कुंद फूल और चंद्रमा" },
      { s: "धवला", r: "Dhavalā", m: "White", mHi: "श्वेत" },
      { s: "वीणा", r: "Vīṇā", m: "Veena", mHi: "वीणा" },
      { s: "पद्मासना", r: "Padmāsanā", m: "Seated on lotus", mHi: "कमल पर आसीन" },
      { s: "वन्दिता", r: "Vanditā", m: "Worshipped", mHi: "पूजित" },
      { s: "जाड्यापहा", r: "Jāḍyāpahā", m: "Remover of ignorance", mHi: "अज्ञानता दूर करने वाली" }
    ]
  },
  {
    id: "sarva-mangala",
    title: "Sarva Mangala Mangalye",
    titleHi: "सर्वमङ्गलमाङ्गल्ये",
    category: "devotion",
    icon: "🌺",
    source: "Devi Mahatmyam",
    sourceHi: "देवी माहात्म्यम्",
    deity: "Goddess Durga",
    deityHi: "देवी दुर्गा",
    difficulty: "beginner",
    bestTime: "Morning",
    bestTimeHi: "प्रातः",
    reps: 3,
    benefits: ["Overall well-being", "Protection", "Fulfillment of desires"],
    benefitsHi: ["समग्र कल्याण", "सुरक्षा", "मनोकामना पूर्ति"],
    tags: ["durga", "protection", "auspiciousness", "shakti"],
    sanskrit: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥",
    trans: "Sarvamaṅgalamāṅgalye Śive Sarvārthasādhike\nŚaraṇye Tryambake Gauri Nārāyaṇi Namo'stu Te",
    meaningSimple: "To the most auspicious of all that is auspicious, the fulfiller of all objectives, the refuge, the three-eyed Gauri, O Narayani, salutations to you.",
    meaningSimpleHi: "हे नारायणी! जो सभी मंगलों में सबसे शुभ हैं, जो सभी सिद्धियों को देने वाली हैं और जो शरण देने वाली हैं, आपको नमन है।",
    meaningDeep: "This mantra invokes the Divine Mother as the ultimate source of all good things (Mangala). It represents a deep psychological surrender to the protective and nurturing aspects of the universe (Shakti). Feeling protected and nurtured is fundamental to emotional security and stress resilience.",
    words: [
      { s: "सर्वमङ्गल", r: "Sarvamaṅgala", m: "Most auspicious", mHi: "सभी मंगलों में शुभ" },
      { s: "शिवे", r: "Śive", m: "Auspicious one", mHi: "कल्याणकारी" },
      { s: "सर्वार्थसाधिके", r: "Sarvārthasādhike", m: "Fulfiller of all goals", mHi: "उद्देश्य पूरे करने वाली" },
      { s: "शरण्ये", r: "Śaraṇye", m: "Refuge", mHi: "शरण देने वाली" },
      { s: "नमोऽस्तु ते", r: "Namo'stu Te", m: "Salutations to you", mHi: "आपको नमन" }
    ]
  },
  {
    id: "gita-2-47",
    title: "Karmanye Vadhikaraste",
    titleHi: "कर्मण्येवाधिकारस्ते",
    category: "wisdom",
    icon: "🏹",
    source: "Bhagavad Gita 2.47",
    sourceHi: "भगवद् गीता २.४७",
    deity: "Lord Krishna",
    deityHi: "भगवान कृष्ण",
    difficulty: "intermediate",
    bestTime: "Before starting work or when feeling anxious about results",
    bestTimeHi: "कार्य शुरू करने से पहले या परिणाम की चिंता होने पर",
    reps: 1,
    benefits: ["Detachment from results", "Focus on action", "Stress relief", "Duty"],
    benefitsHi: ["परिणामों से विरक्ति", "कर्म पर ध्यान", "तनाव से मुक्ति", "कर्तव्य"],
    tags: ["gita", "karma", "action", "duty", "krishna"],
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
    trans: "Karmaṇyevādhikāraste Mā Phaleṣu Kadācana\nMā Karmaphalaheturbhūrmā Te Saṅgo'stvakarmaṇi",
    meaningSimple: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.",
    meaningSimpleHi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। स्वयं को कर्मों के फलों का कारण मत मानो, और कर्म न करने में भी तुम्हारी आसक्ति न हो।",
    meaningDeep: "This is the core philosophy of Karma Yoga. By detaching from the outcome, you free yourself from anxiety and expectations. Psychologically, it allows for 'flow state'—complete immersion in the process rather than agonizing over the future reward.",
    words: [
      { s: "कर्मणि एव", r: "Karmaṇi eva", m: "In duty only", mHi: "केवल कर्म में" },
      { s: "अधिकारः ते", r: "Adhikāraḥ te", m: "Your right", mHi: "तुम्हारा अधिकार" },
      { s: "मा फलेषु", r: "Mā phaleṣu", m: "Never in the fruits", mHi: "फलों में कभी नहीं" },
      { s: "कदाचन", r: "Kadācana", m: "At any time", mHi: "किसी भी समय" },
      { s: "मा कर्मफलहेतुः", r: "Mā karmaphalahetuḥ", m: "Do not be the cause of the fruit", mHi: "कर्म फल का कारण मत बनो" },
      { s: "मा ते सङ्गः", r: "Mā te saṅgaḥ", m: "Let there be no attachment", mHi: "तुम्हारी आसक्ति न हो" },
      { s: "अकर्मणि", r: "Akarmaṇi", m: "In inaction", mHi: "कर्म न करने में" }
    ]
  },
  {
    id: "gita-4-7",
    title: "Yada Yada Hi Dharmasya",
    titleHi: "यदा यदा हि धर्मस्य",
    category: "courage",
    icon: "🪷",
    source: "Bhagavad Gita 4.7",
    sourceHi: "भगवद् गीता ४.७",
    deity: "Lord Krishna",
    deityHi: "भगवान कृष्ण",
    difficulty: "beginner",
    bestTime: "When feeling hopeless or observing injustice",
    bestTimeHi: "निराशा के समय या अन्याय देखने पर",
    reps: 1,
    benefits: ["Hope", "Faith in divine justice", "Courage", "Protection"],
    benefitsHi: ["आशा", "ईश्वरीय न्याय में विश्वास", "साहस", "सुरक्षा"],
    tags: ["gita", "dharma", "krishna", "protection", "hope"],
    sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
    trans: "Yadā yadā hi dharmasya glānirbhavati bhārata\nAbhyutthānamadharmasya tadātmānaṃ sṛjāmyaham",
    meaningSimple: "Whenever and wherever there is a decline in religious practice, O descendant of Bharata, and a predominant rise of irreligion—at that time I descend Myself.",
    meaningSimpleHi: "हे भरतवंशी! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं की रचना करता हूँ (अवतार लेता हूँ)।",
    meaningDeep: "This verse provides ultimate reassurance. It establishes the concept of the Avatar—the divine intervening in the material world to restore balance. In times of extreme personal or societal chaos, reciting this reminds us that a balancing force always exists in the universe.",
    words: [
      { s: "यदा यदा", r: "Yadā yadā", m: "Whenever", mHi: "जब-जब" },
      { s: "हि", r: "Hi", m: "Certainly", mHi: "निश्चित रूप से" },
      { s: "धर्मस्य", r: "Dharmasya", m: "Of dharma/religion", mHi: "धर्म की" },
      { s: "ग्लानिः भवति", r: "Glāniḥ bhavati", m: "Decline occurs", mHi: "हानि होती है" },
      { s: "अभ्युत्थानम्", r: "Abhyutthānam", m: "Rise", mHi: "वृद्धि" },
      { s: "अधर्मस्य", r: "Adharmasya", m: "Of irreligion", mHi: "अधर्म की" },
      { s: "तदा आत्मानं", r: "Tadā ātmānaṃ", m: "Then myself", mHi: "तब स्वयं को" },
      { s: "सृजामि अहम्", r: "Sṛjāmi aham", m: "I manifest", mHi: "मैं प्रकट करता हूँ" }
    ]
  },
  {
    id: "hare-krishna",
    title: "Hare Krishna Maha Mantra",
    titleHi: "हरे कृष्ण महामंत्र",
    category: "devotion",
    icon: "🪈",
    source: "Kalisantarana Upanishad",
    sourceHi: "कलिसंतरण उपनिषद्",
    deity: "Lord Krishna & Radha",
    deityHi: "भगवान कृष्ण और राधा",
    difficulty: "beginner",
    bestTime: "Anytime, especially during spiritual practice",
    bestTimeHi: "किसी भी समय, विशेष रूप से आध्यात्मिक अभ्यास के दौरान",
    reps: 108,
    benefits: ["Divine love", "Purification of heart", "Joy", "Liberation"],
    benefitsHi: ["दिव्य प्रेम", "हृदय का शुद्धिकरण", "आनंद", "मुक्ति"],
    tags: ["krishna", "bhakti", "love", "liberation"],
    sanskrit: "हरे कृष्ण हरे कृष्ण\nकृष्ण कृष्ण हरे हरे\nहरे राम हरे राम\nराम राम हरे हरे",
    trans: "Hare Kṛṣṇa Hare Kṛṣṇa\nKṛṣṇa Kṛṣṇa Hare Hare\nHare Rāma Hare Rāma\nRāma Rāma Hare Hare",
    meaningSimple: "O Lord Krishna and Lord Rama, please engage me in Your loving service. This mantra invokes divine energy and purifies the consciousness.",
    meaningSimpleHi: "हे भगवान कृष्ण और भगवान राम, कृपया मुझे अपनी भक्ति में लगा लीजिए। यह मंत्र दिव्य ऊर्जा को आमंत्रित करता है।",
    meaningDeep: "The Hare Krishna mantra is known as the Maha Mantra (great mantra) for the age of Kali. 'Hare' refers to the divine feminine energy (Radha), while 'Krishna' and 'Rama' represent the masculine divine. This mantra works at the vibrational level to cleanse the heart of material desires and awaken divine love. It's a call for the soul to return to its original spiritual home.",
    words: [
      { s: "हरे", r: "Hare", m: "Divine energy / Radha", mHi: "दिव्य ऊर्जा / राधा" },
      { s: "कृष्ण", r: "Kṛṣṇa", m: "All-attractive one", mHi: "सर्व आकर्षक" },
      { s: "राम", r: "Rāma", m: "Source of pleasure", mHi: "आनंद का स्रोत" }
    ]
  },
  {
    id: "ram-mantra",
    title: "Jai Ram Ram Ram",
    titleHi: "जय राम राम राम",
    category: "devotion",
    icon: "🏹",
    source: "Traditional",
    sourceHi: "पारंपरिक",
    deity: "Lord Rama",
    deityHi: "भगवान राम",
    difficulty: "beginner",
    bestTime: "Morning, Evening",
    bestTimeHi: "प्रातः, सायं",
    reps: 108,
    benefits: ["Courage", "Righteousness", "Protection", "Inner strength"],
    benefitsHi: ["साहस", "धर्म", "सुरक्षा", "आंतरिक शक्ति"],
    tags: ["rama", "courage", "dharma", "protection"],
    sanskrit: "जय राम राम राम",
    trans: "Jai Rāma Rāma Rāma",
    meaningSimple: "Victory to Lord Rama, the embodiment of dharma (righteousness). Chanting His name brings courage and moral strength.",
    meaningSimpleHi: "भगवान राम की जय, जो धर्म के प्रतीक हैं। उनका नाम जपने से साहस और नैतिक शक्ति मिलती है।",
    meaningDeep: "Rama represents the ideal human being — perfect in duty, honor, and compassion. The repetition of 'Ram' is believed to be the most powerful name in the Kali Yuga. This mantra cultivates the qualities of integrity, perseverance, and selfless service. Psychologically, it strengthens the superego and moral compass.",
    words: [
      { s: "जय", r: "Jai", m: "Victory / glory", mHi: "जय / विजय" },
      { s: "राम", r: "Rāma", m: "Lord Rama / pleasing", mHi: "भगवान राम" }
    ]
  },
  {
    id: "durga-mantra",
    title: "Om Dum Durgayei Namaha",
    titleHi: "ॐ दुं दुर्गायै नमः",
    category: "devotion",
    icon: "🔥",
    source: "Traditional",
    sourceHi: "पारंपरिक",
    deity: "Goddess Durga",
    deityHi: "देवी दुर्गा",
    difficulty: "intermediate",
    bestTime: "During challenges, Navratri",
    bestTimeHi: "चुनौतियों के दौरान, नवरात्रि",
    reps: 108,
    benefits: ["Protection from evil", "Overcoming obstacles", "Inner strength", "Victory"],
    benefitsHi: ["बुराई से सुरक्षा", "बाधाओं को पार करना", "आंतरिक शक्ति", "विजय"],
    tags: ["durga", "protection", "strength", "shakti"],
    sanskrit: "ॐ दुं दुर्गायै नमः",
    trans: "Om Duṃ Durgāyai Namaḥ",
    meaningSimple: "Salutations to Goddess Durga, the invincible one who destroys all evil and protects her devotees.",
    meaningSimpleHi: "देवी दुर्गा को नमन, जो अजेय हैं और सभी बुराई को नष्ट करती हैं।",
    meaningDeep: "Durga means 'the invincible one' — she is the fierce aspect of the Divine Mother who destroys negativity and protects the righteous. The seed syllable 'Dum' contains the energy of transformation. This mantra is chanted when facing external threats or internal demons (fear, anger, doubt). It invokes the warrior archetype within.",
    words: [
      { s: "ॐ", r: "Om", m: "Primordial sound", mHi: "प्रारंभिक ध्वनि" },
      { s: "दुं", r: "Duṃ", m: "Seed syllable for Durga", mHi: "दुर्गा की बीज अक्षर" },
      { s: "दुर्गायै", r: "Durgāyai", m: "To Durga", mHi: "दुर्गा को" },
      { s: "नमः", r: "Namaḥ", m: "Salutations", mHi: "नमन" }
    ]
  },
  {
    id: "lakshmi-mantra",
    title: "Om Shreem Maha Lakshmayei Namaha",
    titleHi: "ॐ श्रीं महा लक्ष्म्यै नमः",
    category: "devotion",
    icon: "🪷",
    source: "Traditional",
    sourceHi: "पारंपरिक",
    deity: "Goddess Lakshmi",
    deityHi: "देवी लक्ष्मी",
    difficulty: "beginner",
    bestTime: "Morning, Friday, Diwali",
    bestTimeHi: "प्रातः, शुक्रवार, दीपावली",
    reps: 108,
    benefits: ["Prosperity", "Abundance", "Good fortune", "Inner wealth"],
    benefitsHi: ["समृद्धि", "प्रचुरता", "सौभाग्य", "आंतरिक संपदा"],
    tags: ["lakshmi", "prosperity", "abundance", "wealth"],
    sanskrit: "ॐ श्रीं महा लक्ष्म्यै नमः",
    trans: "Om Śrīṃ Mahā Lakṣmyai Namaḥ",
    meaningSimple: "Salutations to Goddess Lakshmi, the bestower of wealth, prosperity, and spiritual abundance.",
    meaningSimpleHi: "देवी लक्ष्मी को नमन, जो धन, समृद्धि और आध्यात्मिक संपदा देने वाली हैं।",
    meaningDeep: "Lakshmi represents not just material wealth but all forms of abundance — love, health, knowledge, and spiritual riches. 'Shreem' is the seed syllable that embodies the energy of prosperity. This mantra works by removing scarcity consciousness and cultivating an attitude of gratitude and generosity, which paradoxically attracts more abundance.",
    words: [
      { s: "ॐ", r: "Om", m: "Primordial sound", mHi: "प्रारंभिक ध्वनि" },
      { s: "श्रीं", r: "Śrīṃ", m: "Seed syllable for prosperity", mHi: "समृद्धि की बीज अक्षर" },
      { s: "महा", r: "Mahā", m: "Great", mHi: "महान" },
      { s: "लक्ष्म्यै", r: "Lakṣmyai", m: "To Lakshmi", mHi: "लक्ष्मी को" },
      { s: "नमः", r: "Namaḥ", m: "Salutations", mHi: "नमन" }
    ]
  },
  {
    id: "hanuman-chalisa",
    title: "Jai Hanuman",
    titleHi: "जय हनुमान",
    category: "courage",
    icon: "🐒",
    source: "Hanuman Chalisa",
    sourceHi: "हनुमान चालीसा",
    deity: "Lord Hanuman",
    deityHi: "भगवान हनुमान",
    difficulty: "beginner",
    bestTime: "Tuesday, Saturday, when facing difficulties",
    bestTimeHi: "मंगलवार, शनिवार, कठिनाई के समय",
    reps: 108,
    benefits: ["Strength", "Devotion", "Protection", "Success"],
    benefitsHi: ["शक्ति", "भक्ति", "सुरक्षा", "सफलता"],
    tags: ["hanuman", "strength", "devotion", "courage"],
    sanskrit: "जय हनुमान ज्ञान गुन सागर\nजय कपीस तिहुं लोक उजागर",
    trans: "Jai Hanumāna Jñāna Guna Sāgara\nJai Kapīsa Tihuṃ Loka Ujāgara",
    meaningSimple: "Victory to Lord Hanuman, the ocean of wisdom and virtues. He illuminates all three worlds with his glory.",
    meaningSimpleHi: "भगवान हनुमान की जय, जो ज्ञान और गुणों के सागर हैं। वे तीनों लोकों को अपनी कीर्ति से प्रकाशित करते हैं।",
    meaningDeep: "Hanuman represents the perfect devotee — selfless, powerful, and wise. His name gives strength during difficult times. This mantra invokes the energy of unwavering devotion and the courage to overcome any obstacle. It's particularly helpful for building physical and mental resilience.",
    words: [
      { s: "जय", r: "Jai", m: "Victory", mHi: "जय" },
      { s: "हनुमान", r: "Hanumāna", m: "Lord Hanuman", mHi: "भगवान हनुमान" },
      { s: "ज्ञान", r: "Jñāna", m: "Wisdom", mHi: "ज्ञान" },
      { s: "गुन सागर", r: "Guna Sāgara", m: "Ocean of virtues", mHi: "गुणों का सागर" }
    ]
  },
  {
    id: "purnamadah",
    title: "Purnamadah Purnamidam",
    titleHi: "पूर्णमदः पूर्णमिदम्",
    category: "wisdom",
    icon: "🌌",
    source: "Isha Upanishad",
    sourceHi: "ईशावास्योपनिषद्",
    deity: "Brahman (Supreme Reality)",
    deityHi: "ब्रह्म (परम सत्य)",
    difficulty: "advanced",
    bestTime: "Meditation, philosophical reflection",
    bestTimeHi: "ध्यान, दार्शनिक चिंतन",
    reps: 3,
    benefits: ["Understanding wholeness", "Transcending duality", "Peace", "Spiritual insight"],
    benefitsHi: ["पूर्णता की समझ", "द्वैत से परे", "शांति", "आध्यात्मिक दृष्टि"],
    tags: ["upanishad", "philosophy", "wholeness", "non-duality"],
    sanskrit: "पूर्णमदः पूर्णमिदम्\nपूर्णात् पूर्णमुदच्यते\nपूर्णस्य पूर्णमादाय\nपूर्णमेवावशिष्यते ॥",
    trans: "Pūrṇamadaḥ Pūrṇamidam\nPūrṇāt Pūrṇamudacyate\nPūrṇasya Pūrṇamādāya\nPūrṇamevāvaśiṣyate",
    meaningSimple: "That is whole, this is whole. From wholeness, wholeness emerges. Taking wholeness from wholeness, wholeness remains.",
    meaningSimpleHi: "वह पूर्ण है, यह पूर्ण है। पूर्णता से पूर्णता निकलती है। पूर्णता में से पूर्णता लेने पर भी पूर्णता बनी रहती है।",
    meaningDeep: "This profound verse from the Isha Upanishad expresses the paradox of infinity — you can subtract from infinity and it remains infinite. It points to the non-dual nature of reality where the individual soul and universal consciousness are one. Chanting this mantra shifts consciousness from scarcity thinking to abundance thinking at the deepest level.",
    words: [
      { s: "पूर्णमदः", r: "Pūrṇamadaḥ", m: "That is whole", mHi: "वह पूर्ण है" },
      { s: "पूर्णमिदम्", r: "Pūrṇamidam", m: "This is whole", mHi: "यह पूर्ण है" },
      { s: "पूर्णात्", r: "Pūrṇāt", m: "From wholeness", mHi: "पूर्णता से" },
      { s: "उदच्यते", r: "Udacyate", m: "Arises / emerges", mHi: "निकलता है" }
    ]
  },
  {
    id: "gita-6-5",
    title: "Uddhared Atmanatmanam",
    titleHi: "उद्धरेदात्मनात्मानम्",
    category: "wisdom",
    icon: "🧘",
    source: "Bhagavad Gita 6.5",
    sourceHi: "भगवद् गीता ६.५",
    deity: "Lord Krishna",
    deityHi: "भगवान कृष्ण",
    difficulty: "intermediate",
    bestTime: "When struggling with self-discipline",
    bestTimeHi: "आत्म-अनुशासन के संघर्ष के समय",
    reps: 3,
    benefits: ["Self-discipline", "Self-mastery", "Willpower", "Inner strength"],
    benefitsHi: ["आत्म-अनुशासन", "आत्म-विजय", "इच्छाशक्ति", "आंतरिक शक्ति"],
    tags: ["gita", "self-discipline", "willpower", "krishna"],
    sanskrit: "उद्धरेदात्मनात्मानं\nनात्मानमवसादयेत्\nआत्मैव ह्यात्मनो बन्धुः\nआत्मैव रिपुरात्मनः ॥",
    trans: "Uddhared ātmanātmānaṃ\nNātmānamavasādayet\nĀtmaiva hyātmano bandhuḥ\nĀtmaiva ripurātmanaḥ",
    meaningSimple: "Let a man lift himself by his own self alone, let him not lower himself; for this self alone is the friend of oneself and this self alone is the enemy of oneself.",
    meaningSimpleHi: "मनुष्य को अपने आप को अपने आप से उठाना चाहिए, नीचा नहीं गिराना। क्योंकि आत्मा ही आत्मा का मित्र है और आत्मा ही आत्मा का शत्रु है।",
    meaningDeep: "This verse is the essence of self-mastery. It teaches that we are both our own best friend and worst enemy depending on whether we elevate or degrade ourselves through our choices. The mind can be trained to be an ally or allowed to become a tyrant. This mantra is a powerful reminder of personal responsibility and the power of self-awareness.",
    words: [
      { s: "उद्धरेत्", r: "Uddharet", m: "Should lift", mHi: "उठाना चाहिए" },
      { s: "आत्मना", r: "Ātmanā", m: "By oneself", mHi: "अपने आप से" },
      { s: "आत्मानम्", r: "Ātmānam", m: "The self", mHi: "आत्मा को" },
      { s: "बन्धुः", r: "Bandhuḥ", m: "Friend", mHi: "मित्र" },
      { s: "रिपुः", r: "Ripuḥ", m: "Enemy", mHi: "शत्रु" }
    ]
  },
  {
    id: "gita-9-22",
    title: "Ananyas Chintayanto Mam",
    titleHi: "अनन्याश्चिन्तयन्तो माम्",
    category: "devotion",
    icon: "💫",
    source: "Bhagavad Gita 9.22",
    sourceHi: "भगवद् गीता ९.२२",
    deity: "Lord Krishna",
    deityHi: "भगवान कृष्ण",
    difficulty: "intermediate",
    bestTime: "When seeking divine support",
    bestTimeHi: "दिव्य सहयोग की तलाश में",
    reps: 3,
    benefits: ["Divine protection", "Sustenance", "Peace of mind", "Faith"],
    benefitsHi: ["दिव्य सुरक्षा", "पोषण", "मानसिक शांति", "विश्वास"],
    tags: ["gita", "devotion", "protection", "krishna"],
    sanskrit: "अनन्याश्चिन्तयन्तो मां\nये जना: पर्युपासते\nतेषां नित्याभियुक्तानां\nयोगक्षेमं वहाम्यहम् ॥",
    trans: "Ananyāścintayanto māṃ\nYe janāḥ paryupāsate\nTeṣāṃ nityābhiyuktānāṃ\nYogakṣemaṃ vahāmyaham",
    meaningSimple: "To those who worship Me alone, thinking of no other, to those ever-united, I secure what they lack and preserve what they have.",
    meaningSimpleHi: "जो मुझे ही अनन्य भक्ति से चिंतन करते हैं, जो सदैव मेरे साथ जुड़े रहते हैं, मैं उनकी कमी पूरी करता हूँ और जो उनके पास है उसकी रक्षा करता हूँ।",
    meaningDeep: "This verse offers a profound promise: the divine takes responsibility for those who surrender completely. 'Yoga-kshema' means both acquiring what you don't have (yoga) and preserving what you do (kshema). It's about total trust and surrender — not passive waiting, but active devotion without anxiety about outcomes. This mantra cultivates deep faith and reduces anxiety about the future.",
    words: [
      { s: "अनन्या", r: "Ananyā", m: "Without other / exclusive", mHi: "अनन्य / विशिष्ट" },
      { s: "चिन्तयन्तः", r: "Cintayantaḥ", m: "Thinking of / meditating on", mHi: "चिंतन करते हुए" },
      { s: "माम्", r: "Mām", m: "Me", mHi: "मुझे" },
      { s: "योगक्षेमम्", r: "Yogakṣemam", m: "Welfare and preservation", mHi: "कल्याण और संरक्षण" }
    ]
  },
  {
    id: "surya-mantra",
    title: "Om Hram Hrim Hraum Sah Suryaya Namaha",
    titleHi: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः",
    category: "wisdom",
    icon: "☀️",
    source: "Traditional",
    sourceHi: "पारंपरिक",
    deity: "Sun God (Surya)",
    deityHi: "सूर्य देव",
    difficulty: "advanced",
    bestTime: "Sunrise, Sunday",
    bestTimeHi: "सूर्योदय, रविवार",
    reps: 108,
    benefits: ["Vitality", "Clarity", "Success", "Health"],
    benefitsHi: ["जीवन शक्ति", "स्पष्टता", "सफलता", "स्वास्थ्य"],
    tags: ["surya", "vitality", "health", "success"],
    sanskrit: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः",
    trans: "Om Hrāṃ Hrīṃ Hrauṃ Saḥ Sūryāya Namaḥ",
    meaningSimple: "Salutations to the Sun God, the source of all life, light, and energy in the universe.",
    meaningSimpleHi: "सूर्य देव को नमन, जो संपूर्ण ब्रह्मांड में जीवन, प्रकाश और ऊर्जा के स्रोत हैं।",
    meaningDeep: "The Sun represents consciousness, vitality, and the illuminating power of wisdom. This mantra uses bija (seed) syllables that contain the solar energy. Chanting it at sunrise aligns your personal rhythm with cosmic rhythms. It's believed to boost physical immunity, mental clarity, and spiritual illumination. The Sun is also the symbol of the Atman (inner Self) in Vedic philosophy.",
    words: [
      { s: "ॐ", r: "Om", m: "Primordial sound", mHi: "प्रारंभिक ध्वनि" },
      { s: "ह्रां ह्रीं ह्रौं", r: "Hrāṃ Hrīṃ Hrauṃ", m: "Solar seed syllables", mHi: "सूर्य बीज अक्षर" },
      { s: "सः", r: "Saḥ", m: "That / supreme", mHi: "वह / परम" },
      { s: "सूर्याय", r: "Sūryāya", m: "To the Sun", mHi: "सूर्य को" },
      { s: "नमः", r: "Namaḥ", m: "Salutations", mHi: "नमन" }
    ]
  }
];

const allMantras = [...extractedMantras, ...newMantras];

const OM_AUDIO = "https://upload.wikimedia.org/wikipedia/commons/6/6f/Om.ogg";

const AUDIO = {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // GAYATRI MANTRA
  // From: All World Gayatri Pariwar (AWGP), Shantikunj, Haridwar
  // Beautiful melodic raga-based rendition — replaces Wikimedia OGG
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "gayatri": "https://archive.org/download/gayatri-mantra-raga-1/gayatri-mantra-raga-1.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // MAHAMRITYUNJAYA MANTRA
  // From: Mahamrityunjaya Mantra 108 Chantings (2021 upload)
  // Clear, resonant 108-chant recitation — replaces Wikimedia OGG
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "mahamrityunjaya": "https://archive.org/download/mahamrityunjaya-mantra-108-chantings_202107/Mahamrityunjaya%20Mantra%20108%20Chantings.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // SHANTI MANTRA (Om Sarve Bhavantu Sukhinah)
  // From: Vedic Shanti Mantra — Satyananda Yoga Chants
  // Already confirmed working — keeping this strong source
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "shanti": "https://archive.org/download/VedicShantiMantra/VedicShantiMantra.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // LOKAH SAMASTAH SUKHINO BHAVANTU
  // From: 001 Lokah Samastah Sukhino Bhavantu — community chant
  // Confirmed VBR MP3 single file
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "lokah": "https://archive.org/download/001LokahSamastahSukhinoBhavantu/001%20Lokah%20Samastah%20Sukhino%20Bhavantu.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // SARASWATI VANDANA (Ya Kundendu Tusharahara Dhavala)
  // From: SaraswatiVandana — confirmed og:video VBR MP3
  // Already confirmed working — keeping this source
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "saraswati": "https://archive.org/download/SaraswatiVandana/Saraswati%20Vandana.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // SARVA MANGALA MANGALYE
  // From: Powerful Durga Mantras collection — 7.8MB MP3
  // Upgraded from .ogg to .mp3 version of same file
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "sarva-mangala": "https://archive.org/download/powerfuldurgamantras_201605/Sarva%20Mangala%20Mangalye.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HARE KRISHNA MAHA MANTRA
  // From: Mantra Meditation collection (Meditation Temple)
  // Dedicated clear chant file — replaces large compilation track
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "hare-krishna": "https://archive.org/download/mantrachantingmeditation/Hindu%20Mantra%20Chanting%20-%20Hare%20Krishna%20Maha%20Mantra%20(Krishna%20%26%20Rama%20Mantra).mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // DURGA MANTRA (Om Dum Durgayei Namaha)
  // From: Powerful Durga Mantras — Durga Beej Mantra 3.4MB MP3
  // Upgraded from .ogg to .mp3 version of same file
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "durga-mantra": "https://archive.org/download/powerfuldurgamantras_201605/Durga%20Beej%20Mantra.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // LAKSHMI MANTRA (Om Shreem Maha Lakshmayei Namaha)
  // From: Mantra Meditation collection — Om Mahalaxmi Namaha
  // Dedicated clear chant — replaces older laksmi1.ogg file
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "lakshmi-mantra": "https://archive.org/download/mantrachantingmeditation/Hindu%20Mantra%20Chanting%20-%20Om%20Mahalaxmi%20Namaha%20(Lakshmi%20Mantra).mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HANUMAN CHALISA
  // From: Shree Hanuman Chalisa (ShreeHanumanChalisa_201510)
  // 9MB VBR MP3 — already confirmed working, best available
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "hanuman-chalisa": "https://archive.org/download/ShreeHanumanChalisa_201510/05%20Shree%20Hanuman%20Chalisa.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // OM NAMAH SHIVAYA
  // From: OmNamahShivaya_125 — confirmed via og:video metadata
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "om-namah-shivaya": "https://archive.org/download/OmNamahShivaya_125/OmNamaShivayaChanting.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // VAKRATUNDA MAHAKAYA (Ganesha)
  // From: ganesha-maha-mantra-vakratunda-mahakaya — dedicated single-file
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "vakratunda": "https://archive.org/download/ganesha-maha-mantra-vakratunda-mahakaya/Ganesha%20Maha%20Mantra%20(Vakratunda%20Mahakaya).mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // GURU VANDANA (Guru Brahma Guru Vishnu)
  // From: 1555760784shanimahamantra — file listed in collection
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "guru-vandana": "https://archive.org/download/1555760784shanimahamantra/1526891071_Guru_Brahma_Shlok.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // RAM MANTRA (Sri Ram Jai Ram)
  // From: RamMantraChantingSriRamJaiRam128k — single-file item
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "ram-mantra": "https://archive.org/download/RamMantraChantingSriRamJaiRam128k/Ram_Mantra_Chanting_%7C_Sri_Ram_Jai_Ram(128k).mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // SOHAM (Soham Shivoham)
  // From: AjaiAlaiMantra — file listed in collection
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "soham": "https://archive.org/download/AjaiAlaiMantra/Soham%20Shivoham.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // HANUMAN (Hanuman Chalisa excerpt)
  // From: HinduSlokasAndMantras — file listed in collection
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "hanuman": "https://archive.org/download/HinduSlokasAndMantras/Hanuman%20Chalisa%201.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ASATO MA SADGAMAYA
  // From: HinduSlokasAndMantras — "10 Vedic Mantras" compilation
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "asato-ma": "https://archive.org/download/HinduSlokasAndMantras/10%20Vedic%20Mantras.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // PURNAMADAH PURNAMIDAM
  // From: HinduSlokasAndMantras — "10 Vedic Mantras" compilation
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "purnamadah": "https://archive.org/download/HinduSlokasAndMantras/10%20Vedic%20Mantras.mp3",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // BHAGAVAD GITA VERSES
  // No isolated recordings found — using Gayatri as placeholder
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "gita-2-47": "https://upload.wikimedia.org/wikipedia/commons/1/11/Gayatri_mantra.ogg",
  "gita-4-7": "https://upload.wikimedia.org/wikipedia/commons/1/11/Gayatri_mantra.ogg",
  "gita-6-5": "https://upload.wikimedia.org/wikipedia/commons/1/11/Gayatri_mantra.ogg",
  "gita-9-22": "https://upload.wikimedia.org/wikipedia/commons/1/11/Gayatri_mantra.ogg",

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // SURYA MANTRA
  // No free hotlinkable file found — using Gayatri as placeholder
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "surya-mantra": "https://upload.wikimedia.org/wikipedia/commons/1/11/Gayatri_mantra.ogg",
};

const categories = [
  { id: "all", name: "All Mantras", icon: "✨" },
  { id: "wisdom", name: "Wisdom", icon: "📖" },
  { id: "healing", name: "Healing", icon: "🌿" },
  { id: "peace", name: "Peace", icon: "🕊️" },
  { id: "devotion", name: "Devotion", icon: "🙏" },
  { id: "focus", name: "Focus", icon: "👁️" },
  { id: "courage", name: "Courage", icon: "🦁" }
];

const suggestedQuestions = [
  "I am feeling anxious about the future.",
  "How do I find my purpose in life?",
  "I'm dealing with loss and grief.",
  "How can I improve my focus?",
  "I feel disconnected from others.",
  "How do I overcome my fear of failure?",
  "I want to cultivate more patience."
];

let finalOutput = "// This file is auto-generated by update_data.js\n" +
"export const mantras = " + JSON.stringify(allMantras, null, 2) + ";\n\n" +
"export const categories = " + JSON.stringify(categories, null, 2) + ";\n\n" +
"export const suggestedQuestions = " + JSON.stringify(suggestedQuestions, null, 2) + ";\n\n" +
"export const AUDIO = " + JSON.stringify(AUDIO, null, 2) + ";\n";

fs.writeFileSync('src/data/mantras.js', finalOutput);
console.log(`Successfully updated src/data/mantras.js with ${allMantras.length} mantras and updated AUDIO sources.`);
