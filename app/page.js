import Link from "next/link";
import Image from "next/image";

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

        {/* ETKİNLİKLER TANITIM BANNER'I (CTA) */}
        <Link
          href="/etkinlikler"
          className="group relative block max-w-5xl mx-auto rounded-3xl bg-white/85 backdrop-blur-md text-slate-900 p-6 sm:p-8 md:p-9 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-200/90 hover:border-slate-300"
        >
          {/* Arka Plan Hafif Yumuşak Işık Efekti */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-200/40 transition-all duration-500" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-slate-100/60 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            {/* Sol: Metin ve Aksiyon */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-snug mb-2 sm:mb-3 text-[#0c2340]">
                Simülasyonlardan Film Gecelerine, <br className="hidden sm:inline" />
                <span className="text-blue-600">Dünyayı Birlikte Keşfediyoruz.</span>
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto md:mx-0 mb-5 sm:mb-6 font-medium">
                NATO simülasyonu, Ulusların Günü kültür buluşması, akademik münazaralar ve sosyal sorumluluk atölyeleriyle teoriyi pratiğe dönüştürüyoruz.
              </p>

              <div className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#0c2340] group-hover:bg-blue-900 text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow">
                <span>Etkinlikleri Gör</span>
                <span>→</span>
              </div>
            </div>

            {/* Sağ: Üst Üste Binen Afiş Önizlemeleri (Yığın Efekti) */}
            <div className="shrink-0 relative w-44 sm:w-52 h-56 sm:h-64 flex items-center justify-center select-none">
              {/* 3. Afiş (En arkada) */}
              <div
                className="absolute w-32 sm:w-38 aspect-3/4 rounded-xl overflow-hidden shadow-md border border-slate-200/90 opacity-70 transition-transform duration-500 group-hover:rotate-8 group-hover:translate-x-3"
                style={{ transform: "rotate(6deg) translate(12px, 8px)" }}
              >
                <img
                  src="/etkinlikler/movie-night.jpg"
                  alt="Movie Night Afişi"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 2. Afiş (Ortada) */}
              <div
                className="absolute w-32 sm:w-38 aspect-3/4 rounded-xl overflow-hidden shadow-lg border border-slate-200/90 opacity-90 transition-transform duration-500 group-hover:-rotate-6 group-hover:-translate-x-3"
                style={{ transform: "rotate(-3deg) translate(-6px, 3px)" }}
              >
                <img
                  src="/etkinlikler/uluslarin-gunu.jpg"
                  alt="Ulusların Günü Afişi"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 1. Afiş (Önde, Ana Odak) */}
              <div
                className="relative z-10 w-32 sm:w-38 aspect-3/4 rounded-xl overflow-hidden shadow-xl border-2 border-white transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1"
                style={{ transform: "rotate(1deg)" }}
              >
                <img
                  src="/etkinlikler/nato-simulasyonu.jpg"
                  alt="NATO Simülasyonu Afişi"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Link>

      </div>
    </div>
  );
}