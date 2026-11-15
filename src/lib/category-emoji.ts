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

export interface CategoryOptionItem {
  key: string;
  label: string;
  emoji: string;
  mainKey: string;
  mainLabel: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  flow: TransactionFlow;
}

export interface CategoryOptionGroup {
  key: string;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  flow: TransactionFlow;
  items: CategoryOptionItem[];
}

export const CATEGORY_MAP: Record<string, CategoryMeta> = {
  food: {
    label: 'Makanan & Minuman', emoji: '🍽️', color: '#D97706', bgColor: '#FEF3C7', darkBgColor: 'rgba(217, 119, 6, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'food.breakfast':  { label: 'Sarapan Pagi', emoji: '🍳', keywords: ['sarapan', 'sarpan', 'bubur', 'burjo', 'lontong', 'nasi uduk', 'nasi kuning', 'roti bakar', 'ketoprak', 'gorengan pagi'] },
      'food.lunch':      { label: 'Makan Siang', emoji: '🍱', keywords: ['makan siang', 'maksi', 'lunch', 'prasmanan', 'nasi rames', 'nasi campur', 'nasi kotak', 'nasi box'] },
      'food.dinner':     { label: 'Makan Malam', emoji: '🍽️', keywords: ['makan malam', 'makmal', 'dinner', 'pecel lele', 'nasi goreng', 'nasgor', 'sate', 'angkringan', 'makan', 'mam', 'maem', 'kuliner', 'food', 'meal', 'resto'] },
      'food.rice':       { label: 'Nasi & Lauk Pauk', emoji: '🍚', keywords: ['nasi', 'padang', 'warteg', 'ayam geprek', 'geprek', 'lalapan', 'bebek', 'kantin', 'food court', 'rendang', 'gulai', 'ayam bakar'] },
      'food.noodles':    { label: 'Mie, Bakso & Soto', emoji: '🍜', keywords: ['mie', 'mi ayam', 'bakso', 'baso', 'soto', 'ramen', 'seblak', 'rawon', 'bakmi', 'kwetiau', 'bihun', 'pangsit', 'gacoan', 'indomie', 'warmindo'] },
      'food.fastfood':   { label: 'Makanan Cepat Saji', emoji: '🍔', keywords: ['burger', 'pizza', 'kfc', 'mcd', 'hokben', 'fast food', 'kentang goreng', 'mcdonalds', 'burger king', 'dominos', 'sushi'] },
      'food.seafood':    { label: 'Seafood & Ikan Bakar', emoji: '🦐', keywords: ['seafood', 'ikan bakar', 'cumi', 'udang', 'kepiting', 'kerang', 'gurame', 'pempek'] },
      'food.coffee':     { label: 'Kopi & Kafe', emoji: '☕', keywords: ['kopi', 'ngopi', 'coffee', 'starbucks', 'sbux', 'kenangan', 'janji jiwa', 'fore', 'tomoro', 'latte', 'americano', 'kafe', 'cafe', 'nongkrong', 'warkop'] },
      'food.boba':       { label: 'Teh, Boba & Jus', emoji: '🧋', keywords: ['boba', 'es teh', 'esteh', 'jus', 'mixue', 'chatime', 'haus', 'es jeruk', 'minuman', 'minum', 'teh tarik', 'matcha', 'es campur'] },
      'food.water':      { label: 'Air Mineral & Galon', emoji: '💧', keywords: ['galon', 'aqua', 'le minerale', 'air minum', 'air galon', 'cleo', 'vit', 'air putih'] },
      'food.bakery':     { label: 'Roti, Kue & Pastry', emoji: '🥐', keywords: ['roti', 'kue', 'bakery', 'donat', 'jco', 'dunkin', 'holland', 'martabak', 'terang bulan', 'bolu', 'croissant', 'brownies'] },
      'food.snack':      { label: 'Camilan & Jajanan', emoji: '🍿', keywords: ['camilan', 'cemilan', 'ngemil', 'snack', 'gorengan', 'cilok', 'cireng', 'cimol', 'siomay', 'batagor', 'keripik', 'es krim', 'jajan', 'tahu bulat', 'takjil', 'cilor', 'permen', 'kacang', 'kuaci', 'coklat', 'cokelat', 'chiki', 'taro'] },
      'food.fruit':      { label: 'Buah & Sayur Segar', emoji: '🍎', keywords: ['buah', 'sayur', 'sayuran', 'pisang', 'apel', 'jeruk', 'alpukat', 'mangga', 'semangka', 'tukang sayur'] },
      'food.grocery':    { label: 'Belanja Dapur & Sembako', emoji: '🛒', keywords: ['sembako', 'beras', 'minyak goreng', 'migor', 'telur', 'telor', 'gula', 'indomaret', 'alfamart', 'supermarket', 'pasar', 'bumbu dapur', 'daging', 'ayam mentah'] },
      'food.delivery':   { label: 'Pesan Antar Makanan', emoji: '🛵', keywords: ['gofood', 'grabfood', 'shopeefood', 'ongkir makanan', 'delivery', 'pesan antar'] },
    },
  },
  transport: {
    label: 'Transportasi', emoji: '🚗', color: '#2563EB', bgColor: '#DBEAFE', darkBgColor: 'rgba(37, 99, 235, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'transport.ojol':       { label: 'Ojek Online & Tradisional', emoji: '🏍️', keywords: ['gojek', 'goride', 'grabbike', 'maxim', 'indriver', 'ojek', 'ojol', 'becak', 'bajaj'] },
      'transport.taxionline': { label: 'Taksi Online & Konvensional', emoji: '🚕', keywords: ['gocar', 'grabcar', 'taksi online', 'bluebird', 'taksi'] },
      'transport.fuel':       { label: 'Bensin / BBM', emoji: '⛽', keywords: ['bensin', 'bbm', 'pertalite', 'pertamax', 'solar', 'shell', 'spbu', 'pom bensin', 'isi bensin'] },
      'transport.parking':    { label: 'Parkir', emoji: '🅿️', keywords: ['parkir', 'tukang parkir', 'jukir', 'karcis parkir'] },
      'transport.toll':       { label: 'Tol & E-Toll', emoji: '🛣️', keywords: ['tol', 'etoll', 'e-toll', 'flazz', 'emoney', 'brizzi', 'tapcash'] },
      'transport.bus':        { label: 'Bus Kota & Angkot', emoji: '🚌', keywords: ['bus', 'bis', 'transjakarta', 'angkot', 'mikrolet', 'damri'] },
      'transport.train':      { label: 'KRL, MRT & LRT', emoji: '🚆', keywords: ['krl', 'commuter', 'mrt', 'lrt', 'kci'] },
      'transport.flight':     { label: 'Tiket Pesawat', emoji: '✈️', keywords: ['pesawat', 'tiket pesawat', 'garuda', 'lion air', 'citilink', 'airasia', 'bandara'] },
      'transport.service':    { label: 'Servis & Tambal Ban', emoji: '🔧', keywords: ['servis', 'bengkel', 'ganti oli', 'oli', 'tambal ban', 'isi angin', 'aki', 'sparepart'] },
      'transport.wash':       { label: 'Cuci Kendaraan', emoji: '🚿', keywords: ['cuci motor', 'cuci mobil', 'steam motor', 'steam mobil', 'car wash', 'doorsmeer'] },
    },
  },
  shopping: {
    label: 'Belanja & Kebutuhan', emoji: '🛍️', color: '#DB2777', bgColor: '#FCE7F3', darkBgColor: 'rgba(219, 39, 119, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'shopping.clothes':     { label: 'Pakaian & Fashion', emoji: '👕', keywords: ['baju', 'celana', 'kaos', 'kemeja', 'jaket', 'hoodie', 'gamis', 'hijab', 'pakaian', 'uniqlo', 'zara'] },
      'shopping.shoes':       { label: 'Sepatu, Sandal & Tas', emoji: '👟', keywords: ['sepatu', 'sandal', 'sendal', 'tas', 'ransel', 'dompet', 'sneakers'] },
      'shopping.skincare':    { label: 'Skincare & Perawatan', emoji: '🧴', keywords: ['skincare', 'sunscreen', 'sabun muka', 'serum', 'moisturizer', 'wardah', 'skintific'] },
      'shopping.makeup':      { label: 'Kosmetik & Parfum', emoji: '💄', keywords: ['makeup', 'lipstik', 'bedak', 'kosmetik', 'parfum', 'minyak wangi'] },
      'shopping.toiletries':  { label: 'Perlengkapan Mandi', emoji: '🪥', keywords: ['sabun', 'sampo', 'odol', 'pasta gigi', 'sikat gigi', 'deodoran', 'tisu', 'pembalut'] },
      'shopping.barber':      { label: 'Barbershop & Salon', emoji: '💇', keywords: ['potong rambut', 'cukur', 'barbershop', 'salon', 'creambath', 'haircut'] },
      'shopping.gadget':      { label: 'Elektronik & Gadget', emoji: '📱', keywords: ['hp', 'handphone', 'iphone', 'samsung', 'laptop', 'charger', 'earphone', 'tws', 'headset', 'powerbank'] },
      'shopping.ecommerce':   { label: 'Belanja Online & Paket', emoji: '📦', keywords: ['shopee', 'tokopedia', 'tokped', 'lazada', 'tiktok shop', 'paket', 'cod', 'olshop', 'checkout'] },
      'shopping.baby':        { label: 'Kebutuhan Bayi & Anak', emoji: '🍼', keywords: ['popok', 'pampers', 'susu formula', 'sufor', 'baju bayi', 'mainan anak'] },
      'shopping.pet':         { label: 'Kebutuhan Hewan', emoji: '🐾', keywords: ['kucing', 'anjing', 'whiskas', 'pasir kucing', 'petshop', 'grooming', 'anabul'] },
      'shopping.hobby':       { label: 'Hobi & Olahraga', emoji: '🎸', keywords: ['hobi', 'koleksi', 'gitar', 'raket', 'bola', 'sepeda', 'mancing', 'tanaman', 'pupuk', 'kamera'] },
      'shopping.tobacco':     { label: 'Rokok & Vape', emoji: '🚬', keywords: ['rokok', 'ngerokok', 'vape', 'liquid', 'marlboro', 'sampoerna', 'djarum', 'korek api'] },
    },
  },
  utilities: {
    label: 'Tagihan & Utilitas', emoji: '💡', color: '#CA8A04', bgColor: '#FEF9C3', darkBgColor: 'rgba(202, 138, 4, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'utilities.electricity': { label: 'Listrik PLN', emoji: '⚡', keywords: ['listrik', 'pln', 'token listrik', 'token', 'kwh', 'bayar listrik'] },
      'utilities.water':       { label: 'Air Bersih (PDAM)', emoji: '🚰', keywords: ['pdam', 'pam', 'tagihan air', 'bayar air'] },
      'utilities.internet':    { label: 'Internet & Wi-Fi', emoji: '🌐', keywords: ['wifi', 'internet', 'indihome', 'biznet', 'firstmedia', 'myrepublic', 'bayar wifi'] },
      'utilities.phone':       { label: 'Pulsa & Paket Data', emoji: '📶', keywords: ['pulsa', 'paket data', 'kuota', 'telkomsel', 'indosat', 'xl', 'axis', 'tri', 'smartfren', 'isi pulsa'] },
      'utilities.gas':         { label: 'Gas LPG', emoji: '🔥', keywords: ['gas', 'lpg', 'elpiji', 'bright gas', 'tabung gas', 'isi gas', 'gas melon'] },
      'utilities.ipl':         { label: 'IPL & Iuran Keamanan', emoji: '🏘️', keywords: ['ipl', 'iuran rt', 'iuran rw', 'uang sampah', 'uang keamanan', 'satpam'] },
    },
  },
  housing: {
    label: 'Rumah Tangga', emoji: '🏠', color: '#0D9488', bgColor: '#CCFBF1', darkBgColor: 'rgba(13, 148, 136, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'housing.rent':        { label: 'Sewa Kost & Kontrakan', emoji: '🔑', keywords: ['kost', 'kos', 'kosan', 'kontrakan', 'sewa rumah', 'bayar kos'] },
      'housing.laundry':     { label: 'Laundry & Setrika', emoji: '🧺', keywords: ['laundry', 'londri', 'cuci baju', 'setrika', 'kiloan'] },
      'housing.maid':        { label: 'Gaji ART & Supir', emoji: '🧹', keywords: ['art', 'pembantu', 'asisten rumah tangga', 'tukang kebun', 'supir'] },
      'housing.repair':      { label: 'Perbaikan & Tukang', emoji: '🔨', keywords: ['tukang', 'renovasi', 'cat tembok', 'semen', 'perbaikan', 'bohlam', 'lampu', 'paku'] },
      'housing.furniture':   { label: 'Perabotan & Alat Dapur', emoji: '🛋️', keywords: ['perabot', 'sofa', 'kasur', 'lemari', 'meja', 'kursi', 'ikea', 'informa', 'panci', 'wajan'] },
      'housing.cleaning':    { label: 'Alat Kebersihan & Detergen', emoji: '🧽', keywords: ['detergen', 'deterjen', 'rinso', 'soklin', 'pewangi', 'sapu', 'pel', 'pembersih lantai'] },
    },
  },
  entertainment: {
    label: 'Hiburan & Gaya Hidup', emoji: '🎬', color: '#9333EA', bgColor: '#F3E8FF', darkBgColor: 'rgba(147, 51, 234, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'entertainment.movie':        { label: 'Bioskop & Film', emoji: '🎟️', keywords: ['bioskop', 'xxi', 'cgv', 'nonton', 'tiket film', 'tix id'] },
      'entertainment.streaming':    { label: 'Langganan Streaming', emoji: '📺', keywords: ['netflix', 'spotify', 'youtube premium', 'disney', 'vidio', 'viu'] },
      'entertainment.cloud':        { label: 'Langganan Aplikasi & Cloud', emoji: '☁️', keywords: ['icloud', 'google one', 'canva', 'chatgpt', 'adobe', 'domain', 'hosting', 'vpn'] },
      'entertainment.game':         { label: 'Top Up Game', emoji: '🎮', keywords: ['game', 'top up game', 'diamond', 'mobile legends', 'mlbb', 'free fire', 'pubg', 'steam', 'psn', 'mabar'] },
      'entertainment.vacation':     { label: 'Liburan & Wisata', emoji: '🏖️', keywords: ['liburan', 'wisata', 'jalan-jalan', 'healing', 'dufan', 'ancol', 'taman safari', 'tiket masuk'] },
      'entertainment.hotel':        { label: 'Hotel & Penginapan', emoji: '🏨', keywords: ['hotel', 'villa', 'penginapan', 'staycation', 'traveloka', 'tiket.com', 'airbnb', 'reddoorz'] },
      'entertainment.concert':      { label: 'Konser & Pameran', emoji: '🎤', keywords: ['konser', 'tiket konser', 'festival', 'pameran', 'event'] },
      'entertainment.nightlife':    { label: 'Karaoke & Hiburan', emoji: '🎱', keywords: ['karaoke', 'biliar', 'bowling', 'timezone', 'funworld'] },
    },
  },
  health: {
    label: 'Kesehatan & Kebugaran', emoji: '🏥', color: '#DC2626', bgColor: '#FEE2E2', darkBgColor: 'rgba(220, 38, 38, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'health.doctor':    { label: 'Dokter & Klinik', emoji: '🩺', keywords: ['dokter', 'rumah sakit', 'rs', 'klinik', 'puskesmas', 'halodoc', 'berobat', 'periksa'] },
      'health.medicine':  { label: 'Obat & Apotek', emoji: '💊', keywords: ['obat', 'apotek', 'kimia farma', 'k24', 'guardian', 'paracetamol', 'obat batuk'] },
      'health.vitamin':   { label: 'Vitamin & Suplemen', emoji: '🌿', keywords: ['vitamin', 'suplemen', 'blackmores', 'enervon', 'imboost', 'madu', 'tolak angin'] },
      'health.dental':    { label: 'Dokter Gigi', emoji: '🦷', keywords: ['dokter gigi', 'tambal gigi', 'cabut gigi', 'behel'] },
      'health.lab':       { label: 'Cek Lab & Vaksin', emoji: '🧪', keywords: ['cek darah', 'lab', 'medical check up', 'mcu', 'vaksin', 'rontgen'] },
      'health.gym':       { label: 'Gym & Fitness', emoji: '🏋️', keywords: ['gym', 'ngegym', 'fitness', 'yoga', 'pilates', 'personal trainer'] },
      'health.sport':     { label: 'Olahraga & Sewa Lapangan', emoji: '🏸', keywords: ['futsal', 'badminton', 'padel', 'tenis', 'basket', 'renang', 'sewa lapangan', 'lari'] },
      'health.massage':   { label: 'Pijat & Spa', emoji: '💆', keywords: ['pijat', 'refleksi', 'spa', 'urut', 'massage', 'bekam'] },
    },
  },
  education: {
    label: 'Pendidikan', emoji: '📚', color: '#0284C7', bgColor: '#E0F2FE', darkBgColor: 'rgba(2, 132, 199, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'education.tuition':    { label: 'SPP & Uang Kuliah', emoji: '🎓', keywords: ['spp', 'ukt', 'uang kuliah', 'uang sekolah', 'uang gedung', 'daftar ulang', 'wisuda'] },
      'education.course':     { label: 'Kursus & Bimbel', emoji: '🧑‍🏫', keywords: ['kursus', 'bimbel', 'les', 'privat', 'bootcamp', 'ruangguru', 'zenius', 'udemy'] },
      'education.books':      { label: 'Buku & E-Book', emoji: '📖', keywords: ['buku', 'gramedia', 'novel', 'komik', 'ebook', 'modul', 'lks'] },
      'education.stationery': { label: 'ATK & Fotokopi', emoji: '✏️', keywords: ['atk', 'pulpen', 'pensil', 'kertas', 'fotokopi', 'print', 'jilid', 'materai'] },
    },
  },
  finance: {
    label: 'Keuangan & Investasi', emoji: '📈', color: '#4F46E5', bgColor: '#E0E7FF', darkBgColor: 'rgba(79, 70, 229, 0.18)', flow: 'EXPENSE',
    subCategories: {
      'finance.saving':     { label: 'Tabungan & Deposito', emoji: '🏦', keywords: ['tabungan', 'nabung', 'deposito', 'celengan', 'dana darurat'] },
      'finance.investment': { label: 'Investasi', emoji: '📊', keywords: ['saham', 'reksadana', 'bibit', 'bareksa', 'kripto', 'bitcoin', 'emas', 'antam', 'pegadaian'] },
      'finance.insurance':  { label: 'Asuransi & BPJS', emoji: '🛡️', keywords: ['bpjs', 'asuransi', 'prudential', 'allianz', 'aia', 'premi'] },
      'finance.cc':         { label: 'Kartu Kredit', emoji: '💳', keywords: ['kartu kredit', 'tagihan cc', 'visa', 'mastercard', 'bayar cc'] },
      'finance.paylater':   { label: 'Paylater & Pinjol', emoji: '📅', keywords: ['paylater', 'spaylater', 'gopaylater', 'kredivo', 'akulaku', 'pinjol', 'cicilan'] },
      'finance.loan':       { label: 'KPR & Pinjaman Bank', emoji: '📑', keywords: ['kpr', 'angsuran', 'cicilan motor', 'cicilan mobil', 'leasing', 'adira', 'fif'] },
      'finance.tax':        { label: 'Pajak & Administrasi', emoji: '🏛️', keywords: ['pajak', 'pbb', 'stnk', 'samsat', 'npwp', 'perpanjang sim', 'skck', 'paspor'] },
      'finance.admin':      { label: 'Biaya Admin Bank', emoji: '🧾', keywords: ['biaya admin', 'admin bank', 'biaya transfer', 'bi-fast', 'materai'] },
      'finance.ewallet':    { label: 'Top Up E-Wallet', emoji: '📲', keywords: ['topup gopay', 'topup ovo', 'topup dana', 'topup shopeepay', 'isi saldo'] },
      'finance.transfer':   { label: 'Transfer & Tarik Tunai', emoji: '🔄', keywords: ['transfer', 'tf', 'tarik tunai', 'setor tunai', 'ambil uang', 'atm', 'qris'] },
    },
  },
  social: {
    label: 'Sosial & Keluarga', emoji: '🤝', color: '#C026D3', bgColor: '#FAE8FF', darkBgColor: 'rgba(192, 38, 211, 0.18)', flow: 'ALL',
    subCategories: {
      'social.zakat':     { label: 'Zakat & Sedekah', emoji: '🕌', keywords: ['zakat', 'infaq', 'sedekah', 'amal', 'kotak amal', 'masjid', 'baznas'] },
      'social.church':    { label: 'Gereja & Perpuluhan', emoji: '⛪', keywords: ['gereja', 'perpuluhan', 'persembahan', 'kristen', 'katedral', 'pendeta', 'fungsional'] },
      'social.donation':  { label: 'Donasi & Bencana', emoji: '❤️', keywords: ['donasi', 'kitabisa', 'baznas', 'sumbangan', 'galang dana'] },
      'social.qurban':    { label: 'Kurban & Ibadah', emoji: '🐐', keywords: ['kurban', 'akikah', 'haji', 'umroh'] },
      'social.family':    { label: 'Keluarga & Uang Saku', emoji: '👨‍👩‍👧‍👦', keywords: ['orang tua', 'ortu', 'ibu', 'ayah', 'mama', 'papa', 'istri', 'suami', 'anak', 'adik', 'kakak', 'uang saku', 'nafkah', 'mom', 'dad', 'brother', 'sister'] },
      'social.wedding':   { label: 'Kondangan & Amplop', emoji: '💌', keywords: ['kondangan', 'amplop', 'nikahan', 'pernikahan', 'undangan', 'sumbangan nikah'] },
      'social.gift':      { label: 'Hadiah & Kado', emoji: '🎁', keywords: ['kado', 'hadiah', 'ulang tahun', 'ultah', 'hampers', 'bunga', 'buket', 'traktir', 'nraktir'] },
      'social.gathering': { label: 'Arisan & Patungan', emoji: '🥂', keywords: ['arisan', 'patungan', 'split bill', 'reuni', 'bukber'] },
    },
  },
  income: {
    label: 'Pemasukan', emoji: '💰', color: '#059669', bgColor: '#D1FAE5', darkBgColor: 'rgba(5, 150, 105, 0.18)', flow: 'INCOME',
    subCategories: {
      'income.salary':      { label: 'Gaji Bulanan', emoji: '💼', keywords: ['gaji', 'gajian', 'salary', 'upah', 'honor', 'payroll', 'gaji pokok', 'income'] },
      'income.bonus':       { label: 'Bonus & THR', emoji: '🎉', keywords: ['bonus', 'thr', 'insentif', 'komisi', 'gaji 13'] },
      'income.freelance':   { label: 'Freelance & Sampingan', emoji: '💻', keywords: ['freelance', 'project', 'proyek', 'sampingan', 'jasa', 'fee'] },
      'income.business':    { label: 'Laba Bisnis', emoji: '🏪', keywords: ['omzet', 'penjualan', 'jualan', 'laba', 'untung', 'pencairan shopee', 'hasil dagang'] },
      'income.investment':  { label: 'Profit Investasi', emoji: '📈', keywords: ['dividen', 'profit saham', 'cuan', 'jual emas', 'bunga deposito'] },
      'income.refund':      { label: 'Refund & Kembalian', emoji: '↩️', keywords: ['refund', 'pengembalian dana', 'batal pesanan', 'retur', 'kembalian', 'uang kembali'] },
      'income.debt_paid':   { label: 'Pelunasan Utang', emoji: '🤝', keywords: ['bayar utang', 'lunas utang', 'balikin uang', 'ganti talangan', 'bayar kasbon'] },
      'income.gift':        { label: 'Pemberian & Angpao', emoji: '🧧', keywords: ['angpao', 'dikasih', 'pemberian', 'hadiah uang', 'salam tempel'] },
      'income.other':       { label: 'Pemasukan Lainnya', emoji: '✨', keywords: ['pemasukan lain', 'uang masuk', 'dapet duit', 'dapat duit', 'nemu uang', 'rezeki'] },
    },
  },
  other: {
    label: 'Lainnya', emoji: '📌', color: '#4B5563', bgColor: '#F3F4F6', darkBgColor: 'rgba(107, 114, 128, 0.22)', flow: 'ALL',
    subCategories: {
      'other.adjustment':    { label: 'Koreksi Saldo', emoji: '⚖️', keywords: ['koreksi', 'selisih', 'penyesuaian saldo'] },
      'other.fine':          { label: 'Denda & Tilang', emoji: '🚨', keywords: ['tilang', 'denda', 'sanksi', 'telat bayar'] },
      'other.loss':          { label: 'Uang Hilang', emoji: '💸', keywords: ['hilang', 'jatuh', 'kecopetan', 'ketipu', 'penipuan'] },
      'other.uncategorized': { label: 'Belum Dikategorikan', emoji: '❓', keywords: ['lainnya', 'lain-lain', 'dll', 'misc'] },
    },
  },
};

