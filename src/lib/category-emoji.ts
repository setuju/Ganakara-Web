export type TransactionFlow = 'INCOME' | 'EXPENSE' | 'ALL';

export interface SubCategoryMeta {
  label: string;
  emoji: string;
  keywords?: string[];
}

export interface CategoryMeta {
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  flow?: TransactionFlow;
  subCategories?: Record<string, SubCategoryMeta>;
}

export interface CategoryStyle {
  emoji: string;
  label: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
}

export const CATEGORY_MAP: Record<string, CategoryMeta> = {
  // ==========================================
  // 1. MAKANAN, MINUMAN & KULINER (Amber / Orange)
  // ==========================================
  food: {
    label: 'Makanan & Minuman',
    emoji: '🍽️',
    color: '#D97706',
    bgColor: '#FEF3C7',
    darkBgColor: 'rgba(217, 119, 6, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'food.breakfast':  { label: 'Sarapan Pagi', emoji: '🍳', keywords: ['sarapan', 'sarpan', 'bubur', 'burjo', 'lontong', 'lontong sayur', 'nasi uduk', 'nasi kuning', 'nasi gurih', 'roti bakar', 'kupat tahu', 'ketoprak', 'gorengan pagi', 'soto pagi', 'serabi', 'breakfast'] },
      'food.lunch':      { label: 'Makan Siang', emoji: '🍱', keywords: ['makan siang', 'maksi', 'lunch', 'prasmanan', 'nasi rames', 'nasi campur', 'nasi kotak', 'nasi box', 'makan kantor', 'makan bareng'] },
      'food.dinner':     { label: 'Makan Malam', emoji: '🍽️', keywords: ['makan malam', 'makmal', 'dinner', 'pecel lele', 'pecel ayam', 'nasi goreng', 'nasgor', 'sate', 'angkringan', 'makan', 'mam', 'maem', 'madang', 'kuliner', 'mukbang', 'all you can eat', 'ayce', 'food', 'meal', 'makan di luar', 'warung makan', 'resto', 'restoran', 'kedai makan'] },
      'food.rice':       { label: 'Nasi & Lauk Pauk', emoji: '🍚', keywords: ['nasi', 'padang', 'nasi padang', 'warteg', 'ayam geprek', 'geprek', 'lalapan', 'bebek', 'kantin', 'food court', 'penyetan', 'rendang', 'gulai', 'ayam bakar', 'ayam goreng', 'ikan penyet', 'tahu tempe', 'sayur asem', 'pecel', 'gado-gado', 'gudeg', 'rica-rica', 'sambal', 'lauk'] },
      'food.noodles':    { label: 'Mie, Bakso, Soto & Kuah', emoji: '🍜', keywords: ['mie', 'mi ayam', 'mie ayam', 'bakso', 'baso', 'ngebakso', 'soto', 'ramen', 'seblak', 'nyeblak', 'rawon', 'sup', 'sop', 'bakmi', 'kwetiau', 'bihun', 'pangsit', 'gacoan', 'indomie', 'warmindo', 'mie goreng', 'tektek', 'coto', 'konro', 'mie balap', 'lontong mie'] },
      'food.fastfood':   { label: 'Makanan Cepat Saji', emoji: '🍔', keywords: ['burger', 'pizza', 'kfc', 'mcd', 'hokben', 'fast food', 'kentang goreng', 'mcdonalds', 'burger king', 'wendys', 'richeese', 'dominos', 'phd', 'aw', 'sushi', 'yoshinoya', 'marugame', 'solaria', 'wingstop', 'sabana', 'hisana', 'junk food'] },
      'food.seafood':    { label: 'Seafood & Ikan Bakar', emoji: '🦐', keywords: ['seafood', 'ikan bakar', 'cumi', 'udang', 'kepiting', 'kerang', 'gurame', 'nila bakar', 'lele bakar', 'pempek', 'tekwan'] },
      'food.coffee':     { label: 'Kopi, Kafe & Nongkrong', emoji: '☕', keywords: ['kopi', 'ngopi', 'coffee', 'coffeeshop', 'starbucks', 'sbux', 'kopi kenangan', 'kenangan', 'janji jiwa', 'fore', 'tomoro', 'tuku', 'point coffee', 'familymart', 'latte', 'americano', 'kafe', 'cafe', 'nongkrong', 'nugas', 'wfc', 'warkop', 'es kopi', 'kopsu', 'tubruk', 'sanger'] },
      'food.boba':       { label: 'Teh, Boba, Jus & Minuman', emoji: '🧋', keywords: ['boba', 'es teh', 'esteh', 'jus', 'juice', 'mixue', 'chatime', 'haus', 'es jeruk', 'minuman', 'minum', 'teh tarik', 'matcha', 'thai tea', 'es kelapa', 'es campur', 'cendol', 'dawet', 'teh poci', 'es doger', 'es teler', 'yakult', 'susu kotak', 'kopi kaleng', 'es buah', 'minuman dingin'] },
      'food.water':      { label: 'Air Mineral & Galon Isi Ulang', emoji: '💧', keywords: ['galon', 'aqua', 'le minerale', 'air minum', 'isi ulang', 'air galon', 'air ro', 'cleo', 'vit', 'air mineral', 'air putih'] },
      'food.bakery':     { label: 'Roti, Kue & Pastry', emoji: '🥐', keywords: ['roti', 'kue', 'bakery', 'donat', 'jco', 'dunkin', 'holland', 'martabak', 'terang bulan', 'pukis', 'bolu', 'croissant', 'brownies', 'tart', 'kue basah', 'kue kering', 'nastar', 'lapis legit', 'bika ambon'] },
      'food.snack':      { label: 'Camilan, Gorengan & Jajanan', emoji: '🍿', keywords: ['camilan', 'cemilan', 'ngemil', 'snack', 'gorengan', 'cilok', 'cireng', 'cimol', 'siomay', 'batagor', 'keripik', 'es krim', 'ice cream', 'jajan', 'jajanan', 'tahu bulat', 'takjil', 'pentol', 'cilor', 'maklor', 'kebab', 'takoyaki', 'dimsum', 'chiki', 'coklat', 'permen', 'kacang', 'kuaci'] },
      'food.fruit':      { label: 'Buah-buahan & Sayur Segar', emoji: '🍎', keywords: ['buah', 'sayur', 'sayuran', 'pisang', 'apel', 'jeruk', 'alpukat', 'rujak', 'mangga', 'semangka', 'tukang sayur', 'lauk mentah', 'bawang', 'cabe', 'cabai', 'durian', 'duren', 'kelengkeng', 'anggur'] },
      'food.grocery':    { label: 'Belanja Dapur & Sembako', emoji: '🛒', keywords: ['sembako', 'beras', 'minyak goreng', 'migor', 'telur', 'telor', 'gula', 'indomaret', 'alfamart', 'alfamidi', 'supermarket', 'hypermart', 'transmart', 'superindo', 'pasar', 'bumbu dapur', 'kecap', 'saos', 'daging', 'ayam mentah', 'belanja bulanan', 'minimarket', 'warung', 'belanja mingguan', 'keperluan dapur'] },
      'food.delivery':   { label: 'Pesan Antar Makanan', emoji: '🛵', keywords: ['gofood', 'grabfood', 'shopeefood', 'ongkir makanan', 'delivery makanan', 'pesan antar', 'go-food', 'grab-food', 'grab food', 'go food', 'order makan'] },
      'food.catering':   { label: 'Katering & Meal Prep', emoji: '🥡', keywords: ['katering', 'catering', 'rantangan', 'meal prep', 'langganan makan'] },
    },
  },
  // ==========================================
  // 2. TRANSPORTASI & KENDARAAN (Blue)
  // ==========================================
  transport: {
    label: 'Transportasi & Kendaraan',
    emoji: '🚗',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    darkBgColor: 'rgba(37, 99, 235, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'transport.ojol':       { label: 'Ojek Online & Tradisional', emoji: '🏍️', keywords: ['gojek', 'goride', 'grabbike', 'maxim', 'indriver', 'ojek', 'ojol', 'opang', 'go-ride', 'grab-bike', 'becak', 'bajaj', 'bentor', 'ngojek'] },
      'transport.taxionline': { label: 'Taksi Online & Konvensional', emoji: '🚕', keywords: ['gocar', 'grabcar', 'taksi online', 'bluebird', 'blue bird', 'taksi', 'go-car', 'grab-car', 'grab car', 'go car', 'silverbird', 'naik taksi'] },
      'transport.fuel':       { label: 'Bensin / BBM', emoji: '⛽', keywords: ['bensin', 'bbm', 'pertalite', 'pertamax', 'pertamax turbo', 'dexlite', 'solar', 'shell', 'vivo', 'bp', 'spbu', 'pom bensin', 'isi bensin', 'pertamini', 'bensin eceran', 'full tank', 'gasoline', 'for gas', 'fuel'] },
      'transport.ev':         { label: 'Isi Daya Kendaraan Listrik', emoji: '🔌', keywords: ['spklu', 'charge mobil', 'baterai motor listrik', 'swap baterai', 'ngecas mobil', 'charging ev', 'cas motor listrik'] },
      'transport.parking':    { label: 'Parkir', emoji: '🅿️', keywords: ['parkir', 'tukang parkir', 'jukir', 'karcis parkir', 'valet', 'parkiran', 'langganan parkir', 'bayar parkir', 'uang parkir'] },
      'transport.toll':       { label: 'Tol & E-Toll', emoji: '🛣️', keywords: ['tol', 'etoll', 'e-toll', 'flazz', 'emoney', 'e-money', 'brizzi', 'tapcash', 'kartu tol', 'gerbang tol', 'topup flazz', 'topup emoney', 'bayar tol'] },
      'transport.bus':        { label: 'Bus Kota & Angkot', emoji: '🚌', keywords: ['bus', 'bis', 'transjakarta', 'busway', 'tj', 'angkot', 'mikrolet', 'damri', 'biskita', 'jaklingko', 'kopaja', 'metromini', 'elf', 'ongkos angkot', 'naik bis'] },
      'transport.train':      { label: 'KRL, MRT & LRT', emoji: '🚆', keywords: ['krl', 'commuter', 'commuterline', 'mrt', 'lrt', 'kci', 'kereta bandara', 'ka bandara', 'kmt', 'tap in'] },
      'transport.intercity':  { label: 'Kereta Api Jarak Jauh / Whoosh', emoji: '🚄', keywords: ['kai', 'kereta api', 'whoosh', 'kcic', 'travel', 'shuttle', 'bus akap', 'daytrans', 'baraya', 'xtrans', 'cititrans', 'tiket kereta', 'tiket bus', 'mudik', 'pulang kampung'] },
      'transport.flight':     { label: 'Tiket Pesawat', emoji: '✈️', keywords: ['pesawat', 'tiket pesawat', 'garuda', 'lion air', 'citilink', 'airasia', 'batik air', 'super air jet', 'pelita air', 'bandara', 'airport', 'bagasi', 'boarding pass'] },
      'transport.ship':       { label: 'Kapal Laut & Ferry', emoji: '⛴️', keywords: ['kapal', 'ferry', 'feri', 'pelni', 'asdp', 'merak', 'bakauheni', 'ketapang', 'gilimanuk', 'pelabuhan', 'speedboat'] },
      'transport.service':    { label: 'Servis, Oli & Tambal Ban', emoji: '🔧', keywords: ['servis', 'service motor', 'service mobil', 'bengkel', 'ganti oli', 'oli', 'ban', 'tambal ban', 'tubeless', 'isi angin', 'nitrogen', 'aki', 'sparepart', 'onderdil', 'kampas rem', 'busi', 'ahass', 'planet ban', 'spooring', 'balancing', 'tune up'] },
      'transport.wash':       { label: 'Cuci Kendaraan & Detailing', emoji: '🚿', keywords: ['cuci motor', 'cuci mobil', 'steam motor', 'steam mobil', 'car wash', 'detailing', 'salon mobil', 'doorsmeer', 'dorsmer'] },
      'transport.rental':     { label: 'Sewa Mobil / Motor', emoji: '🚘', keywords: ['sewa mobil', 'sewa motor', 'rental', 'lepas kunci', 'carter'] },
    },
  },
  // ==========================================
  // 3. BELANJA & KEBUTUHAN PRIBADI (Pink / Rose)
  // ==========================================
  shopping: {
    label: 'Belanja & Kebutuhan Pribadi',
    emoji: '🛍️',
    color: '#DB2777',
    bgColor: '#FCE7F3',
    darkBgColor: 'rgba(219, 39, 119, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'shopping.clothes':     { label: 'Pakaian & Fashion', emoji: '👕', keywords: ['baju', 'celana', 'kaos', 'kemeja', 'jaket', 'hoodie', 'gamis', 'hijab', 'kerudung', 'jilbab', 'pakaian', 'uniqlo', 'zara', 'h&m', 'thrifting', 'baju tidur', 'daster', 'sempak', 'daleman', 'kaos kaki', 'batik', 'jas', 'outfit', 'ootd', 'koko', 'mukena', 'sarung'] },
      'shopping.shoes':       { label: 'Sepatu, Sandal & Tas', emoji: '👟', keywords: ['sepatu', 'sandal', 'sendal', 'tas', 'ransel', 'dompet', 'sneakers', 'ventela', 'compass', 'converse', 'nike', 'adidas', 'semir', 'jepit', 'totebag', 'slingbag'] },
      'shopping.accessories': { label: 'Aksesoris & Perhiasan', emoji: '⌚', keywords: ['jam tangan', 'aksesoris', 'topi', 'ikat pinggang', 'gesper', 'kalung', 'cincin', 'gelang', 'anting', 'bros', 'payung', 'jas hujan'] },
      'shopping.skincare':    { label: 'Skincare & Perawatan Wajah', emoji: '🧴', keywords: ['skincare', 'sunscreen', 'sabun muka', 'facial wash', 'serum', 'moisturizer', 'toner', 'sociolla', 'skintific', 'wardah', 'emina', 'somethinc', 'avoskin', 'masker wajah', 'micellar water', 'pelembab'] },
      'shopping.makeup':      { label: 'Kosmetik & Parfum', emoji: '💄', keywords: ['makeup', 'lipstik', 'liptint', 'bedak', 'kosmetik', 'parfum', 'minyak wangi', 'cushion', 'maskara', 'eyeliner', 'deodorant', 'cologne'] },
      'shopping.toiletries':  { label: 'Perlengkapan Mandi & Sanitasi', emoji: '🪥', keywords: ['sabun', 'sampo', 'shampoo', 'odol', 'pasta gigi', 'sikat gigi', 'deodoran', 'tisu', 'tissue', 'pembalut', 'softex', 'laurier', 'charm', 'pisau cukur', 'handbody', 'lotion', 'sabun cair', 'sabun batang', 'kapas', 'cotton bud', 'toiletries'] },
      'shopping.barber':      { label: 'Barbershop & Salon', emoji: '💇', keywords: ['potong rambut', 'cukur', 'pangkas rambut', 'barbershop', 'salon', 'creambath', 'manicure', 'pedicure', 'nail art', 'smoothing', 'cat rambut', 'haircut', 'nyalon', 'cukur rambut'] },
      'shopping.gadget':      { label: 'Elektronik & Gadget', emoji: '📱', keywords: ['hp', 'handphone', 'iphone', 'samsung', 'xiaomi', 'laptop', 'macbook', 'charger', 'kabel data', 'earphone', 'tws', 'headset', 'casing', 'tempered glass', 'powerbank', 'mouse', 'keyboard', 'ssd', 'flashdisk', 'servis hp', 'aksesoris hp'] },
      'shopping.ecommerce':   { label: 'Belanja Online & Ongkir Paket', emoji: '📦', keywords: ['shopee', 'tokopedia', 'tokped', 'lazada', 'blibli', 'tiktok shop', 'paket', 'cod', 'olshop', 'checkout', 'co shopee', 'keranjang kuning', 'belanja online', 'bayar paket'] },
      'shopping.baby':        { label: 'Kebutuhan Bayi & Anak', emoji: '🍼', keywords: ['popok', 'pampers', 'diapers', 'susu formula', 'sufor', 'baju bayi', 'perlengkapan bayi', 'mainan anak', 'bubur bayi', 'minyak telon', 'jajan bocil', 'susu anak', 'bedak bayi'] },
      'shopping.pet':         { label: 'Kebutuhan Hewan Peliharaan', emoji: '🐾', keywords: ['kucing', 'anjing', 'whiskas', 'royal canin', 'bolt', 'pasir kucing', 'petshop', 'grooming', 'vaksin kucing', 'makanan ikan', 'pelet', 'pakan ternak', 'anabul'] },
      'shopping.hobby':       { label: 'Hobi, Tanaman & Olahraga', emoji: '🎸', keywords: ['hobi', 'koleksi', 'action figure', 'gundam', 'gitar', 'raket', 'bola', 'sepeda', 'mancing', 'umpan', 'tanaman hias', 'pot bunga', 'pupuk', 'kamera', 'gowes'] },
      'shopping.tobacco':     { label: 'Rokok, Vape & Korek', emoji: '🚬', keywords: ['rokok', 'ngerokok', 'vape', 'ngevape', 'liquid', 'pod', 'cartridge', 'coil', 'marlboro', 'sampoerna', 'djarum', 'gudang garam', 'surya', 'esse', 'korek api', 'sebat', 'ngelinting', 'tembakau', 'bako'] },
    },
  },
  // ==========================================
  // 4. TAGIHAN, PULSA & UTILITAS (Yellow / Gold)
  // ==========================================
  utilities: {
    label: 'Tagihan & Utilitas',
    emoji: '💡',
    color: '#CA8A04',
    bgColor: '#FEF9C3',
    darkBgColor: 'rgba(202, 138, 4, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'utilities.electricity': { label: 'Listrik PLN', emoji: '⚡', keywords: ['listrik', 'pln', 'token listrik', 'token', 'kwh', 'tagihan listrik', 'bayar listrik', 'beli token', 'isi token'] },
      'utilities.water':       { label: 'Air Bersih (PDAM)', emoji: '🚰', keywords: ['pdam', 'pam', 'tagihan air', 'bayar air', 'air bersih', 'palyja', 'aetra'] },
      'utilities.internet':    { label: 'Internet & Wi-Fi Rumah', emoji: '🌐', keywords: ['wifi', 'wi-fi', 'internet', 'indihome', 'biznet', 'firstmedia', 'myrepublic', 'cbn', 'iconnet', 'oxygen', 'mnc play', 'starlink', 'tagihan wifi', 'bayar wifi', 'patungan wifi'] },
      'utilities.phone':       { label: 'Pulsa & Paket Data HP', emoji: '📶', keywords: ['pulsa', 'paket data', 'paketan', 'kuota', 'telkomsel', 'indosat', 'im3', 'xl', 'axis', 'tri', 'smartfren', 'byu', 'by.u', 'kartu halo', 'pascabayar', 'isi pulsa', 'beli kuota'] },
      'utilities.gas':         { label: 'Gas LPG', emoji: '🔥', keywords: ['gas', 'lpg', 'elpiji', 'bright gas', 'tabung gas', 'isi gas', 'gas melon', 'tukar gas'] },
      'utilities.ipl':         { label: 'IPL / Iuran RT & Keamanan', emoji: '🏘️', keywords: ['ipl', 'iuran rt', 'iuran rw', 'uang sampah', 'uang keamanan', 'satpam', 'kas rt', 'kebersihan', 'lingkungan', 'ronda', 'iuran warga'] },
      'utilities.tv':          { label: 'TV Kabel & Parabola', emoji: '📡', keywords: ['tv kabel', 'indovision', 'mnc vision', 'transvision', 'nex parabola', 'k-vision'] },
    },
  },
  // ==========================================
  // 5. TEMPAT TINGGAL & RUMAH TANGGA (Teal)
  // ==========================================
  housing: {
    label: 'Tempat Tinggal & Rumah Tangga',
    emoji: '🏠',
    color: '#0D9488',
    bgColor: '#CCFBF1',
    darkBgColor: 'rgba(13, 148, 136, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'housing.rent':        { label: 'Sewa Kost, Kontrakan & Apartemen', emoji: '🔑', keywords: ['kost', 'kos', 'kosan', 'ngekos', 'kontrakan', 'ngontrak', 'sewa rumah', 'sewa apartemen', 'bayar kos', 'bayar kost', 'uang kos', 'uang kost'] },
      'housing.laundry':     { label: 'Laundry & Setrika', emoji: '🧺', keywords: ['laundry', 'londri', 'nglondri', 'cuci baju', 'setrika', 'dry clean', 'cuci sepatu', 'cuci karpet', 'kiloan'] },
      'housing.maid':        { label: 'Gaji ART, Supir & Tukang Kebun', emoji: '🧹', keywords: ['art', 'pembantu', 'asisten rumah tangga', 'mbak', 'bibi', 'tukang kebun', 'supir', 'babysitter', 'gaji art'] },
      'housing.repair':      { label: 'Perbaikan Rumah & Tukang', emoji: '🔨', keywords: ['tukang', 'renovasi', 'cat tembok', 'semen', 'keran bocor', 'perbaikan', 'material', 'bangunan', 'ledeng', 'sedot wc', 'bohlam', 'lampu', 'paku', 'obeng', 'kunci duplikat', 'perkakas'] },
      'housing.ac':          { label: 'Cuci & Servis AC', emoji: '❄️', keywords: ['cuci ac', 'servis ac', 'service ac', 'isi freon', 'bongkar pasang ac'] },
      'housing.furniture':   { label: 'Perabotan & Alat Dapur', emoji: '🛋️', keywords: ['perabot', 'sofa', 'kasur', 'sprei', 'bantal', 'lemari', 'meja', 'kursi', 'ikea', 'informa', 'ace hardware', 'azko', 'panci', 'wajan', 'piring', 'gelas', 'sendok', 'alat masak'] },
      'housing.cleaning':    { label: 'Alat Kebersihan & Detergen', emoji: '🧽', keywords: ['detergen', 'deterjen', 'rinso', 'daia', 'soklin', 'pewangi', 'molto', 'downy', 'sapu', 'pel', 'pembersih lantai', 'wipol', 'bayclin', 'sunlight', 'mama lemon', 'kapur barus', 'baygon', 'kantong sampah', 'sabun cuci piring'] },
    },
  },
  // ==========================================
  // 6. HIBURAN, REKREASI & LANGGANAN (Purple)
  // ==========================================
  entertainment: {
    label: 'Hiburan & Gaya Hidup',
    emoji: '🎬',
    color: '#9333EA',
    bgColor: '#F3E8FF',
    darkBgColor: 'rgba(147, 51, 234, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'entertainment.movie':        { label: 'Bioskop & Film', emoji: '🎟️', keywords: ['bioskop', 'xxi', 'cgv', 'cinepolis', 'nonton', 'tiket film', 'tix id', 'mtix', 'nonton bareng', 'nobar'] },
      'entertainment.streaming':    { label: 'Langganan Streaming', emoji: '📺', keywords: ['netflix', 'spotify', 'youtube premium', 'yt premium', 'disney', 'vidio', 'viu', 'wetv', 'apple music', 'joox', 'hbo', 'prime video', 'loklok', 'patungan netflix', 'patungan spotify'] },
      'entertainment.cloud':        { label: 'Langganan Aplikasi & Cloud', emoji: '☁️', keywords: ['icloud', 'google one', 'gdrive', 'canva', 'chatgpt', 'gemini', 'claude', 'adobe', 'capcut', 'langganan aplikasi', 'domain', 'hosting', 'vpn', 'langganan ai'] },
      'entertainment.game':         { label: 'Top Up Game & Voucher', emoji: '🎮', keywords: ['game', 'top up game', 'topup game', 'diamond', 'mobile legends', 'mlbb', 'free fire', 'pubg', 'valorant', 'genshin', 'steam', 'psn', 'playstation', 'nintendo', 'codashop', 'unipin', 'warnet', 'roblox', 'mabar', 'rental ps'] },
      'entertainment.vacation':     { label: 'Liburan & Tiket Wisata', emoji: '🏖️', keywords: ['liburan', 'wisata', 'jalan-jalan', 'jalan jalan', 'healing', 'dufan', 'ancol', 'taman safari', 'pantai', 'gunung', 'tiket masuk', 'rekreasi', 'piknik', 'camping', 'touring', 'jalan2'] },
      'entertainment.hotel':        { label: 'Hotel & Penginapan', emoji: '🏨', keywords: ['hotel', 'villa', 'vila', 'penginapan', 'staycation', 'traveloka', 'tiket.com', 'agoda', 'airbnb', 'reddoorz', 'oyo', 'resort', 'glamping', 'checkin hotel'] },
      'entertainment.concert':      { label: 'Konser & Pameran', emoji: '🎤', keywords: ['konser', 'tiket konser', 'festival', 'pameran', 'event', 'loket.com', 'gigs', 'nonton konser'] },
      'entertainment.nightlife':    { label: 'Karaoke, Biliar & Hiburan', emoji: '🎱', keywords: ['karaoke', 'karokean', 'inul vizta', 'happy puppy', 'biliar', 'billiard', 'bowling', 'timezone', 'funworld', 'amazone', 'photobox'] },
    },
  },
  // ==========================================
  // 7. KESEHATAN & OLAHRAGA (Red / Coral)
  // ==========================================
  health: {
    label: 'Kesehatan & Kebugaran',
    emoji: '🏥',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    darkBgColor: 'rgba(220, 38, 38, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'health.doctor':    { label: 'Dokter, Klinik & Rumah Sakit', emoji: '🩺', keywords: ['dokter', 'rumah sakit', 'rs', 'klinik', 'puskesmas', 'halodoc', 'alodokter', 'berobat', 'periksa', 'ugd', 'igd', 'rawat jalan', 'rawat inap', 'bidan', 'tebus resep', 'konsul dokter'] },
      'health.medicine':  { label: 'Obat-obatan & Apotek', emoji: '💊', keywords: ['obat', 'apotek', 'apotik', 'kimia farma', 'k24', 'guardian', 'watsons', 'paracetamol', 'antibiotik', 'obat batuk', 'obat flu', 'plester', 'betadine', 'masker medis', 'hansaplast', 'minyak kayu putih', 'beli obat'] },
      'health.vitamin':   { label: 'Vitamin, Suplemen & Herbal', emoji: '🌿', keywords: ['vitamin', 'suplemen', 'blackmores', 'enervon', 'imboost', 'madu', 'tolak angin', 'jamu', 'whey protein', 'creatine'] },
      'health.dental':    { label: 'Dokter Gigi', emoji: '🦷', keywords: ['dokter gigi', 'drg', 'tambal gigi', 'cabut gigi', 'scaling', 'behel', 'pasang behel', 'sakit gigi'] },
      'health.optical':   { label: 'Kacamata & Periksa Mata', emoji: '👓', keywords: ['kacamata', 'optik', 'melawai', 'seis', 'softlens', 'lensa', 'periksa mata', 'tetes mata', 'insto'] },
      'health.lab':       { label: 'Cek Lab & Vaksin', emoji: '🧪', keywords: ['cek darah', 'lab', 'laboratorium', 'prodia', 'medical check up', 'mcu', 'vaksin', 'imunisasi', 'swab', 'rontgen', 'usg'] },
      'health.gym':       { label: 'Gym & Fitness', emoji: '🏋️', keywords: ['gym', 'ngegym', 'fitness', 'yoga', 'pilates', 'zumba', 'personal trainer', 'fithub', 'celebrity fitness', 'fitness first', 'member gym'] },
      'health.sport':     { label: 'Sewa Lapangan & Olahraga', emoji: '🏸', keywords: ['futsal', 'mini soccer', 'minisoccer', 'badminton', 'bulutangkis', 'padel', 'tenis', 'basket', 'renang', 'kolam renang', 'sewa lapangan', 'lari', 'race', 'marathon', 'main futsal', 'main badminton'] },
      'health.massage':   { label: 'Pijat, Refleksi & Spa', emoji: '💆', keywords: ['pijat', 'pijet', 'refleksi', 'spa', 'urut', 'massage', 'bekam', 'fisioterapi', 'tukang urut'] },
    },
  },
  // ==========================================
  // 8. PENDIDIKAN & PENGEMBANGAN DIRI (Cyan / Sky)
  // ==========================================
  education: {
    label: 'Pendidikan & Pengembangan Diri',
    emoji: '📚',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    darkBgColor: 'rgba(2, 132, 199, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'education.tuition':    { label: 'SPP, UKT & Biaya Sekolah', emoji: '🎓', keywords: ['spp', 'ukt', 'uang kuliah', 'uang sekolah', 'uang gedung', 'daftar ulang', 'uang pangkal', 'wisuda', 'skripsi', 'uang kas kelas', 'seragam sekolah', 'bayar spp'] },
      'education.course':     { label: 'Kursus, Bimbel & Bootcamp', emoji: '🧑‍🏫', keywords: ['kursus', 'bimbel', 'les', 'privat', 'bootcamp', 'ruangguru', 'zenius', 'udemy', 'coursera', 'dicoding', 'skill academy', 'kursus inggris'] },
      'education.books':      { label: 'Buku & E-Book', emoji: '📖', keywords: ['buku', 'gramedia', 'novel', 'komik', 'ebook', 'e-book', 'modul', 'lks', 'kamus'] },
      'education.stationery': { label: 'ATK, Fotokopi & Print', emoji: '✏️', keywords: ['atk', 'pulpen', 'pensil', 'kertas', 'fotokopi', 'fotocopy', 'print', 'ngeprint', 'jilid', 'materai', 'map', 'amplop coklat', 'laminating'] },
      'education.exam':       { label: 'Ujian & Sertifikasi', emoji: '📝', keywords: ['toefl', 'ielts', 'sertifikasi', 'ujian', 'tryout', 'utbk', 'snbt', 'cpns'] },
      'education.seminar':    { label: 'Seminar & Workshop', emoji: '🎙️', keywords: ['seminar', 'workshop', 'webinar', 'pelatihan', 'simposium'] },
    },
  },
  // ==========================================
  // 9. KEUANGAN, UTANG, PAJAK & INVESTASI (Indigo)
  // ==========================================
  finance: {
    label: 'Keuangan, Pajak & Investasi',
    emoji: '📈',
    color: '#4F46E5',
    bgColor: '#E0E7FF',
    darkBgColor: 'rgba(79, 70, 229, 0.18)',
    flow: 'EXPENSE',
    subCategories: {
      'finance.saving':     { label: 'Tabungan & Deposito', emoji: '🏦', keywords: ['tabungan', 'nabung', 'menabung', 'deposito', 'celengan', 'dana darurat', 'sinking fund'] },
      'finance.investment': { label: 'Investasi (Saham/Reksadana/Emas/Kripto)', emoji: '📊', keywords: ['saham', 'reksadana', 'reksa dana', 'bibit', 'bareksa', 'ajaib', 'stockbit', 'ipot', 'kripto', 'crypto', 'bitcoin', 'indodax', 'pintu', 'tokocrypto', 'emas', 'antam', 'ubs', 'pegadaian', 'sbn', 'obligasi', 'beli emas', 'cicil emas'] },
      'finance.insurance':  { label: 'Asuransi & BPJS', emoji: '🛡️', keywords: ['bpjs', 'bpjs kesehatan', 'bpjs ketenagakerjaan', 'asuransi', 'prudential', 'allianz', 'aia', 'manulife', 'axa', 'premi', 'bayar bpjs'] },
      'finance.cc':         { label: 'Tagihan Kartu Kredit', emoji: '💳', keywords: ['kartu kredit', 'tagihan cc', 'visa', 'mastercard', 'jcb', 'jenius credit', 'bayar cc'] },
      'finance.paylater':   { label: 'Cicilan Paylater & Pinjol', emoji: '📅', keywords: ['paylater', 'spaylater', 'gopaylater', 'ovo paylater', 'kredivo', 'akulaku', 'indodana', 'pinjol', 'cicilan', 'nyicil', 'bayar cicilan'] },
      'finance.loan':       { label: 'KPR, KKB & Pinjaman Bank', emoji: '📑', keywords: ['kpr', 'angsuran', 'cicilan motor', 'cicilan mobil', 'leasing', 'adira', 'fif', 'baf', 'wom', 'kur', 'kta', 'gadai', 'tebus gadai'] },
      'finance.tax':        { label: 'Pajak & Administrasi Negara', emoji: '🏛️', keywords: ['pajak', 'pph', 'pbb', 'stnk', 'samsat', 'pajak motor', 'pajak mobil', 'npwp', 'perpanjang sim', 'buat sim', 'skck', 'paspor', 'imigrasi', 'akta', 'kk', 'ktp'] },
      'finance.admin':      { label: 'Biaya Admin Bank & Transfer', emoji: '🧾', keywords: ['biaya admin', 'admin bank', 'biaya transfer', 'bi-fast', 'bifast', 'admin topup', 'materai elektronik', 'e-materai', 'biaya bulanan bank', 'potongan admin'] },
      'finance.lend':       { label: 'Meminjamkan Uang / Kasbon / Talangan', emoji: '🤲', keywords: ['pinjamin', 'minjemin', 'kasbon', 'piutang', 'talangin', 'nalangin', 'utangin', 'dipinjam', 'dipinjem'] },
      'finance.paydebt':    { label: 'Bayar Utang Pribadi', emoji: '📉', keywords: ['bayar utang', 'bayar hutang', 'lunasin utang', 'ganti uang', 'balikin duit', 'bayar talangan', 'bayar kasbon'] },
      'finance.ewallet':    { label: 'Top Up E-Wallet', emoji: '📲', keywords: ['topup gopay', 'topup ovo', 'topup dana', 'topup shopeepay', 'topup linkaja', 'isi saldo', 'top up e-wallet', 'isi dana', 'isi gopay', 'isi ovo', 'topup'] },
      'finance.transfer':   { label: 'Transfer & Tarik Tunai ATM', emoji: '🔄', keywords: ['transfer', 'tf', 'pindah dana', 'tarik tunai', 'setor tunai', 'ambil uang', 'atm', 'qris', 'bca', 'mandiri', 'bni', 'bri', 'bsi', 'seabank', 'jago', 'blu', 'jenius'] },
    },
  },
  // ==========================================
  // 10. SOSIAL, KELUARGA & KEAGAMAAN (Fuchsia / Violet)
  // ==========================================
  social: {
    label: 'Sosial, Keluarga & Amal',
    emoji: '🤝',
    color: '#C026D3',
    bgColor: '#FAE8FF',
    darkBgColor: 'rgba(192, 38, 211, 0.18)',
    flow: 'ALL',
    subCategories: {
      'social.zakat':     { label: 'Zakat, Infaq, Sedekah & Perpuluhan', emoji: '🕌', keywords: ['zakat', 'zakat fitrah', 'zakat mal', 'infaq', 'infak', 'sedekah', 'shodaqoh', 'amal', 'kotak amal', 'jumat berkah', 'perpuluhan', 'kolekte', 'gereja', 'masjid', 'mushola', 'panti asuhan'] },
      'social.donation':  { label: 'Donasi Sosial & Bencana', emoji: '❤️', keywords: ['donasi', 'kitabisa', 'baznas', 'dompet dhuafa', 'rumah zakat', 'sumbangan', 'galang dana', 'patungan sosial', 'kencleng'] },
      'social.qurban':    { label: 'Kurban, Akikah & Ibadah', emoji: '🐐', keywords: ['kurban', 'qurban', 'akikah', 'aqiqah', 'haji', 'umroh', 'manasik'] },
      'social.family':    { label: 'Kiriman Orang Tua & Uang Saku', emoji: '👨‍👩‍👧‍👦', keywords: ['orang tua', 'ortu', 'ibu', 'ayah', 'mama', 'papa', 'bapak', 'emak', 'istri', 'suami', 'anak', 'adik', 'kakak', 'uang saku', 'uang jajan anak', 'nafkah', 'bulanan istri', 'tf mama', 'tf ibu', 'kiriman kampung', 'sangoni', 'mom', 'mother', 'dad', 'father', 'brother', 'sister', 'gave me', 'gave'] },
      'social.wedding':   { label: 'Kondangan & Amplop', emoji: '💌', keywords: ['kondangan', 'amplop', 'nikahan', 'pernikahan', 'undangan', 'sumbangan nikah', 'buwuh', 'nyumbang', 'sumbangan hajatan'] },
      'social.gift':      { label: 'Hadiah, Kado & Parsel', emoji: '🎁', keywords: ['kado', 'hadiah', 'ulang tahun', 'ultah', 'parsel', 'parcel', 'hampers', 'bunga', 'buket', 'traktir', 'nraktir', 'gift', 'present', 'jajanin'] },
      'social.mourning':  { label: 'Uang Duka & Melayat', emoji: '💐', keywords: ['melayat', 'uang duka', 'takziah', 'jenguk', 'besuk', 'belasungkawa'] },
      'social.gathering': { label: 'Arisan, Reuni & Patungan', emoji: '🥂', keywords: ['arisan', 'patungan', 'split bill', 'reuni', 'bukber', 'halal bihalal', 'kas kantor', 'saweran'] },
    },
  },
  // ==========================================
  // 11. BISNIS & OPERASIONAL USAHA (Slate)
  // ==========================================
  business: {
    label: 'Bisnis & Pekerjaan',
    emoji: '💼',
    color: '#475569',
    bgColor: '#F1F5F9',
    darkBgColor: 'rgba(100, 116, 139, 0.22)',
    flow: 'EXPENSE',
    subCategories: {
      'business.stock':     { label: 'Stok Barang & Bahan Baku', emoji: '📦', keywords: ['kulakan', 'kulak', 'stok barang', 'bahan baku', 'supplier', 'grosir', 'modal usaha', 'reseller', 'dropship', 'restock'] },
      'business.ads':       { label: 'Iklan & Pemasaran', emoji: '📣', keywords: ['iklan', 'ads', 'fb ads', 'meta ads', 'tiktok ads', 'google ads', 'shopee ads', 'endorse', 'promosi', 'brosur', 'spanduk', 'banner'] },
      'business.shipping':  { label: 'Ongkos Kirim & Ekspedisi', emoji: '🚚', keywords: ['ongkir', 'jne', 'jnt', 'j&t', 'sicepat', 'anteraja', 'pos indonesia', 'tiki', 'wahana', 'lion parcel', 'gosend', 'grabexpress', 'lalamove', 'ekspedisi', 'packing', 'bubble wrap', 'lakban', 'kardus', 'kirim paket'] },
      'business.salary':    { label: 'Gaji Karyawan & Upah', emoji: '👥', keywords: ['gaji karyawan', 'upah pekerja', 'lembur karyawan', 'bonus karyawan', 'thr karyawan'] },
      'business.reimburse': { label: 'Reimburse & Dinas Kantor', emoji: '🗂️', keywords: ['reimburse', 'dinas', 'perjalanan dinas', 'sppd', 'keperluan kantor', 'entertain klien'] },
    },
  },
  // ==========================================
  // 12. PEMASUKAN (Emerald / Green)
  // ==========================================
  income: {
    label: 'Pemasukan',
    emoji: '💰',
    color: '#059669',
    bgColor: '#D1FAE5',
    darkBgColor: 'rgba(5, 150, 105, 0.18)',
    flow: 'INCOME',
    subCategories: {
      'income.salary':      { label: 'Gaji Bulanan', emoji: '💼', keywords: ['gaji', 'gajian', 'salary', 'upah', 'honor', 'payroll', 'gaji pokok', 'terima gaji', 'income', 'revenue', 'rapelan', 'pesangon'] },
      'income.allowance':   { label: 'Tunjangan & Lembur', emoji: '💵', keywords: ['tunjangan', 'lembur', 'overtime', 'uang makan', 'uang transport', 'insentif hadir', 'uang saku dinas'] },
      'income.bonus':       { label: 'Bonus & THR', emoji: '🎉', keywords: ['bonus', 'thr', 'tunjangan hari raya', 'insentif', 'komisi', 'gaji 13', 'tantiem', 'dapat thr', 'closing'] },
      'income.freelance':   { label: 'Freelance & Sampingan', emoji: '💻', keywords: ['freelance', 'project', 'proyek', 'side hustle', 'sampingan', 'jasa', 'dp proyek', 'pelunasan proyek', 'fee', 'cair proyek', 'ngobjek'] },
      'income.business':    { label: 'Omzet & Laba Bisnis', emoji: '🏪', keywords: ['omzet', 'omset', 'penjualan', 'jualan', 'laba', 'untung', 'pencairan shopee', 'pencairan tokopedia', 'pencairan tiktok', 'settlement qris', 'hasil dagang', 'tarik saldo toko', 'cuan jualan'] },
      'income.investment':  { label: 'Profit Investasi & Dividen', emoji: '📈', keywords: ['dividen', 'profit saham', 'cuan', 'jual emas', 'kupon obligasi', 'sbn', 'pencairan bibit', 'withdraw kripto', 'profit trading'] },
      'income.interest':    { label: 'Bunga Bank & Cashback', emoji: '🪙', keywords: ['bunga bank', 'bunga deposito', 'cashback', 'reward', 'bagi hasil', 'nisbah'] },
      'income.rental':      { label: 'Pendapatan Sewa', emoji: '🏢', keywords: ['terima sewa', 'uang kost', 'sewa ruko', 'sewa mobil', 'bayaran kos'] },
      'income.gift':        { label: 'Hadiah, Angpao & Pemberian', emoji: '🧧', keywords: ['angpao', 'dikasih', 'pemberian', 'hadiah uang', 'uang saku', 'salam tempel', 'kiriman orang tua', 'disangoni'] },
      'income.reimburse':   { label: 'Pencairan Reimburse & Klaim', emoji: '📥', keywords: ['reimburse cair', 'klaim asuransi', 'penggantian', 'jht cair', 'pencairan bpjs'] },
      'income.refund':      { label: 'Refund & Batal Pesanan', emoji: '↩️', keywords: ['refund', 'pengembalian dana', 'batal pesanan', 'retur', 'kembalian', 'balikan', 'cashback gagal'] },
      'income.debt_paid':   { label: 'Pelunasan Piutang / Bayar Kasbon', emoji: '🤝', keywords: ['bayar utang', 'lunas utang', 'balikin uang', 'ganti talangan', 'bayar kasbon', 'transfer balik', 'tf balik', 'dibayar utang'] },
      'income.scholarship': { label: 'Beasiswa & Bansos', emoji: '🎖️', keywords: ['beasiswa', 'kip', 'lpdp', 'bansos', 'blt', 'prakerja', 'bantuan pemerintah'] },
      'income.sell_used':   { label: 'Jual Barang Bekas (Preloved)', emoji: '🏷️', keywords: ['jual bekas', 'preloved', 'loak', 'olx', 'carousell', 'jual hp', 'jual motor', 'laku terjual'] },
      'income.other':       { label: 'Pemasukan Lainnya', emoji: '✨', keywords: ['pemasukan lain', 'uang masuk', 'dapet duit', 'dapat duit', 'nemu uang', 'rezeki', 'tips', 'uang tip'] },
    },
  },
  // ==========================================
  // 13. LAINNYA & KOREKSI SALDO (Neutral Gray)
  // ==========================================
  other: {
    label: 'Lainnya & Penyesuaian',
    emoji: '📌',
    color: '#4B5563',
    bgColor: '#F3F4F6',
    darkBgColor: 'rgba(107, 114, 128, 0.22)',
    flow: 'ALL',
    subCategories: {
      'other.adjustment':    { label: 'Koreksi & Penyesuaian Saldo', emoji: '⚖️', keywords: ['koreksi', 'selisih', 'penyesuaian saldo', 'opname', 'pembulatan'] },
      'other.fine':          { label: 'Tilang, Denda & Sanksi', emoji: '🚨', keywords: ['tilang', 'etle', 'e-tle', 'denda', 'sanksi', 'telat bayar', 'kena tilang'] },
      'other.loss':          { label: 'Uang Hilang / Tercecer', emoji: '💸', keywords: ['hilang', 'jatuh', 'kecopetan', 'ketipu', 'penipuan', 'scam', 'dicopet', 'kecurian', 'boncos'] },
      'other.uncategorized': { label: 'Belum Dikategorikan', emoji: '❓', keywords: ['lainnya', 'lain-lain', 'dll', 'misc', 'umum'] },
    },
  },
};

