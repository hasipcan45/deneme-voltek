import { ServiceItem, ProjectItem, TimelineEvent, ValueItem, TestimonialItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'taahhut',
    title: 'Elektrik Taahhüt',
    shortDescription: 'Endüstriyel tesisler, fabrikalar ve konut projeleri için anahtar teslim kuvvetli ve zayıf akım çözümleri.',
    fullDescription: 'Voltek Elektrik, kurulduğu günden bu yana edindiği derin tecrübe ile endüstriyel tesisler, fabrikalar, alışveriş merkezleri, oteller ve toplu konut projelerinde yüksek kaliteli elektrik taahhüt hizmetleri sunmaktadır. Güçlü mühendis kadromuz ve teknik ekiplerimiz ile her projeyi uluslararası standartlara ve yerel yönetmeliklere tam uyumlu şekilde teslim ediyoruz.',
    features: [
      'Alçak Gerilim (AG) ve Orta Gerilim (OG) Dağıtım Sistemleri',
      'Ana Dağıtım ve Kompakt Şalt Panoları İmalatı ve Kurulumu',
      'Kablo Kanalları, Busbar Dağıtım Sistemleri ve Enerji Kablolaması',
      'İç ve Dış Aydınlatma, Acil Durum ve Akıllı Aydınlatma Sistemleri',
      'Yedek Güç Sistemleri (Jeneratör, UPS Entegrasyonları)',
      'Paratoner, Topraklama ve Aşırı Gerilimden Korunma Tesisatları',
      'Zayıf Akım Sistemleri (Yangın Algılama, CCTV, Kartlı Geçiş, Data-Telefon)'
    ],
    icon: 'Zap'
  },
  {
    id: 'proje',
    title: 'Elektrik Proje',
    shortDescription: 'Modern mühendislik standartlarında, estetik, ekonomik ve sürdürülebilir elektrik projelerinin çizilmesi.',
    fullDescription: 'Proje aşaması, bir yapının elektrik altyapısının kalbini oluşturur. Voltek Elektrik olarak, gelişmiş CAD ve BIM (Yapı Bilgi Modelleme) yazılımları kullanarak; güvenli, enerji verimli, genişletilebilir ve ekonomik projeler tasarlıyoruz. Tasarımlarımızda can ve mal güvenliğini en üst düzeyde tutarken, modern teknolojiyi entegre ediyoruz.',
    features: [
      'BIM (Revit) Uyumlu 3 Boyutlu Elektrik Modelleme ve Çakışma Analizleri',
      'Kuvvetli Akım ve Aydınlatma Tesisatı Uygulama Projeleri',
      'Zayıf Akım Sistem Tasarımları ve Entegrasyon Senaryoları',
      'Trafo Merkezleri ve Hücre Seçimi / OG Dağıtım Projeleri',
      'Güneş Enerjisi Santralleri (GES) Akış Şemaları ve Bağlantı Projeleri',
      'Kısa Devre Hesapları, Gerilim Düşümü ve Yük Analizi Raporları',
      'Ruhsat, TEDAŞ Onay ve As-Built (Son Durum) Projelerinin Hazırlanması'
    ],
    icon: 'FileText'
  },
  {
    id: 'musavirlik',
    title: 'Müşavirlik & Danışmanlık',
    shortDescription: 'Mühendislik danışmanlığı, kabul işlemleri, teknik şartnameler ve yasal uygunluk denetimleri.',
    fullDescription: 'Karmaşık elektrik yatırımlarınızda bütçenizi, zamanınızı ve teknik kalitenizi korumak için profesyonel müşavirlik ve danışmanlık hizmeti sunuyoruz. Yatırım öncesi fizibilite raporlarından, resmi kurumlar nezdindeki geçici/kesin kabullere kadar tüm teknik ve yasal süreçleri sizin adınıza koordine ediyor ve raporluyoruz.',
    features: [
      'Yatırım Öncesi Elektrik Altyapı Fizibilite Çalışmaları',
      'Teknik Şartnamelerin ve İhale Dosyalarının Hazırlanması',
      'Keşif, Metraj ve Yaklaşık Maliyet Analizlerinin Çıkarılması',
      'Saha Teknik Kontrolörlüğü ve Kalite Standartları Denetimi',
      'Resmi Kurumlar (TEDAŞ, EPDK, Elektrik Dağıtım Şirketleri) Onay Süreçleri Takibi',
      'Enerji Yöneticiliği, Verimlilik Analizleri ve Karbon Ayak İzi Azaltma Danışmanlığı',
      'Mevcut Tesisler İçin Teknik Durum Analizi (Due Diligence) Raporlaması'
    ],
    icon: 'Shield'
  },
  {
    id: 'malzeme',
    title: 'Malzeme Tedariği',
    shortDescription: 'Dünya markası birinci sınıf şalt, kablo, aydınlatma ve otomasyon ürünlerinin güvenilir satışı.',
    fullDescription: 'Projenizde kullanılan malzemenin kalitesi, sisteminizin ömrünü ve güvenliğini doğrudan belirler. Voltek Elektrik, sektörün lider yerli ve yabancı markalarının distribütörlüğü ve bayiliği ile geniş bir ürün yelpazesini en rekabetçi fiyatlar ve hızlı teslimat güvencesiyle temin etmektedir.',
    features: [
      'Alçak Gerilim Şalt Malzemeleri (Şalterler, Kontaktörler, Sigortalar)',
      'Güç, Kumanda, Sinyal ve Halojensiz (Halogen-Free) Yangına Dayanıklı Kablolar',
      'Endüstriyel Panolar, Kablo Kanalları, Borular ve Montaj Aksesuarları',
      'Enerji Tasarruflu LED Armatürler, Projektörler ve Aydınlatma Kontrol Üniteleri',
      'Ölçü Aletleri, Enerji Analizörleri ve Reaktif Güç Kompanzasyon Ekipmanları',
      'Yenilenebilir Enerji Malzemeleri (Solar Kablo, Konnektör, İnverterler)',
      'Elektrikli Araç Şarj İstasyonları (AC / DC Charger) Ekipman Tedariği'
    ],
    icon: 'Cpu'
  }
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: '2012',
    title: 'Kuruluş ve İlk Adımlar',
    description: 'Voltek Mühendislik adıyla İstanbul\'da kuruldu. Projelendirme ve mühendislik danışmanlığı alanında butik hizmetler sunmaya başladı.'
  },
  {
    year: '2016',
    title: 'Taahhüt Sektörüne Güçlü Geçiş',
    description: 'Kadrosunu saha mühendisleri ve teknisyenlerle genişleterek organize sanayi bölgelerindeki fabrikaların elektrik taahhüt işlerini üstlendi.'
  },
  {
    year: '2020',
    title: 'Kurumsallaşma ve Bölgesel Liderlik',
    description: 'Şirket unvanı Voltek Elektrik A.Ş. olarak güncellendi. Türkiye genelinde enerji nakil hatları ve büyük trafo merkezleri kurulumunda uzmanlaştı.'
  },
  {
    year: '2023',
    title: 'Yeşil Enerji ve Akıllı Teknolojiler',
    description: 'Sürdürülebilirlik vizyonu çerçevesinde Güneş Enerjisi (GES) departmanı kuruldu. Türkiye\'nin en yaygın şarj istasyonu projelerinden bazılarının altyapısı tamamlandı.'
  },
  {
    year: '2026',
    title: 'Yarını Aydınlatan Güç',
    description: 'Yüksek teknolojili endüstriyel otomasyon sistemleri ve akıllı şebekeler ile "Yarını Aydınlatıyoruz" mottosuyla global pazarda ortaklıklar kuruyor.'
  }
];