interface SmartEmojiRule {
  categoryPrefix: string;
  keywords: string[];
  emoji: string;
}

const ITEM_EMOJI_OVERRIDES: SmartEmojiRule[] = [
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
  { categoryPrefix: 'transport.ojol', keywords: ['becak', 'bajaj', 'bentor'], emoji: '🛺' },
  { categoryPrefix: 'health.sport', keywords: ['futsal', 'mini soccer', 'minisoccer', 'bola'], emoji: '⚽' },
  { categoryPrefix: 'health.sport', keywords: ['renang', 'kolam renang'], emoji: '🏊' },
  { categoryPrefix: 'health.sport', keywords: ['lari', 'marathon', 'race'], emoji: '🏃' },
  { categoryPrefix: 'health.sport', keywords: ['basket'], emoji: '🏀' },
];

export function getEmoji(categoryKey: string): string {
  const [mainKey] = categoryKey.split('.');
  return CATEGORY_MAP[mainKey]?.subCategories?.[categoryKey]?.emoji ?? CATEGORY_MAP[categoryKey]?.emoji ?? CATEGORY_MAP[mainKey]?.emoji ?? '❓';
}

export function getLabel(categoryKey: string): string {
  const [mainKey] = categoryKey.split('.');
  return CATEGORY_MAP[mainKey]?.subCategories?.[categoryKey]?.label ?? CATEGORY_MAP[categoryKey]?.label ?? categoryKey;
}

