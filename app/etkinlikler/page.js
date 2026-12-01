"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const etkinlikler = [
  {
    id: 1,
    baslik: "NATO Simülasyonu",
    aciklama: [
      "Uluslararası İlişkiler Kulübü NATO Simülasyonu, katılımcıların NATO üyesi ülkelerin temsilcileri olarak yer aldığı; uluslararası güvenlik, savunma politikaları ve küresel gelişmelerin ele alındığı akademik bir simülasyon etkinliğidir.",
      "Etkinlik kapsamında katılımcılar, temsil ettikleri ülkelerin dış politika öncelikleri ve ulusal çıkarları doğrultusunda görüşlerini savunarak diplomatik müzakerelere katılır, uluslararası krizlere yönelik çözüm önerileri geliştirir ve ortak karar alma süreçlerini deneyimler.",
      "Uluslararası İlişkiler bölümü açısından önemli bir uygulama alanı sunan NATO Simülasyonu, öğrencilerin teorik derslerde edindikleri bilgileri pratikte kullanmalarına olanak tanır. Özellikle uluslararası örgütler, güvenlik çalışmaları, dış politika ve diplomasi gibi alanların daha iyi anlaşılmasını destekler. Bunun yanı sıra öğrencilerin analitik düşünme, diplomatik temsil, müzakere, hitabet ve kriz yönetimi becerilerinin geliştirilmesine katkı sağlar.",
    ],
  },
  {
    id: 2,
    baslik: "Ulusların Günü",
    aciklama: [
      "Kültürlerin Buluşması, katılımcıların farklı ülkeleri temsil ederek o ülkelerin kültürel, tarihsel ve toplumsal özelliklerini tanıttığı kültür odaklı bir etkinliktir.",
      "Etkinlik kapsamında her katılımcı bir ülkeyi temsil eder; temsil ettiği ülkenin geleneksel kıyafetlerini giyerek mutfağını, geleneklerini, müziğini, tarihini, bayrağını ve kültürel değerlerini diğer katılımcılarla paylaşır. Böylece farklı coğrafyalara ait kültürler bir araya getirilerek katılımcıların ülkeleri yakından tanıması ve kültürel çeşitliliği deneyimlemesi sağlanır.",
      "Etkinliğin temel amacı, öğrencilerin farklı toplumların kültürel özelliklerine ilişkin bilgi ve farkındalıklarını artırmak, genel kültürlerini geliştirmek ve kültürlerarası etkileşimi teşvik etmektir. Aynı zamanda eğlenceli ve etkileşimli yapısıyla öğrencilerin sosyalleşmesine, farklı kültürleri deneyimlemesine ve uluslararası bakış açısı kazanmasına katkıda bulunur.",
      "Uluslararası İlişkiler bölümü açısından önemi: Kültür, ülkelerin uluslararası alandaki kimliklerini ve diğer toplumlarla kurdukları ilişkileri şekillendiren önemli unsurlardan biridir. Bu etkinlik, kültürel diplomasi ve yumuşak güç kavramlarının günlük hayattaki karşılıklarının deneyimlenmesine olanak tanır.",
    ],
  },
  {
    id: 3,
    baslik: "Münazara Etkinliği: Fikirler Arenası",
    aciklama: [
      "Fikirler Arenası, Uluslararası İlişkiler Kulübü tarafından yönetim kurulu koordinasyonunda gerçekleştirilen, öğrencilerin güncel uluslararası gelişmeler, siyasi meseleler ve toplumsal konular üzerine farklı görüşleri savunduğu akademik bir münazara etkinliğidir.",
      "Etkinlik kapsamında katılımcılar, önceden belirlenen konu başlıkları doğrultusunda farklı görüşleri temsil eden gruplara ayrılır. Yönetim kurulu tarafından belirlenen kurallar ve moderasyon çerçevesinde yürütülen münazara sürecinde katılımcılar, savundukları görüşleri araştırmaya dayalı argümanlarla destekler, karşıt fikirleri değerlendirir ve düşüncelerini belirli bir düzen içerisinde ifade eder.",
    ],
  },
  {
    id: 4,
    baslik: "Movie Night (Film Gecesi)",
    aciklama: [
      "Movie Night, Uluslararası İlişkiler Kulübü tarafından öğrencilerin uluslararası ilişkiler, siyaset, diplomasi, tarih ve küresel gelişmelerle bağlantılı sinema yapımlarını birlikte izlemelerini ve değerlendirmelerini amaçlayan kültürel ve akademik bir etkinliktir.",
      "Etkinlik kapsamında uluslararası ilişkiler alanıyla bağlantılı filmler ve belgeseller belirlenerek ortak izleme programları düzenlenir. Gösterimlerin ardından filmde ele alınan siyasi olaylar, tarihsel süreçler, diplomatik ilişkiler ve toplumsal meseleler üzerine katılımcılar arasında fikir alışverişi gerçekleştirilir.",
      "Movie Night, Uluslararası İlişkiler öğrencilerinin derslerde edindikleri teorik bilgileri sinema aracılığıyla farklı örnekler üzerinden değerlendirmelerine olanak tanır. Özellikle siyasi tarih, uluslararası güvenlik, dış politika, diplomasi ve uluslararası hukuk gibi alanlara ilişkin farkındalık kazandırmayı hedefler.",
      "Etkinlik aynı zamanda öğrencilerin sosyalleşmesini, ortak ilgi alanları etrafında bir araya gelmesini ve akademik öğrenme sürecini daha keyifli ve etkileşimli bir ortamda sürdürmesini destekler.",
    ],
  },
  {
    id: 5,
    baslik: "Sosyal Sorumluluk Workshopları",
    aciklama: [
      "Sosyal Sorumluluk Workshopları, Uluslararası İlişkiler Kulübü Eğitim ve Sosyal Sorumluluk Departmanı koordinasyonunda gerçekleştirilen, öğrencilerin toplumsal sorunlara yönelik farkındalıklarını artırmayı ve sosyal sorumluluk bilincini geliştirmeyi amaçlayan uygulamalı atölye çalışmalarıdır.",
      "Workshoplar kapsamında çevre bilinci, toplumsal dayanışma, dezavantajlı grupların desteklenmesi, hayvan hakları, gönüllülük ve toplumsal eşitlik gibi farklı konular ele alınır. Belirlenen temalar doğrultusunda katılımcıların aktif olarak yer aldığı etkinlikler, üretim çalışmaları ve farkındalık faaliyetleri düzenlenir.",
      "Bu çalışmalar, öğrencilerin toplumsal meselelere karşı duyarlılık geliştirmelerine, çözüm odaklı düşünmelerine ve gönüllülük faaliyetlerine katılmalarına olanak tanır. Uluslararası İlişkiler disiplini açısından ise küresel sorunların yerel düzeydeki yansımalarını anlamayı, sürdürülebilir kalkınma, insan hakları ve toplumsal sorumluluk gibi kavramları uygulama alanında değerlendirmeyi destekler.",
      "Workshopların temel amacı, öğrencilerin akademik gelişimlerinin yanı sıra toplumsal sorumluluk bilinci yüksek, duyarlı ve aktif bireyler olarak yetişmelerine katkıda bulunmaktır.",
    ],
  },
  {
    id: 6,
    baslik: "Eğlenceli ve Gelişim Odaklı Departman Toplantıları",
    aciklama: [
      "Eğlenceli ve Gelişim Odaklı Departman Toplantıları, Uluslararası İlişkiler Kulübü bünyesindeki departmanların koordinasyonunu güçlendirmek, üyelerin kişisel ve akademik gelişimlerini desteklemek ve kulüp içi etkileşimi artırmak amacıyla düzenlenen interaktif toplantılardır.",
      "Toplantılar kapsamında departmanların yürüttüğü çalışmalar değerlendirilir, yeni proje ve etkinlik fikirleri geliştirilir, görev dağılımları yapılır ve gelecek dönem hedefleri belirlenir. Bunun yanı sıra iletişim, ekip çalışması, liderlik, organizasyon ve proje yönetimi gibi konularda gelişim odaklı çalışmalar gerçekleştirilir.",
      "Toplantıların yalnızca idari süreçlerle sınırlı kalmaması amacıyla bilgi yarışmaları, grup etkinlikleri, yaratıcı uygulamalar ve takım çalışmaları gibi eğlenceli içeriklere de yer verilir. Böylece üyelerin hem öğrenebilecekleri hem de keyifli vakit geçirerek birbirleriyle etkileşim kurabilecekleri bir ortam oluşturulur.",
      "Bu toplantıların temel amacı, kulüp üyelerinin kişisel ve profesyonel gelişimlerine katkıda bulunurken ekip ruhunu, kurumsal aidiyeti ve departmanlar arası iş birliğini güçlendirmektir.",
    ],
  },
];