export function getEmoji(categoryKey: string): string {
  const [mainKey] = categoryKey.split('.');
  return CATEGORY_MAP[mainKey]?.subCategories?.[categoryKey]?.emoji
    ?? CATEGORY_MAP[categoryKey]?.emoji
    ?? CATEGORY_MAP[mainKey]?.emoji
    ?? '❓';
}

export function getLabel(categoryKey: string): string {
  const [mainKey] = categoryKey.split('.');
  return CATEGORY_MAP[mainKey]?.subCategories?.[categoryKey]?.label
    ?? CATEGORY_MAP[categoryKey]?.label
    ?? categoryKey;
}

interface SmartEmojiRule {
  categoryPrefix: string;
  keywords: string[];
  emoji: string;
}

const ITEM_EMOJI_OVERRIDES: SmartEmojiRule[] = [
  // Makanan & Minuman
  { categoryPrefix: 'food.', keywords: ['pizza', 'phd', 'dominos'], emoji: '🍕' },
  { categoryPrefix: 'food.', keywords: ['sushi', 'sashimi'], emoji: '🍣' },
  { categoryPrefix: 'food.', keywords: ['kentang goreng', 'french fries'], emoji: '🍟' },
  { categoryPrefix: 'food.', keywords: ['sate', 'cilok', 'cilor', 'pentol'], emoji: '🍢' },
  { categoryPrefix: 'food.noodles', keywords: ['bakso', 'baso', 'ngebakso', 'soto', 'rawon', 'sup', 'sop', 'coto', 'konro'], emoji: '🍲' },
  { categoryPrefix: 'food.', keywords: ['donat', 'jco', 'dunkin'], emoji: '🍩' },
  { categoryPrefix: 'food.bakery', keywords: ['tart', 'kue ulang tahun', 'bolu', 'brownies'], emoji: '🎂' },
  { categoryPrefix: 'food.', keywords: ['es krim', 'ice cream', 'gelato'], emoji: '🍨' },
  { categoryPrefix: 'food.', keywords: ['coklat', 'cokelat'], emoji: '🍫' },
  { categoryPrefix: 'food.', keywords: ['dimsum', 'siomay', 'pangsit'], emoji: '🥟' },
  { categoryPrefix: 'food.', keywords: ['telur', 'telor'], emoji: '🥚' },
  { categoryPrefix: 'food.', keywords: ['ayam geprek', 'ayam goreng', 'ayam bakar', 'kfc', 'mcd'], emoji: '🍗' },
  { categoryPrefix: 'food.fruit', keywords: ['pisang'], emoji: '🍌' },
  { categoryPrefix: 'food.fruit', keywords: ['semangka'], emoji: '🍉' },
  { categoryPrefix: 'food.fruit', keywords: ['alpukat'], emoji: '🥑' },
  { categoryPrefix: 'food.fruit', keywords: ['anggur'], emoji: '🍇' },
  { categoryPrefix: 'food.fruit', keywords: ['mangga'], emoji: '🥭' },
  { categoryPrefix: 'food.fruit', keywords: ['sayur', 'sayuran', 'tukang sayur'], emoji: '🥬' },
  { categoryPrefix: 'food.boba', keywords: ['es kelapa', 'kelapa muda'], emoji: '🥥' },
  { categoryPrefix: 'food.boba', keywords: ['jus', 'juice'], emoji: '🧃' },

  // Belanja & Hewan Peliharaan
  { categoryPrefix: 'shopping.pet', keywords: ['kucing', 'whiskas', 'pasir kucing'], emoji: '🐱' },
  { categoryPrefix: 'shopping.pet', keywords: ['anjing', 'dog food'], emoji: '🐶' },
  { categoryPrefix: 'shopping.pet', keywords: ['ikan', 'pelet'], emoji: '🐟' },
  { categoryPrefix: 'shopping.hobby', keywords: ['sepeda', 'gowes'], emoji: '🚲' },
  { categoryPrefix: 'shopping.hobby', keywords: ['kamera', 'lensa'], emoji: '📷' },
  { categoryPrefix: 'shopping.hobby', keywords: ['tanaman', 'pot bunga', 'pupuk'], emoji: '🌱' },
  { categoryPrefix: 'shopping.hobby', keywords: ['mancing', 'umpan'], emoji: '🎣' },
  { categoryPrefix: 'shopping.gadget', keywords: ['laptop', 'macbook'], emoji: '💻' },
  { categoryPrefix: 'shopping.gadget', keywords: ['earphone', 'tws', 'headset'], emoji: '🎧' },
  { categoryPrefix: 'shopping.clothes', keywords: ['celana', 'jeans'], emoji: '👖' },
  { categoryPrefix: 'shopping.clothes', keywords: ['gamis', 'dress', 'rok'], emoji: '👗' },
  { categoryPrefix: 'shopping.shoes', keywords: ['tas', 'ransel', 'totebag', 'slingbag'], emoji: '🎒' },
  { categoryPrefix: 'shopping.shoes', keywords: ['dompet'], emoji: '👛' },

  // Transportasi
  { categoryPrefix: 'transport.ojol', keywords: ['becak', 'bajaj', 'bentor'], emoji: '🛺' },

  // Kesehatan & Olahraga
  { categoryPrefix: 'health.sport', keywords: ['futsal', 'mini soccer', 'minisoccer', 'bola'], emoji: '⚽' },
  { categoryPrefix: 'health.sport', keywords: ['renang', 'kolam renang'], emoji: '🏊' },
  { categoryPrefix: 'health.sport', keywords: ['lari', 'marathon', 'race'], emoji: '🏃' },
  { categoryPrefix: 'health.sport', keywords: ['basket'], emoji: '🏀' },
];

