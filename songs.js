/**
 * Mahfil Music Library Dataset
 * Curated with two primary sanctuary moods:
 * 1. 'raat' -> Raat Ki Mehfil (Soulful late night, Ghazals, Lo-Fi, Romantic)
 * 2. 'devotional' -> Devotional Songs (Bhajans, Mantras, Shiv Tandav, Hanuman Chalisa, Aartis)
 */

const MAHFIL_SONGS = [
  // ==========================================
  // 🌙 RAAT KI MEHFIL (Late Night Soul & Romance)
  // ==========================================
  {
    id: "raat-01",
    title: "Channa Mereya (Acoustic Mehfil)",
    artist: "Arijit Singh, Pritam",
    album: "Ae Dil Hai Mushkil",
    category: "raat",
    mood: "Late Night Romance",
    duration: "04:49",
    url: "https://cdn.jsdelivr.net/gh/anars/blank-audio@master/250-milliseconds-of-silence.mp3",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #4a1525 0%, #1f0b11 100%)",
    lyrics: "Acha chalta hoon, duaon mein yaad rakhna...\nMere zikr ka zubaan pe swaad rakhna.\n\nDil ke sandookon mein mere ache kaam rakhna,\nChitthi taaron mein bhi mera tu salaam rakhna.\n\nAndhera tera maine le liya,\nMera ujla sitaara tere naam kiya...\n\nChanna mereya mereya, Channa mereya mereya,\nChanna mereya mereya beliya, o piya!"
  },
  {
    id: "raat-02",
    title: "Tum Ho (Soulful Night Edit)",
    artist: "Mohit Chauhan, Suzanne D'Mello",
    album: "Rockstar",
    category: "raat",
    mood: "Soulful Ghazal",
    duration: "05:18",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)",
    lyrics: "Tum ho paas mere, saath mere ho tum yoon...\nJitna mehsoos karoon tumko, utna hi paa bhi loon.\n\nTum ho mere liye, mere liye ho tum yoon,\nKhud ko main haar gaya tumko, tumko hi jeet loon...\n\nOoo ooo... Kahin se chal ke aati hai,\nHawa mein ghul ke aati hai..."
  },
  {
    id: "raat-03",
    title: "Afreen Afreen (Sufi Midnight)",
    artist: "Rahat Fateh Ali Khan, Momina Mustehsan",
    album: "Coke Studio Sufi",
    category: "raat",
    mood: "Sufi Night",
    duration: "06:45",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #2c1a1d 0%, #522730 100%)",
    lyrics: "Husn-e-jaana ki tareef mumkin nahi...\nAfreen afreen, afreen afreen!\n\nTu bhi dekhe agar toh kahe hamsasheen,\nAfreen afreen, afreen afreen!\n\nAankhein dekhi toh main dekhta reh gaya,\nJaam-e-kausar se jaise chhalakta nasha..."
  },
  {
    id: "raat-04",
    title: "Kun Faya Kun (Divine Night)",
    artist: "A.R. Rahman, Javed Ali, Mohit Chauhan",
    album: "Rockstar Sufi",
    category: "raat",
    mood: "Sufi Night",
    duration: "07:52",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    lyrics: "Ya Nizamuddin Auliya, Ya Nizamuddin Sarkar...\nKadam badha le, hadhon ko mita le,\nAaja khaalipan mein pee ka ghar basaa le...\n\nKun faya kun, Kun faya kun...\nFaya kun, faya kun, faya kun!"
  },
  {
    id: "raat-05",
    title: "Hoshwalon Ko Khabar Kya (Ghazal)",
    artist: "Jagjit Singh",
    album: "Sarfarosh Classic",
    category: "raat",
    mood: "Soulful Ghazal",
    duration: "05:03",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #2b1055 0%, #7597de 100%)",
    lyrics: "Hoshwalon ko khabar kya be-khudi kya cheez hai...\nIshq kijiye phir samajhiye zindagi kya cheez hai!\n\nUnse nazar kya mili, roshan fizaayein ho gayin,\nHar taraf noor barsa, mehki hawaayein ho gayin..."
  },
  {
    id: "raat-06",
    title: "Chai & Sutta Late Night Lo-Fi",
    artist: "Mehfil Chill Collective",
    album: "Midnight Chai Session",
    category: "raat",
    mood: "Late Night Lo-Fi",
    duration: "03:42",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    cover: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #3a1c1a 0%, #1a0c0a 100%)",
    lyrics: "Garama-garam chai ki chuski, thandi raat ki hawa...\nKhaamoshi mein goonjti yaadein, aur dhuein ka nasha.\n\nSitaaron ke neeche mehfil baji hai,\nDil ki baatein ab zubaan par aayi hain..."
  },
  {
    id: "raat-07",
    title: "Pee Loon (Velvet Acoustic)",
    artist: "Mohit Chauhan, Pritam",
    album: "Once Upon A Time In Mumbaai",
    category: "raat",
    mood: "Romantic Melodies",
    duration: "04:47",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    cover: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #431c26 0%, #17070b 100%)",
    lyrics: "Pee loon tere neele neele naino se shabnam...\nPee loon tere geele geele honton ki sargam...\n\nTere saaye mein main dhal jaaoon,\nTere baahon mein simat jaaoon..."
  },
  {
    id: "raat-08",
    title: "Raabta (Late Night Unplugged)",
    artist: "Arijit Singh, Hamsika Iyer",
    album: "Agent Vinod",
    category: "raat",
    mood: "Romantic Melodies",
    duration: "04:04",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #2d132c 0%, #801336 100%)",
    lyrics: "Kehte hain khuda ne iss jahan mein sabhi ke liye...\nKisi na kisi ko hai banaya har kisi ke liye!\n\nKuch toh hai tujhse raabta,\nKaise hum jaane hume kya pata..."
  },

  // ==========================================
  // 🪔 DEVOTIONAL SONGS (Bhakti & Dhyaan)
  // ==========================================
  {
    id: "devo-01",
    title: "Shri Hanuman Chalisa",
    artist: "Hariharan, Gulshan Kumar",
    album: "Shree Hanuman Amritwani",
    category: "devotional",
    mood: "Hanuman Chalisa & Aartis",
    duration: "09:48",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    cover: "https://images.unsplash.com/photo-1609358905581-e5382c16c683?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #873600 0%, #e67e22 100%)",
    lyrics: "॥ दोहा ॥\nश्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।\nबरनऊं रघुबर बिमल जसु, जो दायकु फल चारि॥\n\nबुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।\nबल बुद्धि बिद्या देहु मोहिं, हरहु कलेस बिकार॥\n\n॥ चौपाई ॥\nजय हनुमान ज्ञान गुन सागर। जय कपीस तिहुं लोक उजागर॥\nराम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥\nमहाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥\nकंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥"
  },
  {
    id: "devo-02",
    title: "Shiv Tandav Stotram (Divine Echo)",
    artist: "Shankar Mahadevan",
    album: "Shiv Mahima",
    category: "devotional",
    mood: "Shiv Bhakti",
    duration: "08:14",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    cover: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #1b2631 0%, #34495e 100%)",
    lyrics: "जटाटवीगलज्जलप्रवाहपावितस्थले\nगलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम्।\nडमड्डमड्डमड्डमन्निनादवड्डमर्वयं\nचकार चण्डताण्डवं तनोतु नः शिवः शिवम्॥\n\nजटाकटाहसम्भ्रमभ्रमन्निलिम्पनिर्झरी-\nविलोलवीचिवल्लरीविराजमानमूर्धनि।\nधगद्धगद्धगज्ज्वलल्ललाटपट्टपावके\nकिशोरचन्द्रशेखरे रतिः प्रतिक्षणं मम॥"
  },
  {
    id: "devo-03",
    title: "Achyutam Keshavam (Peaceful Bhajan)",
    artist: "Shreya Ghoshal / Vikram Hazra",
    album: "Krishna Kripa",
    category: "devotional",
    mood: "Krishna Kripa",
    duration: "05:22",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    cover: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #78281f 0%, #c0392b 100%)",
    lyrics: "अच्युतं केशवं कृष्ण दामोदरं,\nराम नारायणं जानकी वल्लभम्॥\n\nकौन कहते हैं भगवान आते नहीं,\nतुम मीरा के जैसे बुलाते नहीं...\nअच्युतं केशवं कृष्ण दामोदरं,\nराम नारायणं जानकी वल्लभम्॥"
  },
  {
    id: "devo-04",
    title: "Maha Mrityunjaya Mantra (108 Peace Chants)",
    artist: "Sadhguru & Sounds of Isha",
    album: "Sacred Chants of Shiva",
    category: "devotional",
    mood: "Mantras & Meditation",
    duration: "11:00",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    cover: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #4a235a 0%, #154360 100%)",
    lyrics: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्॥\n\nOm Tryambakam Yajamahe Sugandhim Pushti-Vardhanam\nUrvarukamiva Bandhanan Mrityor Mukshiya Maamritat..."
  },
  {
    id: "devo-05",
    title: "Namo Namo Shankara",
    artist: "Amit Trivedi",
    album: "Kedarnath",
    category: "devotional",
    mood: "Shiv Bhakti",
    duration: "05:28",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    cover: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #1c2833 0%, #d35400 100%)",
    lyrics: "जय हो जय हो शंकरा, आदि देव शंकरा!\nहे शिव शंकर, हे गंगाधर, हे शशिशेखर...\n\nतेरे जाप के बिना, भोलेनाथ किस तरह\nमेरा ये सफ़र चले, तू ही रास्ता दिखा!\n\nनमो नमो जी शंकरा, भोलेनाथ शंकरा\nरुद्रदेव हे महेश्वरा..."
  },
  {
    id: "devo-06",
    title: "Gayatri Mantra (Deep Resonance 432Hz)",
    artist: "Anuradha Paudwal",
    album: "Sacred Morning Awakening",
    category: "devotional",
    mood: "Mantras & Meditation",
    duration: "06:15",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
    cover: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #7d6608 0%, #f39c12 100%)",
    lyrics: "ॐ भूर्भुवः स्वः\nतत्सवितुर्वरेण्यं\nभर्गो देवस्य धीमहि\nधियो यो नः प्रचोदयात्॥\n\nOm Bhur Bhuvaḥ Swaḥ\nTat Savitur Vareṇyaṃ\nBhargo Devasya Dhīmahi\nDhiyo Yo Naḥ Prachodayāt॥"
  },
  {
    id: "devo-07",
    title: "Radhe Radhe Barsane Wali Radhe",
    artist: "Gaurav Krishna Goswami",
    album: "Vrindavan Ras",
    category: "devotional",
    mood: "Krishna Kripa",
    duration: "07:30",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
    cover: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #512e5f 0%, #af7ac5 100%)",
    lyrics: "राधे राधे राधे बरसाने वाली राधे!\nश्री राधे राधे, राधे राधे, राधे राधे...\n\nवृन्दावन में राधे राधे,\nबरसाने में राधे राधे,\nगोवर्धन में राधे राधे,\nबांके बिहारी संग राधे राधे!"
  },
  {
    id: "devo-08",
    title: "Morning Mangal Aarti",
    artist: "Lata Mangeshkar",
    album: "Divya Bhakti Sangam",
    category: "devotional",
    mood: "Hanuman Chalisa & Aartis",
    duration: "04:55",
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    cover: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
    gradient: "linear-gradient(135deg, #935116 0%, #f5b041 100%)",
    lyrics: "जय जगदीश हरे, स्वामी जय जगदीश हरे...\nभक्त जनों के संकट, दास जनों के संकट\nक्षण में दूर करे, जय जगदीश हरे॥\n\nजो ध्यावै फल पावै, दुख बिनसे मन का,\nसुख सम्पति घर आवै, कष्ट मिटे तन का..."
  }
];

// Helper functions for song lookup and filtering
window.MAHFIL_SONGS = MAHFIL_SONGS;