export function getSmartEmoji(categoryKey: string, rawText?: string): string {
  const defaultEmoji = getEmoji(categoryKey);
  if (!rawText || !rawText.trim()) return defaultEmoji;
  const normalized = rawText.toLowerCase();
  for (const rule of ITEM_EMOJI_OVERRIDES) {
    if (!categoryKey.startsWith(rule.categoryPrefix)) continue;
    for (const kw of rule.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|\\s|[^a-z0-9])${escaped}(?:$|\\s|[^a-z0-9])`, 'i');
      if (regex.test(normalized)) return rule.emoji;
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

export function getCategoryOptions(flow: TransactionFlow = 'ALL'): CategoryOptionGroup[] {
  const groups: CategoryOptionGroup[] = [];
  for (const [mainKey, mainMeta] of Object.entries(CATEGORY_MAP)) {
    const mainFlow: TransactionFlow = mainMeta.flow ?? 'ALL';
    if (flow !== 'ALL' && mainFlow !== 'ALL' && mainFlow !== flow) continue;
    const items: CategoryOptionItem[] = [];
    if (mainMeta.subCategories) {
      for (const [subKey, subMeta] of Object.entries(mainMeta.subCategories)) {
        items.push({ key: subKey, label: subMeta.label, emoji: subMeta.emoji, mainKey, mainLabel: mainMeta.label, color: mainMeta.color, bgColor: mainMeta.bgColor, darkBgColor: mainMeta.darkBgColor, flow: mainFlow });
      }
    }
    groups.push({ key: mainKey, label: mainMeta.label, emoji: mainMeta.emoji, color: mainMeta.color, bgColor: mainMeta.bgColor, darkBgColor: mainMeta.darkBgColor, flow: mainFlow, items });
  }
  return groups;
}

export function searchCategories(query: string, flow: TransactionFlow = 'ALL'): CategoryOptionItem[] {
  const q = query.toLowerCase().trim();
  const groups = getCategoryOptions(flow);
  if (!q) return groups.flatMap((g) => g.items);

  const scoredResults: Array<{ item: CategoryOptionItem; score: number }> = [];
  for (const group of groups) {
    const mainMeta = CATEGORY_MAP[group.key];
    for (const item of group.items) {
      const subMeta = mainMeta?.subCategories?.[item.key];
      const labelLower = item.label.toLowerCase();
      const keywords = subMeta?.keywords ?? [];
      let score = 0;
      if (labelLower === q) score = 100;
      else if (labelLower.startsWith(q)) score = 85;
      else if (labelLower.includes(q)) score = 70;
      else if (keywords.some((kw) => kw.toLowerCase() === q)) score = 65;
      else if (keywords.some((kw) => kw.toLowerCase().startsWith(q))) score = 55;
      else if (keywords.some((kw) => kw.toLowerCase().includes(q))) score = 45;
      if (score > 0) scoredResults.push({ item, score });
    }
  }
  return scoredResults.sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label)).map((entry) => entry.item);
}

export function detectCategory(text: string, flow: TransactionFlow = 'ALL'): string {
  const normalizedText = text.toLowerCase().trim();
  if (!normalizedText) return 'other.uncategorized';
  let bestCategory = 'other.uncategorized';
  let highestScore = 0;
  for (const [, mainMeta] of Object.entries(CATEGORY_MAP)) {
    if (!mainMeta.subCategories) continue;
    if (flow !== 'ALL' && mainMeta.flow && mainMeta.flow !== 'ALL' && mainMeta.flow !== flow) continue;
    for (const [subKey, subMeta] of Object.entries(mainMeta.subCategories)) {
      if (!subMeta.keywords) continue;
      for (const kw of subMeta.keywords) {
        const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(?:^|\\s|[^a-z0-9])${escapedKw}(?:$|\\s|[^a-z0-9])`, 'i');
        if (regex.test(normalizedText)) {
          const wordCount = kw.split(/\s+/).length;
          const score = kw.length + (wordCount * 6);
          if (score > highestScore) { highestScore = score; bestCategory = subKey; }
        }
      }
    }
  }
  return bestCategory;
}
