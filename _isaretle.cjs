const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

function replOnce(s, from, to) { return s.includes(from) ? s.replace(from, to) : s; }
function replAll(s, from, to) { return s.split(from).join(to); }

const GENERIK = [
  ['>Anasayfa<', ' data-i18n="nav.anasayfa">Anasayfa<'],
  ['>Katalog<', ' data-i18n="nav.katalog">Katalog<'],
  ['>Hakkımızda<', ' data-i18n="nav.hakkimizda">Hakkımızda<'],
  ['>İletişim<', ' data-i18n="nav.iletisim">İletişim<'],
  ['>Sepet<', ' data-i18n="nav.sepet">Sepet<'],
  ['>Kategoriler<', ' data-i18n="footer.kategoriler">Kategoriler<'],
  ['>Tümü<', ' data-i18n="footer.tumu">Tümü<'],
  ['>Önlükler<', ' data-i18n="kategori.onluk">Önlükler<'],
  ['>Penuarlar<', ' data-i18n="kategori.penuar">Penuarlar<'],
  ['>Havlular<', ' data-i18n="kategori.havlu">Havlular<'],
  ['>Giyim<', ' data-i18n="kategori.giyim">Giyim<'],
  ['>Telefon<', ' data-i18n="contactbar.telefon">Telefon<'],
  ['>E-posta<', ' data-i18n="contactbar.eposta">E-posta<'],
];

const SABLON = [
  '<button class="mobile-menu-btn" aria-label="Menüyü aç">',
  '<button class="mobile-menu-btn" aria-label="Menüyü aç" data-i18n-attr="aria-label:nav.acil">',
];

const MOBIL_SEPET = [
  '<a href="sepet.html">\n                    Sepet (',
  '<a href="sepet.html">\n                    <span data-i18n="nav.sepet">Sepet</span> (',
];

