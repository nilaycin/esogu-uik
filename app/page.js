import Link from "next/link";
import Image from "next/image";
import { kureselPerspektifYazilari } from "../data/kureselPerspektif";

const oneCikanYazilar = kureselPerspektifYazilari.slice(0, 3);

const kartEfektleri = [
  "z-30 shadow-md md:-rotate-1 md:group-hover:rotate-0",
  "z-20 mt-2 md:-mt-12 md:scale-[0.96] md:rotate-2 md:opacity-90 shadow-sm md:group-hover:mt-2 md:group-hover:scale-100 md:group-hover:rotate-0 md:group-hover:opacity-100 md:group-hover:shadow-md",
  "z-10 mt-2 md:-mt-12 md:scale-[0.92] md:-rotate-2 md:opacity-80 shadow-xs md:group-hover:mt-2 md:group-hover:scale-100 md:group-hover:rotate-0 md:group-hover:opacity-100 md:group-hover:shadow-md",
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between">
      
      {/* 1. ARKA PLAN GÖRSELİ */}
      <div className="absolute top-0 left-0 right-0 w-full h-[680px] sm:h-full -z-20 overflow-hidden">
        <Image
          src="/arkaplan.png"
          alt="Arka Plan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/40 to-white" />
      </div>

      {/* 2. SAYFA İÇERİĞİ */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-14 pb-20 relative z-10 box-border">
        
        {/* HERO ALANI */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          
          {/* Kulüp Logosu */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="w-20 h-20 sm:w-28 sm:h-28 relative rounded-full p-1 bg-white/95 shadow-sm border border-slate-200/80 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="ESOGÜ Uluslararası İlişkiler Kulübü Logosu"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </div>

          {/* Üniversite İsmi */}
          <p className="text-[11px] sm:text-sm font-bold text-slate-600 uppercase tracking-widest mb-2 drop-shadow-2xs">
            Eskişehir Osmangazi Üniversitesi
          </p>

          {/* Kulüp İsmi */}
          <h1 className="text-2xl sm:text-5xl font-black text-[#0c2340] tracking-tight leading-tight mb-4 sm:mb-5">
            Uluslararası İlişkiler Kulübü
          </h1>

          {/* Slogan */}
          <p className="text-lg sm:text-3xl font-extrabold text-[#0c2340] tracking-tight leading-snug px-2">
            “Dünya gündemini konuşuyoruz, <br />
            <span className="text-blue-600">bugün gündem sensin.</span>”
          </p>

          {/* Butonlar */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <Link
              href="/hakkimizda"
              className="px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#0c2340] hover:bg-blue-900 text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow flex items-center gap-2"
            >
              <span>Kulübü Keşfet</span>
              <span>→</span>
            </Link>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfpMycj63sG9tCjibFdUjaSStAGh7vYcy-uywwYRpW9laHQ6g/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-white/90 backdrop-blur-xs border border-slate-300 hover:border-slate-800 text-slate-700 font-semibold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 shadow-2xs"
            >
              <span>Bize Katıl</span>
              <span className="text-slate-400">→</span>
            </a>
          </div>
        </div>

        {/* KÜRESEL PERSPEKTİF TANITIM BANNER'I (CTA) */}
        <Link
          href="/kureselperspektif"
          className="group relative block max-w-4xl mx-auto rounded-3xl bg-white/85 backdrop-blur-md text-slate-900 p-5 sm:p-6 md:px-8 md:py-6 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-200/90 hover:border-slate-300"
        >
          {/* Arka Plan Hafif Yumuşak Işık Efekti */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-200/40 transition-all duration-500" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-slate-100/60 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-7">
            {/* Sol: Metin ve Aksiyon */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight leading-snug mb-2 text-[#0c2340]">
                Küresel Perspektif, <br className="hidden sm:inline" />
                <span className="text-blue-600">Dünyayı Analizlerle Okuyoruz.</span>
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-md mx-auto md:mx-0 mb-4 sm:mb-5 font-medium">
                İklim diplomasisinden dijital güvenliğe, ekonomik yaptırımlardan uluslararası düzene kadar kulüp üyelerimizin kaleme aldığı güncel analizleri keşfedin.
              </p>

              <div className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#0c2340] group-hover:bg-blue-900 text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow">
                <span>Yazıları Oku</span>
                <span>→</span>
              </div>
            </div>

            {/* Sağ: İlk 3 Yazı Başlığı (Üst üste durur, üzerine gelince kutu uzamadan açılarak tüm başlıkları gösterir) */}
            <div className="shrink-0 w-full md:w-[340px] lg:w-[370px] md:h-[252px] flex flex-col justify-center select-none">
              {oneCikanYazilar.map((yazi, index) => (
                <div
                  key={yazi.id}
                  className={`relative bg-white rounded-2xl border border-slate-200/90 group-hover:border-blue-200/90 px-4 py-2.5 transition-all duration-500 ease-out ${kartEfektleri[index]}`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-0.5">
                    <span className="font-mono font-bold text-blue-600">
                      {yazi.numara} — {yazi.kategori}
                    </span>
                    <span className="text-slate-400 font-medium">
                      {yazi.okumaSuresi}
                    </span>
                  </div>
                  <h3 className="font-serif text-xs sm:text-sm font-bold text-[#0c2340] leading-snug line-clamp-2">
                    {yazi.baslik}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
}