export default function EtkinliklerPage() {
  const [acikId, setAcikId] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Modal açıldığında arka plan kaydırmasını kilitle ve ESC tuşunu dinle
  useEffect(() => {
    if (acikId !== null) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") setAcikId(null);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [acikId]);

  const acikEtkinlik = etkinlikler.find((e) => e.id === acikId);

  return (
    <div className="min-h-screen py-16 sm:py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Üst Başlık Alanı */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-[#0c2340] tracking-tight">
            Etkinlikler
          </h1>
          <p className="text-base sm:text-xl font-semibold text-slate-600 mt-4 leading-snug max-w-2xl mx-auto">
            Dünya gündemini birlikte tartışıyoruz.
          </p>
        </div>

        {/* 6 Etkinlik Kartı — Sadece Başlıklar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {etkinlikler.map((etkinlik) => (
            <button
              key={etkinlik.id}
              onClick={() => setAcikId(etkinlik.id)}
              className="group relative w-full min-h-[130px] sm:min-h-[145px] text-center bg-white rounded-2xl border border-slate-200/90 hover:border-blue-300 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 sm:p-7 flex flex-col items-center justify-center cursor-pointer"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0c2340] group-hover:text-blue-700 transition-colors leading-snug max-w-md">
                {etkinlik.baslik}
              </h2>
              <span className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-400 group-hover:text-blue-600 mt-3 transition-colors">
                <span>Detayları gör</span>
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Portal — Tıklanan etkinlik ekranın tam ortasında ve arkası bulanık açılır */}
      {mounted &&
        acikEtkinlik &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 w-screen h-[100dvh] overscroll-contain"
            onClick={() => setAcikId(null)}
          >
            {/* Blurlu Karartma */}
            <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />

            {/* Modal Kartı */}
            <div
              className="relative z-10 bg-white rounded-3xl shadow-2xl border border-slate-200/80 max-w-2xl w-full max-h-[85dvh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Başlık + Kapat Butonu */}
              <div className="shrink-0 flex items-start justify-between gap-4 p-6 sm:p-8 pb-4 sm:pb-5 border-b border-slate-100">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#0c2340] tracking-tight leading-tight">
                  {acikEtkinlik.baslik}
                </h2>

                <button
                  onClick={() => setAcikId(null)}
                  className="shrink-0 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  aria-label="Kapat"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Açıklama */}
              <div className="flex-1 min-h-0 overflow-y-auto p-6 sm:p-8 pt-5 sm:pt-6">
                <div className="border-l-2 border-blue-500/40 pl-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed space-y-3.5 sm:space-y-4">
                  {Array.isArray(acikEtkinlik.aciklama) ? (
                    acikEtkinlik.aciklama.map((paragraf, i) => (
                      <p key={i}>{paragraf}</p>
                    ))
                  ) : (
                    <p>{acikEtkinlik.aciklama}</p>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
