import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası - 3D Coğrafya',
  description:
    '3D Coğrafya uygulamasının kişisel veri işleme, saklama ve silme politikası. Hangi veriler toplanır, nerede saklanır, kimlerle paylaşılır.',
  alternates: { canonical: 'https://3d-cografya.vercel.app/gizlilik' },
  robots: { index: true, follow: true },
};

const SON_GUNCELLEME = '1 Aralık 2026';

export default function GizlilikPolitikasi() {
  return (
    <main className="min-h-screen bg-[#0a0c07] px-4 py-10 text-[#e8e2d0] sm:px-6 sm:py-14">
      <article className="mx-auto max-w-3xl">
        <header className="mb-8">
          <p className="hf-label mb-2 text-[10px] tracking-[0.18em] text-[#a98f4e]">
            YASAL BİLGİLENDİRME
          </p>
          <h1 className="hf-serif text-3xl font-semibold text-[#e8d7ab] sm:text-4xl">
            Gizlilik Politikası
          </h1>
          <div className="hf-divider my-4 text-[8px]">◆</div>
          <p className="text-sm text-[#a9a894]">
            Son güncelleme: {SON_GUNCELLEME} · Uygulama:{' '}
            <strong className="text-[#d3bb85]">3D Coğrafya</strong> (com.emirhan008.cografya3d)
          </p>
        </header>

        <div className="space-y-8 text-[15px] leading-relaxed text-[#c9c4b2]">
          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              1. Bu politika neyi kapsar?
            </h2>
            <p>
              3D Coğrafya, KPSS coğrafya hazırlığı için geliştirilmiş bir eğitim
              uygulamasıdır. Bu politika; Android uygulaması (Google Play), web
              uygulaması (3d-cografya.vercel.app) ve bu uygulamaların kullandığı
              yardımcı hizmetler için geçerlidir. Uygulamayı kullanarak burada
              anlatılan veri işleme biçimini kabul etmiş olursunuz.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              2. Hangi veriler işleniyor?
            </h2>

            <h3 className="mt-4 mb-2 font-semibold text-[#e2cd97]">
              2.1 Cihazınızda kalan veriler
            </h3>
            <p>
              İlerlemeniz, doğru/yanlış sayılarınız, hata defteriniz ve tercihleriniz
              tarayıcınızın yerel deposunda (<code className="text-[#dcc07d]">localStorage</code>,
              anahtar: <code className="text-[#dcc07d]">kpss3d_user_stats</code>) tutulur.
              Bu veriler cihazınızdan çıkmaz, sunucuya gönderilmez. Uygulamayı
              kaldırdığınızda veya site verilerini temizlediğinizde silinir.
            </p>

            <h3 className="mt-4 mb-2 font-semibold text-[#e2cd97]">
              2.2 Hesap ve sıralama verileri
            </h3>
            <p>
              Sıralamaya katılmak, düello oynamak veya ilerlemenizi yedeklemek
              isterseniz bir <strong>rumuz</strong> (takma ad) ve isteğe bağlı olarak
              Google hesabınızla giriş yapabilirsiniz. Bu durumda Google Firebase
              Firestore üzerinde şunlar saklanır:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Seçtiğiniz rumuz ve avatar simgesi</li>
              <li>Şifrelenmiş (SHA-256) rumuz PIN&apos;i — düz metin olarak saklanmaz</li>
              <li>Test istatistikleri: soru sayısı, doğru sayısı, düello galibiyet/mağlubiyet</li>
              <li>Google ile giriş yaptıysanız hesabınızın teknik kimliği (UID)</li>
            </ul>

            <h3 className="mt-4 mb-2 font-semibold text-[#e2cd97]">
              2.3 Yapay zekâ asistanı
            </h3>
            <p>
              AI öğretmen özelliğini kullandığınızda, sorunuz ve ilgili soru bağlamı
              cevap üretilmesi için Google Gemini API&apos;sine iletilir. Bu içerik
              Google&apos;ın kendi gizlilik koşullarına tabidir. Sohbet geçmişi
              tarafımızca ayrı bir veritabanında saklanmaz.
            </p>

            <h3 className="mt-4 mb-2 font-semibold text-[#e2cd97]">
              2.4 Düello modu
            </h3>
            <p>
              Canlı düellolarda oda kodu, katılımcı rumuzları, verilen cevaplar ve
              skorlar gerçek zamanlı olarak Firestore üzerinde tutulur. Düello
              sona erdikten sonra oda kaydı temizlenir; yalnızca galibiyet/mağlubiyet
              sayacı profilinizde kalır.
            </p>

            <h3 className="mt-4 mb-2 font-semibold text-[#e2cd97]">
              2.5 Toplanmayan veriler
            </h3>
            <p>
              Konum, kişi listesi, kamera, mikrofon, fotoğraf galerisi ve reklam
              kimliği (AD_ID) <strong>kullanılmaz ve istenmez</strong>. Uygulamada
              reklam ağı, üçüncü taraf izleme veya davranışsal analitik SDK&apos;sı
              bulunmaz.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              3. Veriler kimlerle paylaşılır?
            </h2>
            <p>
              Verileriniz satılmaz, kiralanmaz. Yalnızca hizmetin çalışması için
              zorunlu altyapı sağlayıcılarıyla paylaşılır:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong>Google Firebase</strong> (kimlik doğrulama, Firestore veritabanı) —
                Google LLC, ABD
              </li>
              <li>
                <strong>Google Gemini API</strong> (yapay zekâ yanıtları) — Google LLC, ABD
              </li>
              <li>
                <strong>Vercel</strong> (web sitesinin barındırılması) — Vercel Inc., ABD
              </li>
              <li>
                <strong>CARTO / OpenStreetMap</strong> (harita döşemeleri) — yalnızca
                harita görüntüsü isteği iletilir
              </li>
            </ul>
            <p className="mt-2">
              Yetkili bir kamu kurumu tarafından hukuka uygun şekilde talep edilmesi
              hâlinde yasal yükümlülük sınırında paylaşım yapılabilir.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              4. Verilerinizi silme hakkı
            </h2>
            <p>
              Profil ekranından rumuzunuzu silerek sıralama kaydınızı
              kaldırabilirsiniz. Cihazdaki veriler için uygulama ayarlarından
              verileri temizlemeniz yeterlidir. Sunucudaki kaydınızın tamamen
              silinmesini istiyorsanız{' '}
              <a
                href="mailto:emirhan0008@gmail.com?subject=3D%20Co%C4%9Frafya%20veri%20silme%20talebi"
                className="text-[#dcc07d] underline decoration-[#c9a24a]/40 underline-offset-2 hover:text-[#f2e8cf]"
              >
                emirhan0008@gmail.com
              </a>{' '}
              adresine rumuzunuzu yazarak e-posta gönderin. Talebiniz en geç 30 gün
              içinde sonuçlandırılır.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              5. Çocukların gizliliği
            </h2>
            <p>
              Uygulama KPSS adaylarına yöneliktir ve 13 yaşın altındaki çocuklara
              yönelik değildir. 13 yaş altı bir kullanıcıdan bilerek veri
              toplanmaz; böyle bir durumun fark edilmesi hâlinde kayıt derhal silinir.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              6. Güvenlik ve saklama süresi
            </h2>
            <p>
              Veri aktarımı HTTPS ile şifrelenir. Firestore erişimi güvenlik
              kurallarıyla sınırlandırılmıştır; her kullanıcı yalnızca kendi
              profilini yazabilir. Profil verileri, siz silme talebinde bulunana
              kadar saklanır. Düello oda kayıtları oyun bitiminde temizlenir.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              7. Politika değişiklikleri
            </h2>
            <p>
              Bu politika güncellendiğinde bu sayfadaki &quot;son güncelleme&quot;
              tarihi değişir. Önemli değişiklikler uygulama içinde duyurulur.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              8. İletişim
            </h2>
            <p>
              Sorularınız için:{' '}
              <a
                href="mailto:emirhan0008@gmail.com"
                className="text-[#dcc07d] underline decoration-[#c9a24a]/40 underline-offset-2 hover:text-[#f2e8cf]"
              >
                emirhan0008@gmail.com
              </a>
              <br />
              Kaynak kod:{' '}
              <a
                href="https://github.com/Emirhan0008/3DGeo"
                className="text-[#dcc07d] underline decoration-[#c9a24a]/40 underline-offset-2 hover:text-[#f2e8cf]"
              >
                github.com/Emirhan0008/3DGeo
              </a>
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[#c9a24a]/15 pt-6">
          <Link
            href="/"
            className="hf-btn-brass inline-block px-5 py-2.5 text-sm"
          >
            ← Uygulamaya dön
          </Link>
        </div>
      </article>
    </main>
  );
}
