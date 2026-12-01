import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Hesap ve Veri Silme - 3D Coğrafya',
  description:
    '3D Coğrafya (com.emirhan008.cografya3d) hesabınızı ve sunucuda saklanan verilerinizi nasıl sileceğinizi adım adım açıklar.',
  alternates: { canonical: 'https://3d-cografya.vercel.app/hesap-sil' },
  robots: { index: true, follow: true },
};

const SON_GUNCELLEME = '1 Aralık 2026';

export default function HesapSilme() {
  return (
    <main className="min-h-screen bg-[#0a0c07] px-4 py-10 text-[#e8e2d0] sm:px-6 sm:py-14">
      <article className="mx-auto max-w-3xl">
        <header className="mb-8">
          <p className="hf-label mb-2 text-[10px] tracking-[0.18em] text-[#a98f4e]">
            HESAP VE VERİ SİLME
          </p>
          <h1 className="hf-serif text-3xl font-semibold text-[#e8d7ab] sm:text-4xl">
            Hesap ve Veri Silme Talebi
          </h1>
          <div className="hf-divider my-4 text-[8px]">◆</div>
          <p className="text-sm text-[#a9a894]">
            Son güncelleme: {SON_GUNCELLEME} · Uygulama:{' '}
            <strong className="text-[#d3bb85]">3D Coğrafya</strong>{' '}
            (com.emirhan008.cografya3d) · Geliştirici: Emirhan Yılmaz
          </p>
        </header>

        <div className="space-y-8 text-[15px] leading-relaxed text-[#c9c4b2]">
          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              Hangi veriler silinir?
            </h2>
            <p>
              3D Coğrafya&apos;da hesap, bir <strong>rumuz</strong> (takma ad) ve
              onunla eşleşen PIN ile oluşur. Silme talebiniz onaylandığında Google
              Firebase Firestore üzerinde saklanan şu veriler kalıcı olarak silinir:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Rumuzunuz, avatar simgeniz ve rumuz kaydınız</li>
              <li>Şifrelenmiş (SHA-256) rumuz PIN&apos;i</li>
              <li>Test istatistikleriniz: soru sayısı, doğru sayısı, seri bilgileri</li>
              <li>Düello galibiyet/mağlubiyet sayacınız</li>
              <li>Google ile giriş yaptıysanız hesabınıza bağlı teknik kimlik (UID) kaydı</li>
            </ul>
            <p className="mt-3">
              Silinen veriler geri getirilemez. Yedek kopya tutulmaz.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              Yöntem 1 — Uygulama içinden rumuzu silmek (anında)
            </h2>
            <ol className="mt-2 list-decimal space-y-2 pl-5">
              <li>3D Coğrafya uygulamasını açın.</li>
              <li>
                Sağ üstteki profil (kişi) simgesine dokunup{' '}
                <strong>Profil</strong> ekranını açın.
              </li>
              <li>
                Rumuz bölümündeki <strong>Rumuzu sil</strong> düğmesine dokunun.
              </li>
              <li>
                Onay isteğini kabul edin. Rumuz kaydınız ve sıralama verileriniz
                sunucudan hemen kaldırılır.
              </li>
            </ol>
            <p className="mt-3">
              Bu işlem cihazınızda kalan ilerleme verisini silmez; onun için
              uygulama ayarlarından verileri temizleyebilir veya uygulamayı
              kaldırabilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              Yöntem 2 — E-posta ile silme talebi
            </h2>
            <p>
              Hesabınızı uygulamaya giremeden de silebilirsiniz. Şu adrese e-posta
              gönderin:
            </p>
            <p className="mt-2">
              <a
                href="mailto:emirhan0008@gmail.com?subject=3D%20Co%C4%9Frafya%20hesap%20silme%20talebi"
                className="text-[#dcc07d] underline decoration-[#c9a24a]/40 underline-offset-2 hover:text-[#f2e8cf]"
              >
                emirhan0008@gmail.com
              </a>
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Konu: <strong>3D Coğrafya hesap silme talebi</strong>
              </li>
              <li>
                İçerik: silinmesini istediğiniz <strong>rumuzu</strong> yazın. Google
                ile giriş yaptıysanız hangi Google hesabıyla giriş yaptığınızı da
                belirtin.
              </li>
            </ul>
            <p className="mt-3">
              Talebiniz en geç <strong>30 gün</strong> içinde sonuçlandırılır ve
              sonuç aynı e-posta adresine bildirilir. Kimliğinizi doğrulamak için ek
              bilgi istenebilir; bu bilgi yalnızca talep için kullanılır.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              Saklama süresi
            </h2>
            <p>
              Uygulama içinden yapılan silme anında geçerli olur. E-posta ile
              yapılan taleplerde veriler, talebin sonuçlandırılmasından itibaren en
              geç 30 gün içinde yedeklerden de dahil olmak üzere tamamen silinir.
              Bunun dışında profil verisi saklanmaz.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              Silinmeyen veriler
            </h2>
            <p>
              Cihazınızda yerel olarak tutulan ilerleme verisi (
              <code className="text-[#dcc07d]">localStorage</code>) sunucuya
              gönderilmediği için silme talebimizle etkilenmez; onu yalnızca siz
              cihazınızdan temizleyebilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="hf-serif mb-3 text-xl font-semibold text-[#dcc07d]">
              İletişim
            </h2>
            <p>
              Sorularınız için:{' '}
              <a
                href="mailto:emirhan0008@gmail.com"
                className="text-[#dcc07d] underline decoration-[#c9a24a]/40 underline-offset-2 hover:text-[#f2e8cf]"
              >
                emirhan0008@gmail.com
              </a>
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[#c9a24a]/15 pt-6">
          <Link
            href="/gizlilik"
            className="text-sm text-[#dcc07d] underline decoration-[#c9a24a]/40 underline-offset-2 hover:text-[#f2e8cf]"
          >
            ← Gizlilik Politikası
          </Link>
        </div>
      </article>
    </main>
  );
}
