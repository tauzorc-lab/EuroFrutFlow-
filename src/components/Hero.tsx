// "use client": the texts come from the selected language, which is chosen in the browser
"use client";

// Hero: first section of the page, with the big background photo, the main title (h1),
// the description, three highlights and the "VER CATÁLOGO" button.
// Mobile-first: base classes are for phones, "lg:" classes (1024px and up) keep the desktop design.

// Google Fonts loaded through Next.js (downloaded at build time, no layout shift)
import { Sora, Inter, Plus_Jakarta_Sans } from "next/font/google";

// Font configurations must live outside the component,
// so they are created only once and not on every render.
// "latin" downloads only the characters we need (including accents).
const sora = Sora({
  subsets: ["latin"],
}); // Used in the main title (h1)

const inter = Inter({
  subsets: ["latin"],
}); // Used in the description paragraph and the CTA button

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
}); // Used in the highlights row

// Next.js optimized image component (resizes, converts to WebP, lazy-loads)
import Image from "next/image";
// Texts in the selected language
import { useLanguage } from "@/i18n/useLanguage";
import { withBasePath } from "@/lib/basePath";

export default function Hero() {
  // "t" holds every text of the site in the current language (t.hero.badge, t.hero.cta...)
  const { t } = useLanguage();

  return (
    // "relative" makes this section the reference point for every
    // "absolute" element inside it (the image and the scroll indicator).
    // The id allows anchor links (href="#inicio") to scroll here.
    // Height: at least 640px on phones (grows with the content), fixed 822px on desktop.
    <section id="inicio" className="relative w-full min-h-[640px] lg:min-h-0 lg:h-[822px]">
      {/* Background image.
          "fill" stretches the image to cover its parent (the section),
          "object-cover" crops it without distortion (like background-size: cover),
          "priority" loads it first because it is visible right away,
          "brightness-50" darkens it so the white text is readable. */}
      <Image
        src={withBasePath("/images/fazenda-de-fruta.jpg")}
        alt={t.hero.imageAlt}
        fill
        priority
        className="object-cover brightness-50"
      />
       {/* Content wrapper.
          "relative z-10" puts the content above the absolute image.
          "flex flex-col" stacks the blocks vertically.
          The left/top padding matches the Figma positions (desktop);
          on phones there is a 20px margin on both sides. */}
    <div className="relative z-10 h-full flex flex-col justify-start pl-5 pr-5 pt-12 pb-16 lg:pl-[38px] lg:pr-0 lg:pt-[108px] lg:pb-0 text-white">

      {/* 1. Badge (pill-shaped label).
            "w-fit" keeps it only as wide as its content;
            without it, a flex-col child stretches to full width. */}

    <div className="flex items-center gap-[10px] lg:gap-[15px] w-fit max-w-full px-[14px] py-[6px] lg:px-[19px] lg:py-[8px] rounded-full border-2 border-[#2A5A3B]/60 bg-[#163422]/80">
      {/* Orange dot: an empty square turned into a circle with rounded-full */}
      <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-[#EFA13C]"></span>
      {/* Badge text: 12px on phones, 21px on desktop */}
      <span className="font-[Arial] font-bold text-[12px] leading-[18px] lg:text-[21px] lg:leading-[32px] tracking-[0.5px] text-[#B6DCC0]">{t.hero.badge}</span>
    </div>

  {/* 2. Title box ("glass" effect).
      bg-white/5 = white at 5% opacity,
      border-white/10 = subtle white border,
      backdrop-blur blurs the photo behind the box.
      "-ml-[5px]" pulls the box 5px left to match the design.
      Full width on phones, fixed 825px on desktop. */}
  <div className="flex flex-col w-full lg:w-[825px] mt-[17px] lg:-ml-[5px] pl-[20px] pr-[16px] pt-[14px] pb-[18px] lg:pl-[32px] lg:pr-0 lg:pt-[25px] lg:pb-[23px] rounded-[28px] lg:rounded-[49px] bg-white/5 border-[1.5px] border-white/10 backdrop-blur-[3px]">
  {/* Main title of the page: the only h1 on the page (SEO and accessibility).
      Line height equal to font size and negative letter spacing
      keep the big text tight, as in the design.
      Size: 36px on phones, 54px on tablets, 73px on desktop. */}
   <h1 className={`${sora.className} text-[36px] leading-[40px] tracking-[-1px] mt-[8px] sm:text-[54px] sm:leading-[56px] lg:text-[73px] lg:leading-[73px] lg:tracking-[-1.8px] lg:mt-[18px] font-bold`}>
    {/* First line highlighted in yellow */}
      <span className="text-[#FABB05]">{t.hero.titleHighlight}</span>
      <br />
      {t.hero.titleLine2}
      <br />
      {t.hero.titleLine3}
    </h1>
  </div>

  {/* 3. Description paragraph.
      "ml-[28px]" aligns it with the title text (not with the box edge).
      "max-w" limits the width so the text wraps like in the design.
      text-white/80 = white at 80% opacity (softer than the title).
      The line break (<br>) only exists on desktop; on phones the text wraps naturally,
      and {" "} keeps a space between the two parts. */}
<p className={`${inter.className} mt-[14px] lg:mt-[9px] lg:ml-[28px] max-w-[896px] text-[17px] leading-[27px] lg:text-[24px] lg:leading-[38px] font-light text-white/80`}>
  {t.hero.descriptionLine1}{" "}
  <br className="hidden lg:inline" />
  {t.hero.descriptionLine2}
</p>

{/* 4. Bottom row: highlights on the left, button on the right.
    "justify-between" pushes each group to one side.
    "pr-[61px]" keeps the button away from the right edge.
    On phones everything is stacked in one column (flex-col). */}
<div className="flex flex-col items-start gap-7 lg:flex-row lg:justify-between lg:items-center lg:gap-0 mt-[28px] lg:mt-[37px] lg:ml-[28px] lg:pr-[61px]">

    {/* Highlights: three items separated by small dots.
      The <p> sets the regular (gray) text style,
      and the <span> overrides it for the bold (white) part.
      One below the other on phones, in a row on desktop. */}
  <div className={`${jakarta.className} flex flex-col items-start gap-[10px] lg:flex-row lg:items-center lg:gap-[31px]`}>
  <p className="text-[15px] leading-[22px] lg:text-[18px] lg:leading-[26px] font-normal text-[#D4D4D8]">
    <span className="text-[17px] leading-[24px] lg:text-[21px] lg:leading-[31px] font-bold text-white">{t.hero.highlights[0].strong}</span> {t.hero.highlights[0].rest}
  </p>
  {/* Dot separator (only on desktop, where the items are in a row) */}
  <span className="hidden lg:block w-1.5 h-1.5 rounded-full bg-white/30"></span>

  <p className="text-[15px] leading-[22px] lg:text-[18px] lg:leading-[26px] font-normal text-[#D4D4D8]">
    <span className="text-[17px] leading-[24px] lg:text-[21px] lg:leading-[31px] font-bold text-white">{t.hero.highlights[1].strong}</span> {t.hero.highlights[1].rest}
  </p>
  {/* Dot separator */} 
  <span className="hidden lg:block w-1.5 h-1.5 rounded-full bg-white/30"></span>

  <p className="text-[15px] leading-[22px] lg:text-[18px] lg:leading-[26px] font-normal text-[#D4D4D8]">
    <span className="text-[17px] leading-[24px] lg:text-[21px] lg:leading-[31px] font-bold text-white">{t.hero.highlights[2].strong}</span> {t.hero.highlights[2].rest}
  </p>
</div>
  
  {/* Call-to-action button: links to the products section.
   Transparent with a white border; on hover it gets
    the same "glass" effect as the title box. */}
  <a
  href="#produtos"
  className={`${inter.className} text-[14px] leading-[20px] font-semibold text-white px-[32px] pt-[16px] pb-[17px] rounded-[6px] border-2 border-white/30 hover:bg-white/5 hover:backdrop-blur-[3px]`}>
  {t.hero.cta}
  </a>
</div>
</div>

{/* Scroll indicator: a mouse icon at the bottom of the section.
    "absolute bottom-[32px]" places it near the bottom edge.
    "left-1/2 -translate-x-1/2" centers it horizontally:
    left-1/2 moves its left edge to the middle,
    -translate-x-1/2 pulls it back by half of its own width.
    Decorative only (not a link); hidden on phones and tablets ("hidden lg:flex"). */}
<div
  className="absolute bottom-[32px] left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-3 text-white/70"
>
  {/* Mouse body: a tall, narrow box with fully rounded corners */}
  <span className="flex justify-center w-[26px] h-[42px] pt-2 rounded-full border-2 border-white/50">
  {/* Mouse wheel: a small bar that bounces (Tailwind's built-in animation) */}
    <span className="w-1 h-2 rounded-full bg-white animate-bounce"></span>
  </span>
  <span className="text-[12px] tracking-[2px]">{t.hero.scroll}</span>
</div>

</section>
  );
}