import Image from "next/image";
import type { Lang } from "@/lib/content";

const labels = {
  en: ["Field perspectives", "Geology in context", "Open-pit mining", "Drill core samples", "Chatkal landscape", "Photo credits"],
  ru: ["Полевые материалы", "Геология в контексте", "Карьерная добыча", "Образцы бурового керна", "Ландшафт Чаткала", "Авторы фотографий"],
  uz: ["Dala materiallari", "Geologiya amalda", "Ochiq kon qazish", "Burg‘ilash kernlari", "Chatqol manzarasi", "Foto mualliflari"],
};

export function FieldPhotos({ lang }: { lang: Lang }) {
  const t = labels[lang];
  return (
    <section className="field-photos section">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">{t[0]}</p>
          <h2>{t[1]}</h2>
        </div>
        <div className="field-photo-grid">
          <figure>
            <Image src="/images/landscape.webp" alt={t[4]} width={1600} height={900} sizes="(max-width: 700px) 100vw, 55vw" />
            <figcaption>{t[4]}</figcaption>
          </figure>
          <figure>
            <Image src="/images/cores.webp" alt={t[3]} width={1600} height={1067} sizes="(max-width: 700px) 100vw, 40vw" />
            <figcaption>{t[3]}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function PhotoCredits({ lang }: { lang: Lang }) {
  return (
    <details className="photo-credits">
      <summary>{labels[lang][5]}</summary>
      <ul>
        <li>{labels[lang][2]} · <a href="https://commons.wikimedia.org/wiki/File:Bingham_Canyon_Mine,_2018.jpg">Eric.Prado</a></li>
        <li>{labels[lang][3]} · <a href="https://commons.wikimedia.org/wiki/File:Drill_core_boxes_Onkalo_1.jpg">Kallerna</a></li>
        <li>{labels[lang][4]} · <a href="https://commons.wikimedia.org/wiki/File:The_landscape_of_mountain.jpg">Xabibulla Muxamedov</a></li>
      </ul>
      <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · {{ en: "Resized and cropped for display", ru: "Размер и кадрирование адаптированы для сайта", uz: "Sayt uchun o‘lchami va kadri moslashtirilgan" }[lang]}
    </details>
  );
}