export const VALUES_DATA: ValueItem[] = [
  {
    title: 'Yüksek Güvenlik Standartları',
    description: 'Elektrik işlerinde can güvenliği tartışılamaz. Tüm çalışmalarımızda sıfır iş kazası prensibi ve uluslararası İSG kuralları geçerlidir.',
    icon: 'Activity'
  },
  {
    title: 'Mühendislik Disiplini',
    description: 'Ezbere çözümler yerine; detaylı hesaplamalar, standart uyumluluğu ve ileri mühendislik prensipleriyle çalışırız.',
    icon: 'BookOpen'
  },
  {
    title: 'Sürdürülebilirlik & Çevre',
    description: 'Projelerimizde enerji verimliliğini maksimize eder, karbon ayak izini azaltan çevre dostu yeşil teknolojileri teşvik ederiz.',
    icon: 'Leaf'
  },
  {
    title: 'Maksimum Müşteri Memnuniyeti',
    description: 'Zamanında teslimat, şeffaf bütçelendirme ve satış sonrası 7/24 teknik destek ile müşterilerimizin kalıcı ortağı oluruz.',
    icon: 'Heart'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'aselsan-ek',
    title: 'Aselsan Savunma Sanayii İlave Tesisleri',
    category: 'Elektrik Taahhüt',
    status: 'ongoing',
    statusText: 'Devam Ediyor',
    location: 'Ankara',
    capacity: '12.5 MVA',
    year: '2026',
    description: 'Savunma sanayiinin öncüsü için yüksek güvenilirlikli OG/AG dağıtım, özel busbar dağıtım hatları ve yedekli güç sistemlerinin inşası.',
    image: 'circuit-shield'
  },
  {
    id: 'solaris-ges',
    title: 'Solaris Güneş Enerjisi Santrali',
    category: 'Yenilenebilir Enerji & Proje',
    status: 'completed',
    statusText: 'Tamamlandı',
    location: 'Konya',
    capacity: '45 MWp',
    year: '2025',
    description: 'Geniş arazide tüm AG/OG kablolama, inverter istasyonları montajı, şebeke bağlantı projelendirmesi ve skada sistemi entegrasyonu.',
    image: 'solar-grid'
  },
  {
    id: 'metroline-avm',
    title: 'Metroline Alışveriş ve Yaşam Kompleksi',
    category: 'Elektrik Altyapı & Taahhüt',
    status: 'completed',
    statusText: 'Tamamlandı',
    location: 'İstanbul',
    capacity: '8.0 MVA',
    year: '2025',
    description: 'Kuvvetli akım dağıtımı, estetik ve akıllı aydınlatma kontrolü, yangın algılama ve acil anons sistemleri dahil zayıf akım sistemleri.',
    image: 'mall-glow'
  },
  {
    id: 'otogiga-charging',
    title: 'OtoGiga Elektrikli Araç Şarj Ağı',
    category: 'Altyapı Projelendirme',
    status: 'ongoing',
    statusText: 'Devam Ediyor',
    location: 'Türkiye Geneli',
    capacity: '150+ Nokta',
    year: '2026',
    description: 'Şehirlerarası otoyollarda 180kW DC ultra-hızlı şarj ünitelerinin trafo bağlantıları, enerji müsaitlik raporlaması ve saha kurulumları.',
    image: 'charging-bolt'
  },
  {
    id: 'cement-factory',
    title: 'Volta Trakya Çimento Fabrikası Modernizasyonu',
    category: 'OG Dağıtım & Otomasyon',
    status: 'completed',
    statusText: 'Tamamlandı',
    location: 'Kırklareli',
    capacity: '16 MVA',
    year: '2024',
    description: 'Hücre yenilemeleri, ana scada otomasyon panoları tasarımı, PLC yazılım entegrasyonu ve enerji izleme sisteminin kurulması.',
    image: 'industry-flicker'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Mühendis Ahmet Yılmaz',
    company: 'Solaris Enerji Yatırımları',
    title: 'Proje Müdürü',
    text: 'Voltek ekibi 45 MWp gücündeki Konya santralimizde zamanın da ötesinde bir performans gösterdi. Mühendislik yaklaşımları ve TEDAŞ kabul süreçlerindeki bilgi birikimleri takdire şayan.',
    rating: 5
  },
  {
    id: 'test-2',
    name: 'Esra Karaca',
    company: 'Metroline Yapı A.Ş.',
    title: 'Satın Alma Direktörü',
    text: 'Elektrik taahhüt işlerinde bütçe sapması ve gecikme en büyük kabusumuzdur. Voltek ile çalıştığımız dev AVM projesinde, şeffaf bütçelendirmeleri ve mükemmel planlamaları sayesinde sıfır sorunla açılışı yaptık.',
    rating: 5
  },
  {
    id: 'test-3',
    name: 'Kemal Öztürk',
    company: 'Trakya Çimento Fabrikaları',
    title: 'Teknik İşletme Müdürü',
    text: 'Fabrikamızın riskli ve durdurulamaz üretim hattındaki OG hücre değişimini, planlanan 48 saatlik duruş süresi bitmeden, başarıyla ve kusursuz güvenlik önlemleriyle tamamladılar. Gerçek birer profesyoneller.',
    rating: 5
  }
];

export const PARTNERS_DATA = [
  { name: 'Siemens', logoText: 'SIEMENS' },
  { name: 'Schneider Electric', logoText: 'Schneider' },
  { name: 'Legrand', logoText: 'legrand' },
  { name: 'ABB', logoText: 'ABB' },
  { name: 'Prysmian Group', logoText: 'Prysmian' },
  { name: 'Philips Lighting', logoText: 'PHILIPS' },
  { name: 'Eaton', logoText: 'EATON' },
  { name: 'Mutlusan', logoText: 'mutlusan' },
];
