"use client";

import { useState, useRef } from "react";
import { kureselPerspektifYazilari } from "../../data/kureselPerspektif";

export default function KureselPerspektifPage() {
  const [seciliId, setSeciliId] = useState(kureselPerspektifYazilari[0].id);
  const [kopyalandi, setKopyalandi] = useState(false);
  const okumaAlaniRef = useRef(null);

  const aktifYazi =
    kureselPerspektifYazilari.find((yazi) => yazi.id === seciliId) ||
    kureselPerspektifYazilari[0];

  const yaziSec = (id) => {
    setSeciliId(id);
    setKopyalandi(false);
    if (okumaAlaniRef.current) {
      okumaAlaniRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const linkKopyala = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setKopyalandi(true);
      setTimeout(() => setKopyalandi(false), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/70 text-slate-900 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Üst Başlık Alanı */}
        <header className="border-b border-slate-200 pb-8 mb-12 text-center">
      
          <h1 className="text-3xl sm:text-5xl font-black text-[#0c2340] tracking-tight mb-3">
            Küresel Perspektif
          </h1>
          <p className="text-base sm:text-xl font-semibold text-slate-600 mt-4 leading-snug max-w-2xl mx-auto">
            Dünya siyaseti ve güncel küresel meseleler üzerine yönetim kurulu üyelerimizin kaleme aldığı analizler.
          </p>
        </header>

        {/* PC Split View (Sol: Başlık Listesi | Sağ: Okuma Alanı) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* SOL SÜTUN: Yazı Listesi (Sticky) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <div className="flex items-center justify-between px-1 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Bu Sayıdaki Yazılar ({String(kureselPerspektifYazilari.length).padStart(2, "0")})
              </span>
            </div>

            {kureselPerspektifYazilari.map((yazi) => {
              const aktifMi = yazi.id === seciliId;
              return (
                <button
                  key={yazi.id}
                  onClick={() => yaziSec(yazi.id)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-200 border ${
                    aktifMi
                      ? "bg-white border-blue-600/30 shadow-md shadow-slate-200/60 ring-1 ring-blue-600/20"
                      : "bg-white/60 hover:bg-white border-slate-200/80 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span
                      className={`font-mono font-bold ${
                        aktifMi ? "text-blue-700" : "text-slate-400"
                      }`}
                    >
                      {yazi.numara} — {yazi.kategori}
                    </span>
                    <span className="text-slate-400">{yazi.okumaSuresi}</span>
                  </div>

                  <h2
                    className={`font-serif text-base font-bold leading-snug line-clamp-2 ${
                      aktifMi ? "text-slate-900" : "text-slate-700"
                    }`}
                  >
                    {yazi.baslik}
                  </h2>
                </button>
              );
            })}
          </aside>

          {/* SAĞ SÜTUN: Seçilen Yazının Tamamı */}
          <article
            ref={okumaAlaniRef}
            className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 md:p-14 scroll-mt-28"
          >
            {/* Makale Üst Bilgisi */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-8">
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700">
                  {aktifYazi.kategori}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">{aktifYazi.tarih}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">{aktifYazi.okumaSuresi}</span>
              </div>

              <button
                onClick={linkKopyala}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
              >
                {kopyalandi ? "✓ Bağlantı Kopyalandı" : "Yazıyı Paylaş"}
              </button>
            </div>

            {/* Makale Başlığı ve Spot Özet */}
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight mb-5">
              {aktifYazi.baslik}
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-10 pb-8 border-b border-slate-100">
              {aktifYazi.ozet}
            </p>

            {/* Üst Paragraflar (İlk paragrafta dergi stili büyük başlangıç harfi) */}
            <div className="space-y-6 text-slate-700 text-[17px] leading-[1.85]">
              {aktifYazi.paragraflarUst.map((item, index) => {
                const isObj = typeof item === "object";
                if (isObj && item.type === "heading") {
                  return (
                    <h3 key={index} className="text-xl font-extrabold text-[#0c2340] mt-8 mb-1 leading-snug">
                      {item.text}
                    </h3>
                  );
                }
                if (isObj && item.type === "listitem") {
                  return (
                    <div key={index} className="pl-5 border-l-2 border-blue-200">
                      <span className="font-bold text-[#0c2340]">{item.label}: </span>
                      {item.text}
                    </div>
                  );
                }
                const metin = isObj ? item.text : item;
                const ilkParagraf = aktifYazi.paragraflarUst.findIndex(
                  (i) => typeof i === "string" || (typeof i === "object" && i.type === "paragraph")
                ) === index;
                return (
                  <p
                    key={index}
                    className={
                      ilkParagraf
                        ? "first-letter:float-left first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-slate-900 first-letter:mr-3 first-letter:mt-1"
                        : ""
                    }
                  >
                    {metin}
                  </p>
                );
              })}
            </div>

            {/* Vurucu Ara Soru / Alıntı Kutusu */}
            {aktifYazi.oneCikanSoru && (
              <blockquote className="my-10 pl-6 border-l-4 border-blue-600 bg-slate-50/80 py-5 pr-6 rounded-r-2xl">
                <p className="font-serif text-xl md:text-2xl font-semibold text-slate-900 italic leading-snug">
                  “{aktifYazi.oneCikanSoru}”
                </p>
              </blockquote>
            )}

            {/* Alt Paragraflar */}
            <div className="space-y-6 text-slate-700 text-[17px] leading-[1.85]">
              {aktifYazi.paragraflarAlt.map((item, index) => {
                const isObj = typeof item === "object";
                if (isObj && item.type === "heading") {
                  return (
                    <h3 key={index} className="text-xl font-extrabold text-[#0c2340] mt-8 mb-1 leading-snug">
                      {item.text}
                    </h3>
                  );
                }
                if (isObj && item.type === "listitem") {
                  return (
                    <div key={index} className="pl-5 border-l-2 border-blue-200">
                      <span className="font-bold text-[#0c2340]">{item.label}: </span>
                      {item.text}
                    </div>
                  );
                }
                const metin = isObj ? item.text : item;
                return <p key={index}>{metin}</p>;
              })}
            </div>

            {/* Yazar İsmi */}
            {aktifYazi.yazar && (
              <div className="mt-8 pt-4 flex justify-end">
                <span className="text-base sm:text-lg font-black text-[#0c2340] tracking-tight">
                  {aktifYazi.yazar}
                </span>
              </div>
            )}

            {/* Kaynakça */}
            {aktifYazi.kaynakca && aktifYazi.kaynakca.length > 0 && (
              <div className="mt-12 pt-8 border-t border-slate-200/90">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Kaynakça
                </h4>
                <ol className="list-decimal list-outside ml-5 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {aktifYazi.kaynakca.map((kaynak, idx) => {
                    const cleanText = kaynak.replace(/^(\d+[\.\)]|[*•-])\s*/, "");
                    const urlRegex = /(https?:\/\/[^\s]+)/g;
                    const parts = cleanText.split(urlRegex);
                    return (
                      <li key={idx} className="pl-1">
                        {parts.map((part, i) =>
                          urlRegex.test(part) ? (
                            <a
                              key={i}
                              href={part}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 underline underline-offset-2 break-all"
                            >
                              {part}
                            </a>
                          ) : (
                            part
                          )
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {/* Alt Navigasyon (Önceki / Sonraki Yazı Geçişi) */}
            <div className="mt-14 pt-8 border-t border-slate-200 flex items-center justify-between gap-4">
              {aktifYazi.id > 1 ? (
                <button
                  onClick={() => yaziSec(aktifYazi.id - 1)}
                  className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition"
                >
                  ← Önceki Yazı
                </button>
              ) : (
                <div />
              )}

              {aktifYazi.id < kureselPerspektifYazilari.length && (
                <button
                  onClick={() => yaziSec(aktifYazi.id + 1)}
                  className="text-sm font-semibold text-blue-700 hover:text-blue-800 transition ml-auto"
                >
                  Sonraki Yazıya Geç →
                </button>
              )}
            </div>
          </article>

        </div>
      </div>
    </main>
  );
}