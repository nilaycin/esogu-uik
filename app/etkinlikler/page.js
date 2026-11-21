"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const etkinlikler = [
  {
    id: 1,
    baslik: "NATO Simülasyonu",
    afis: "/etkinlikler/nato-simulasyonu.jpg",
    aciklama: [
      "Uluslararası İlişkiler Kulübü NATO Simülasyonu, katılımcıların NATO üyesi ülkelerin temsilcileri olarak yer aldığı; uluslararası güvenlik, savunma politikaları ve küresel gelişmelerin ele alındığı akademik bir simülasyon etkinliğidir.",
      "Etkinlik kapsamında katılımcılar, temsil ettikleri ülkelerin dış politika öncelikleri ve ulusal çıkarları doğrultusunda görüşlerini savunarak diplomatik müzakerelere katılır, uluslararası krizlere yönelik çözüm önerileri geliştirir ve ortak karar alma süreçlerini deneyimler.",
      "Uluslararası İlişkiler bölümü açısından önemli bir uygulama alanı sunan NATO Simülasyonu, öğrencilerin teorik derslerde edindikleri bilgileri pratikte kullanmalarına olanak tanır. Özellikle uluslararası örgütler, güvenlik çalışmaları, dış politika ve diplomasi gibi alanların daha iyi anlaşılmasını destekler. Bunun yanı sıra öğrencilerin analitik düşünme, diplomatik temsil, müzakere, hitabet ve kriz yönetimi becerilerinin geliştirilmesine katkı sağlar.",
    ],
  },
  {
    id: 2,
    baslik: "Ulusların Günü",
    afis: "/etkinlikler/uluslarin-gunu.jpg",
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
    afis: "/etkinlikler/munazara.jpg",
    aciklama: [
      "Fikirler Arenası, Uluslararası İlişkiler Kulübü tarafından yönetim kurulu koordinasyonunda gerçekleştirilen, öğrencilerin güncel uluslararası gelişmeler, siyasi meseleler ve toplumsal konular üzerine farklı görüşleri savunduğu akademik bir münazara etkinliğidir.",
      "Etkinlik kapsamında katılımcılar, önceden belirlenen konu başlıkları doğrultusunda farklı görüşleri temsil eden gruplara ayrılır. Yönetim kurulu tarafından belirlenen kurallar ve moderasyon çerçevesinde yürütülen münazara sürecinde katılımcılar, savundukları görüşleri araştırmaya dayalı argümanlarla destekler, karşıt fikirleri değerlendirir ve düşüncelerini belirli bir düzen içerisinde ifade eder.",
    ],
  },
  {
    id: 4,
    baslik: "Movie Night (Film Gecesi)",
    afis: "/etkinlikler/movie-night.jpg",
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
    afis: "/etkinlikler/sosyal-sorumluluk.jpg",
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
    afis: "/etkinlikler/departman-toplantilari.jpg",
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

  // Modal açıldığında arkadaki sayfanın kaymasını kilitle
  useEffect(() => {
    if (acikId !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [acikId]);

  const acikEtkinlik = etkinlikler.find((e) => e.id === acikId);

  return (
    <div className="min-h-screen py-16 sm:py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Üst Başlık Alanı */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-[#0c2340] tracking-tight">
            Etkinlikler
          </h1>
          <p className="text-base sm:text-xl font-semibold text-slate-600 mt-4 leading-snug max-w-2xl mx-auto">
            Dünya gündemini birlikte tartışıyoruz.
          </p>
        </div>

        {/* 6 Etkinlik Kartı — Afiş Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {etkinlikler.map((etkinlik) => (
            <button
              key={etkinlik.id}
              onClick={() => setAcikId(etkinlik.id)}
              className="relative w-full text-left group"
            >
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-3/4 group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={etkinlik.afis}
                  alt={etkinlik.baslik}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex flex-col justify-end p-5 sm:p-6">
                  <h2 className="text-white font-extrabold text-base sm:text-lg leading-snug drop-shadow-sm">
                    {etkinlik.baslik}
                  </h2>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal Portal — Sayfanın neresinde olunursa olunsun kullanıcının ekranının tam ortasına sabitlenir */}
      {mounted &&
        acikEtkinlik &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 w-screen h-[100dvh] overscroll-contain"
            onClick={() => setAcikId(null)}
          >
            {/* Blurlu Karartma */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal İçerik */}
            <div
              className="relative z-10 flex flex-col md:flex-row gap-4 sm:gap-6 max-w-4xl w-full max-h-[88dvh] md:max-h-[85vh] animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sol: Afiş (Mobilde kompakt 3:4 boyutta kalarak açıklamaya bolca yer bırakır) */}
              <div className="shrink-0 flex justify-center md:block">
                <div className="w-32 sm:w-40 md:w-72 lg:w-80 rounded-2xl overflow-hidden shadow-xl aspect-3/4">
                  <img
                    src={acikEtkinlik.afis}
                    alt={acikEtkinlik.baslik}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Sağ: Başlık + Açıklama */}
              <div className="flex-1 min-h-0 bg-white rounded-2xl shadow-2xl p-6 sm:p-8 overflow-y-auto relative">
                {/* Kapat Butonu */}
                <button
                  onClick={() => setAcikId(null)}
                  className="sticky top-0 float-right -mt-2 -mr-2 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 shadow-sm flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
                  aria-label="Kapat"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#0c2340] tracking-tight leading-tight mb-4 sm:mb-6 pr-8">
                  {acikEtkinlik.baslik}
                </h2>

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