/**
 * Mengembalikan emoji spesifik berdasarkan kata kunci item pada `rawText` jika cocok,
 * dan kembali ke emoji default kategori jika tidak ada override spesifik.
 */
export function getSmartEmoji(categoryKey: string, rawText?: string): string {
  const defaultEmoji = getEmoji(categoryKey);
  if (!rawText || !rawText.trim()) return defaultEmoji;

  const normalized = rawText.toLowerCase();
  for (const rule of ITEM_EMOJI_OVERRIDES) {
    if (!categoryKey.startsWith(rule.categoryPrefix)) continue;

    for (const kw of rule.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|\\s|[^a-z0-9])${escaped}(?:$|\\s|[^a-z0-9])`, 'i');
      if (regex.test(normalized)) {
        return rule.emoji;
      }
    }
  }

  return defaultEmoji;
}

export function getCategoryStyle(categoryKey: string, rawText?: string): CategoryStyle {
  const [mainKey] = categoryKey.split('.');
  const mainMeta = CATEGORY_MAP[mainKey] ?? CATEGORY_MAP.other;
  return {
    emoji: getSmartEmoji(categoryKey, rawText),
    label: getLabel(categoryKey),
    color: mainMeta.color,
    bgColor: mainMeta.bgColor,
    darkBgColor: mainMeta.darkBgColor,
  };
}

export function detectCategory(text: string, flow: TransactionFlow = 'ALL'): string {
  const normalizedText = text.toLowerCase().trim();
  if (!normalizedText) return 'other.uncategorized';

  let bestCategory = 'other.uncategorized';
  let highestScore = 0;

  for (const [, mainMeta] of Object.entries(CATEGORY_MAP)) {
    if (!mainMeta.subCategories) continue;

    if (flow !== 'ALL' && mainMeta.flow && mainMeta.flow !== 'ALL' && mainMeta.flow !== flow) {
      continue;
    }

    for (const [subKey, subMeta] of Object.entries(mainMeta.subCategories)) {
      if (!subMeta.keywords) continue;

      for (const kw of subMeta.keywords) {
        const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(?:^|\\s|[^a-z0-9])${escapedKw}(?:$|\\s|[^a-z0-9])`, 'i');

        if (regex.test(normalizedText)) {
          const wordCount = kw.split(/\s+/).length;
          const score = kw.length + (wordCount * 6);

          if (score > highestScore) {
            highestScore = score;
            bestCategory = subKey;
          }
        }
      }
    }
  }

  return bestCategory;
}