const SAYFALAR = {
  'index.html': [
    ['<title>Destan Tekstil — Logolu Havlu ve Profesyonel Salon Tekstili</title>', '<title data-i18n="i.title">Destan Tekstil — Logolu Havlu ve Profesyonel Salon Tekstili</title>'],
    ['<span class="hero__meta">Denizli · Türkiye</span>', '<span class="hero__meta" data-i18n="i.meta">Denizli · Türkiye</span>'],
    ['<p class="hero__eyebrow">ÖNLÜK · PENUAR · HAVLU · GİYİM</p>', '<p class="hero__eyebrow" data-i18n="i.eyebrow">ÖNLÜK · PENUAR · HAVLU · GİYİM</p>'],
    ['<span class="hero__line">Profesyonel salonlar</span>', '<span class="hero__line" data-i18n="i.t1">Profesyonel salonlar</span>'],
    ['<span class="hero__line hero__line--italic"> ve iş yerleri için</span>', '<span class="hero__line hero__line--italic" data-i18n="i.t2"> ve iş yerleri için</span>'],
    ['<span class="hero__line">kaliteli tekstil çözümleri</span>', '<span class="hero__line" data-i18n="i.t3">kaliteli tekstil çözümleri</span>'],
    ['<p class="hero__caption">', '<p class="hero__caption" data-i18n="i.kapak">'],
    ['<span class="hero__scroll-label">Kaydır</span>', '<span class="hero__scroll-label" data-i18n="i.kaydir">Kaydır</span>'],
    ['<p class="hero__signoff">Logolu havlu, penuar ve çalışma kıyafetlerinde dayanıklılık ve şıklık.</p>', '<p class="hero__signoff" data-i18n="i.imza">Logolu havlu, penuar ve çalışma kıyafetlerinde dayanıklılık ve şıklık.</p>'],
    ['<h2 class="section__title reveal-text">Salonunuzun ihtiyaç duyduğu dört ana grup.</h2>', '<h2 class="section__title reveal-text" data-i18n="i.tDort">Salonunuzun ihtiyaç duyduğu dört ana grup.</h2>'],
    ['<h2 class="section__title reveal-text">Destan Tekstil kimdir?</h2>', '<h2 class="section__title reveal-text" data-i18n="i.tKimdir">Destan Tekstil kimdir?</h2>'],
    ['<h2 class="section__title reveal-text">Sorularınız için bize ulaşın.</h2>', '<h2 class="section__title reveal-text" data-i18n="i.tSorular">Sorularınız için bize ulaşın.</h2>'],
    ['<a class="list__name" href="katalog.html?kategori=onluk">Askılı önlükler</a>', '<a class="list__name" href="katalog.html?kategori=onluk" data-i18n="kat1.ad">Askılı önlükler</a>'],
    ['<span class="list__meta">Önlük</span>', '<span class="list__meta" data-i18n="kat1.meta">Önlük</span>'],
    ['<a class="list__name" href="katalog.html?kategori=penuar">Saç kesim &amp; fön penuarları</a>', '<a class="list__name" href="katalog.html?kategori=penuar" data-i18n="kat2.ad">Saç kesim &amp; fön penuarları</a>'],
    ['<span class="list__meta">Penuar</span>', '<span class="list__meta" data-i18n="kat2.meta">Penuar</span>'],
    ['<a class="list__name" href="katalog.html?kategori=havlu">Logolu havlular</a>', '<a class="list__name" href="katalog.html?kategori=havlu" data-i18n="kat3.ad">Logolu havlular</a>'],
    ['<span class="list__meta">Havlu</span>', '<span class="list__meta" data-i18n="kat3.meta">Havlu</span>'],
    ['<a class="list__name" href="katalog.html?kategori=giyim">Yelek, kimono &amp; forma</a>', '<a class="list__name" href="katalog.html?kategori=giyim" data-i18n="kat4.ad">Yelek, kimono &amp; forma</a>'],
    ['<a class="list__name" href="katalog.html">Tüm kataloğu incele</a>', '<a class="list__name" href="katalog.html" data-i18n="kat5.ad">Tüm kataloğu incele</a>'],
    ['<h3 class="step__title">Hikayemiz</h3>', '<h3 class="step__title" data-i18n="step1.t">Hikayemiz</h3>'],
    ['<h3 class="step__title">Misyonumuz</h3>', '<h3 class="step__title" data-i18n="step2.t">Misyonumuz</h3>'],
    ['<h3 class="step__title">Vizyonumuz</h3>', '<h3 class="step__title" data-i18n="step3.t">Vizyonumuz</h3>'],
    ['<h3 class="step__title">Topluluğumuz</h3>', '<h3 class="step__title" data-i18n="step4.t">Topluluğumuz</h3>'],
    ['<p class="step__body">\n                Destan Tekstil olarak,', '<p class="step__body" data-i18n="step1.b">\n                Destan Tekstil olarak,'],
    ['<p class="step__body">\n                Mesleğinizi en iyi şekilde', '<p class="step__body" data-i18n="step2.b">\n                Mesleğinizi en iyi şekilde'],
    ['<p class="step__body">\n                Profesyonel salon çevrelerinde', '<p class="step__body" data-i18n="step3.b">\n                Profesyonel salon çevrelerinde'],
    ['<p class="step__body">\n                Birlikte büyüdüğümüz kuaför,', '<p class="step__body" data-i18n="step4.b">\n                Birlikte büyüdüğümüz kuaför,'],
    ['<p class="contact__label">Adres</p>', '<p class="contact__label" data-i18n="i.adresAd">Adres</p>'],
    ['<p class="contact__label">Bağlantılar</p>', '<p class="contact__label" data-i18n="i.baglantilar">Bağlantılar</p>'],
    ['Bahar Özkan<br />', '<span data-i18n="i.adres1">Bahar Özkan</span><br />'],
    ['Sümer Mah. 2291/3 Sokak No:15A<br />', '<span data-i18n="i.adres2">Sümer Mah. 2291/3 Sokak No:15A</span><br />'],
    ['Merkezefendi / Denizli, Türkiye\n', '<span data-i18n="i.adres3">Merkezefendi / Denizli, Türkiye</span>\n'],
    ['<p class="footer__tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>', '<p class="footer__tagline" data-i18n="ortak.tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>'],
    ['<p class="footer__ship">Yurt içi &amp; yurt dışı gönderim yapıyoruz</p>', '<p class="footer__ship" data-i18n="footer.gonderimKisa">Yurt içi &amp; yurt dışı gönderim yapıyoruz</p>'],
    ['© 2026 Destan Tekstil. Tüm hakları saklıdır.', '© 2026 Destan Tekstil. <span data-i18n="footer.haklar">Tüm hakları saklıdır.</span>'],
    ['<p class="footer__meta reveal-text">Kuaför &amp; berber profesyonel ürünleri</p>', '<p class="footer__meta reveal-text" data-i18n="footer.meta">Kuaför &amp; berber profesyonel ürünleri</p>'],
  ],
  'katalog.html': [
    ['<title>Katalog | Kuaför ve Salon Tekstil Ürünleri - Destan Tekstil</title>', '<title data-i18n="k.title">Katalog | Kuaför ve Salon Tekstil Ürünleri - Destan Tekstil</title>'],
    ['<p class="page-intro-sub fade-in delay-1">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri</p>', '<p class="page-intro-sub fade-in delay-1" data-i18n="k.alt">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri</p>'],
    ['<p class="galeri-3d-tip">Sürükle &amp; döndür · Bir ürüne tıkla</p>', '<p class="galeri-3d-tip" data-i18n="k.tip">Sürükle &amp; döndür · Bir ürüne tıkla</p>'],
    ['<p class="footer-tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>', '<p class="footer-tagline" data-i18n="ortak.tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>'],
    ['&copy; 2025 Destan Tekstil. Tüm hakları saklıdır.', '&copy; 2025 Destan Tekstil. <span data-i18n="footer.haklar">Tüm hakları saklıdır.</span>'],
    ['<p style="margin-top: 0.6rem; letter-spacing: 0.14em;">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>', '<p style="margin-top: 0.6rem; letter-spacing: 0.14em;" data-i18n="footer.gonderim">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>'],
  ],
  'urun.html': [
    ['<h3>Beden Seçin:</h3>', '<h3 data-i18n="u.beden">Beden Seçin:</h3>'],
    ['<h3>Renk Seçin:</h3>', '<h3 data-i18n="u.renk">Renk Seçin:</h3>'],
    ['<button class="btn" id="add-to-cart-btn">Sepete Ekle</button>', '<button class="btn" id="add-to-cart-btn" data-i18n="u.ekle">Sepete Ekle</button>'],
    ['<img src="" alt="Büyütülmüş Görsel" class="zoomed-image" id="zoomed-image">', '<img src="" alt="Büyütülmüş Görsel" class="zoomed-image" id="zoomed-image" data-i18n-attr="alt:u.zoomGorsel">'],
    ['<span>Ürün Görseli</span>', '<span data-i18n="u.gorsel">Ürün Görseli</span>'],
    ['<p class="footer-tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>', '<p class="footer-tagline" data-i18n="ortak.tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>'],
    ['&copy; 2025 Destan Tekstil. Tüm hakları saklıdır.', '&copy; 2025 Destan Tekstil. <span data-i18n="footer.haklar">Tüm hakları saklıdır.</span>'],
    ['<p style="margin-top: 0.6rem; letter-spacing: 0.14em;">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>', '<p style="margin-top: 0.6rem; letter-spacing: 0.14em;" data-i18n="footer.gonderim">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>'],
  ],
  'sepet.html': [
    ['<title>Sepet | Destan Tekstil</title>', '<title data-i18n="s.title">Sepet | Destan Tekstil</title>'],
    ['<h1 class="section-title slide-in-from-bottom" id="sepet-baslik">Sepetiniz</h1>', '<h1 class="section-title slide-in-from-bottom" id="sepet-baslik" data-i18n="s.baslik">Sepetiniz</h1>'],
    ['<p class="page-intro-sub fade-in delay-1">Siparişinizi kontrol edin ve tamamlayın</p>', '<p class="page-intro-sub fade-in delay-1" data-i18n="s.alt">Siparişinizi kontrol edin ve tamamlayın</p>'],
    ["<button class=\"btn checkout-btn\" id=\"checkout-whatsapp-btn\">WhatsApp'tan Sipariş Ver</button>", "<button class=\"btn checkout-btn\" id=\"checkout-whatsapp-btn\" data-i18n=\"s.siparis\">WhatsApp'tan Sipariş Ver</button>"],
    ['<h2>Sepetiniz boş!</h2>', '<h2 data-i18n="sBos.baslik">Sepetiniz boş!</h2>'],
    ['<p>Görünüşe göre henüz hiç ürün eklememişsiniz. Harika ürünlerimize göz atmak ister misiniz?</p>', '<p data-i18n="sBos.metin">Görünüşe göre henüz hiç ürün eklememişsiniz. Harika ürünlerimize göz atmak ister misiniz?</p>'],
    ['<a href="katalog.html" class="btn">Ürünleri Görüntüle</a>', '<a href="katalog.html" class="btn" data-i18n="sBos.buton">Ürünleri Görüntüle</a>'],
    ['<p class="footer-tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>', '<p class="footer-tagline" data-i18n="ortak.tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>'],
    ['&copy; 2025 Destan Tekstil. Tüm hakları saklıdır.', '&copy; 2025 Destan Tekstil. <span data-i18n="footer.haklar">Tüm hakları saklıdır.</span>'],
    ['<p style="margin-top: 0.6rem; letter-spacing: 0.14em;">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>', '<p style="margin-top: 0.6rem; letter-spacing: 0.14em;" data-i18n="footer.gonderim">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>'],
  ],
  'tesekkurler.html': [
    ['<title>Teşekkürler! | Destan Tekstil</title>', '<title data-i18n="t.title">Teşekkürler! | Destan Tekstil</title>'],
    ['<h1>Siparişiniz için teşekkürler!</h1>', '<h1 data-i18n="t.baslik">Siparişiniz için teşekkürler!</h1>'],
    ['<p>Siparişiniz WhatsApp\'a gönderildi. Kısa süre içinde tamamlamak için sizinle iletişime geçeceğiz.</p>', '<p data-i18n="t.metin">Siparişiniz WhatsApp\'a gönderildi. Kısa süre içinde tamamlamak için sizinle iletişime geçeceğiz.</p>'],
    ['<a href="katalog.html" class="btn">Alışverişe Devam Et</a>', '<a href="katalog.html" class="btn" data-i18n="t.devam">Alışverişe Devam Et</a>'],
    ['<p class="footer-tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>', '<p class="footer-tagline" data-i18n="ortak.tagline">Profesyonel salonlar ve iş yerleri için kaliteli tekstil çözümleri.</p>'],
    ['&copy; 2025 Destan Tekstil. Tüm hakları saklıdır.', '&copy; 2025 Destan Tekstil. <span data-i18n="footer.haklar">Tüm hakları saklıdır.</span>'],
    ['<p style="margin-top: 0.6rem; letter-spacing: 0.14em;">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>', '<p style="margin-top: 0.6rem; letter-spacing: 0.14em;" data-i18n="footer.gonderim">Yurt içi &amp; yurt dışı gönderim yapıyoruz · dünyanın her yerine</p>'],
  ],
};

for (const [file, list] of Object.entries(SAYFALAR)) {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  for (const [from, to] of GENERIK) s = replAll(s, from, to);
  s = replOnce(s, SABLON[0], SABLON[1]);
  s = replOnce(s, MOBIL_SEPET[0], MOBIL_SEPET[1]);
  for (const [from, to] of list) s = replOnce(s, from, to);
  fs.writeFileSync(p, s);
  console.log(file, 'OK');
}