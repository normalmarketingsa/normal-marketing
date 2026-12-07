// ==========================================
// صور تصورية (Concept) — SVG نصي عادي (بدون Base64) لسهولة النسخ
// استبدل مفتاح svg في portfolioData بـ img ومسار صورة حقيقية متى جهزت مشاريعكم
// ==========================================
const CONCEPT_SVGS = {
  office1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0B1424"/>
      <stop offset="1" stop-color="#16345c"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <g transform="rotate(-4 500 355)">
  <rect x="300" y="70" width="400" height="570" rx="14" fill="#fff" opacity="1" />
  <rect x="300" y="70" width="400" height="150" rx="14" fill="#1E78BD" opacity="1" />
  <rect x="300" y="190" width="400" height="30" rx="0" fill="#1E78BD" opacity="1" />
  <text x="335" y="150" font-family="Helvetica,Arial,sans-serif" font-size="46" font-weight="700" fill="#fff" text-anchor="start" opacity="1">AURA</text>
  <text x="335" y="192" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700" fill="#fff" text-anchor="start" opacity="0.85">Company Profile</text>
  <rect x="335" y="270" width="330" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="296" width="280" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="322" width="230" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="348" width="330" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="374" width="280" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="400" width="230" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="540" width="38" height="60" rx="6" fill="#1E78BD" opacity="0.35" />
  <rect x="393" y="500" width="38" height="100" rx="6" fill="#1E78BD" opacity="0.48" />
  <rect x="451" y="520" width="38" height="80" rx="6" fill="#1E78BD" opacity="0.61" />
  <rect x="509" y="470" width="38" height="130" rx="6" fill="#1E78BD" opacity="0.74" />
  <rect x="567" y="490" width="38" height="110" rx="6" fill="#1E78BD" opacity="0.87" />
  </g>
</svg>`,
  office2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f2d33"/>
      <stop offset="1" stop-color="#1e5a5f"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <g transform="rotate(-4 500 355)">
  <rect x="300" y="70" width="400" height="570" rx="14" fill="#fff" opacity="1" />
  <rect x="300" y="70" width="400" height="150" rx="14" fill="#0E9F8E" opacity="1" />
  <rect x="300" y="190" width="400" height="30" rx="0" fill="#0E9F8E" opacity="1" />
  <text x="335" y="150" font-family="Helvetica,Arial,sans-serif" font-size="46" font-weight="700" fill="#fff" text-anchor="start" opacity="1">NOVA</text>
  <text x="335" y="192" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700" fill="#fff" text-anchor="start" opacity="0.85">Company Profile</text>
  <rect x="335" y="270" width="330" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="296" width="280" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="322" width="230" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="348" width="330" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="374" width="280" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="400" width="230" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="335" y="540" width="38" height="60" rx="6" fill="#0E9F8E" opacity="0.35" />
  <rect x="393" y="500" width="38" height="100" rx="6" fill="#0E9F8E" opacity="0.48" />
  <rect x="451" y="520" width="38" height="80" rx="6" fill="#0E9F8E" opacity="0.61" />
  <rect x="509" y="470" width="38" height="130" rx="6" fill="#0E9F8E" opacity="0.74" />
  <rect x="567" y="490" width="38" height="110" rx="6" fill="#0E9F8E" opacity="0.87" />
  </g>
</svg>`,
  studio1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1020"/>
      <stop offset="1" stop-color="#182036"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <defs>
    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b1d4a"/>
      <stop offset="1" stop-color="#ff7a45"/>
    </linearGradient>
    <clipPath id="cl"><rect x="120" y="70" width="960" height="540" rx="18"/></clipPath>
  </defs>
  <g clip-path="url(#cl)">
    <rect x="120" y="70" width="960" height="540" rx="0" fill="url(#sk)" opacity="1" />
    <circle cx="780" cy="340" r="72" fill="#ffd166"/>
    <circle cx="780" cy="340" r="130" fill="#ffd166" opacity=".18"/>
    <polygon points="120,610 330,390 480,510 650,340 860,545 1080,420 1080,610" fill="#0b1020" opacity=".88"/>
  </g>
  <circle cx="600" cy="330" r="50" fill="#fff" opacity=".92"/>
  <polygon points="585,306 585,354 626,330" fill="#0b1020"/>
  <rect x="120" y="640" width="960" height="76" rx="12" fill="#000" opacity="0.45" />
  <rect x="140" y="656" width="130" height="44" rx="8" fill="#ffd166" opacity="0.9" /><rect x="290" y="656" width="110" height="44" rx="8" fill="#4DA3F0" opacity="0.9" /><rect x="440" y="656" width="140" height="44" rx="8" fill="#2b1d4a" opacity="0.9" /><rect x="590" y="656" width="120" height="44" rx="8" fill="#ffd166" opacity="0.9" /><rect x="740" y="656" width="130" height="44" rx="8" fill="#7FC0FF" opacity="0.9" /><rect x="890" y="656" width="110" height="44" rx="8" fill="#2b1d4a" opacity="0.9" />
  <rect x="560" y="632" width="4" height="92" rx="2" fill="#fff" opacity="1" />
</svg>`,
  studio2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1020"/>
      <stop offset="1" stop-color="#182036"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <defs>
    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#12305a"/>
      <stop offset="1" stop-color="#4dc3ff"/>
    </linearGradient>
    <clipPath id="cl"><rect x="120" y="70" width="960" height="540" rx="18"/></clipPath>
  </defs>
  <g clip-path="url(#cl)">
    <rect x="120" y="70" width="960" height="540" rx="0" fill="url(#sk)" opacity="1" />
    <circle cx="780" cy="340" r="72" fill="#e8f6ff"/>
    <circle cx="780" cy="340" r="130" fill="#e8f6ff" opacity=".18"/>
    <polygon points="120,610 330,390 480,510 650,340 860,545 1080,420 1080,610" fill="#0b1020" opacity=".88"/>
  </g>
  <circle cx="600" cy="330" r="50" fill="#fff" opacity=".92"/>
  <polygon points="585,306 585,354 626,330" fill="#0b1020"/>
  <rect x="120" y="640" width="960" height="76" rx="12" fill="#000" opacity="0.45" />
  <rect x="140" y="656" width="130" height="44" rx="8" fill="#e8f6ff" opacity="0.9" /><rect x="290" y="656" width="110" height="44" rx="8" fill="#4DA3F0" opacity="0.9" /><rect x="440" y="656" width="140" height="44" rx="8" fill="#12305a" opacity="0.9" /><rect x="590" y="656" width="120" height="44" rx="8" fill="#e8f6ff" opacity="0.9" /><rect x="740" y="656" width="130" height="44" rx="8" fill="#7FC0FF" opacity="0.9" /><rect x="890" y="656" width="110" height="44" rx="8" fill="#12305a" opacity="0.9" />
  <rect x="560" y="632" width="4" height="92" rx="2" fill="#fff" opacity="1" />
</svg>`,
  art1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F4F7FB"/>
      <stop offset="1" stop-color="#DDE8F4"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <rect x="90" y="90" width="470" height="570" rx="24" fill="#fff" opacity="1" />
  <circle cx="290" cy="290" r="95" fill="#1E78BD"/><circle cx="360" cy="290" r="95" fill="#7FC0FF" opacity=".85"/>
  <text x="325" y="470" font-family="Helvetica,Arial,sans-serif" font-size="50" font-weight="800" fill="#1E2A3B" text-anchor="middle" opacity="1">Lumen</text>
  <text x="325" y="510" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="600" fill="#64748B" text-anchor="middle" opacity="1">Brand identity</text>
  <rect x="610" y="110" width="100" height="150" rx="16" fill="#1E78BD" opacity="1" />
  <rect x="728" y="110" width="100" height="150" rx="16" fill="#7FC0FF" opacity="1" />
  <rect x="846" y="110" width="100" height="150" rx="16" fill="#1E2A3B" opacity="1" />
  <rect x="964" y="110" width="100" height="150" rx="16" fill="#E5EAF1" opacity="1" />
  <rect x="610" y="290" width="460" height="190" rx="22" fill="#fff" opacity="1" />
  <text x="650" y="420" font-family="Helvetica,Arial,sans-serif" font-size="120" font-weight="800" fill="#1E2A3B" text-anchor="start" opacity="1">Aa</text>
  <text x="860" y="360" font-family="Helvetica,Arial,sans-serif" font-size="20" font-weight="700" fill="#64748B" text-anchor="start" opacity="1">Typography</text>
  <text x="860" y="400" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="600" fill="#94A3B8" text-anchor="start" opacity="1">Regular · Bold · Black</text>
  <rect x="610" y="510" width="210" height="130" rx="14" fill="#1E78BD" opacity="1" transform="rotate(-5 715 575)"/><text transform="rotate(-5 715 575)" x="640" y="590" font-family="Helvetica,Arial,sans-serif" font-size="26" font-weight="800" fill="#fff">Lumen</text>
  <rect x="850" y="520" width="220" height="130" rx="14" fill="#fff" opacity="1" />
  <circle cx="890" cy="560" r="16" fill="#7FC0FF"/>
  <rect x="880" y="600" width="140" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="880" y="620" width="100" height="10" rx="5" fill="#D5DCE6" opacity="1" />
</svg>`,
  art2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FBF3E8"/>
      <stop offset="1" stop-color="#F2E1C8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <rect x="90" y="90" width="470" height="570" rx="24" fill="#fff" opacity="1" />
  <circle cx="290" cy="290" r="95" fill="#C8552B"/><circle cx="360" cy="290" r="95" fill="#F2B84B" opacity=".85"/>
  <text x="325" y="470" font-family="Helvetica,Arial,sans-serif" font-size="50" font-weight="800" fill="#1E2A3B" text-anchor="middle" opacity="1">Saffra</text>
  <text x="325" y="510" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="600" fill="#64748B" text-anchor="middle" opacity="1">Brand identity</text>
  <rect x="610" y="110" width="100" height="150" rx="16" fill="#C8552B" opacity="1" />
  <rect x="728" y="110" width="100" height="150" rx="16" fill="#F2B84B" opacity="1" />
  <rect x="846" y="110" width="100" height="150" rx="16" fill="#1E2A3B" opacity="1" />
  <rect x="964" y="110" width="100" height="150" rx="16" fill="#E5EAF1" opacity="1" />
  <rect x="610" y="290" width="460" height="190" rx="22" fill="#fff" opacity="1" />
  <text x="650" y="420" font-family="Helvetica,Arial,sans-serif" font-size="120" font-weight="800" fill="#1E2A3B" text-anchor="start" opacity="1">Aa</text>
  <text x="860" y="360" font-family="Helvetica,Arial,sans-serif" font-size="20" font-weight="700" fill="#64748B" text-anchor="start" opacity="1">Typography</text>
  <text x="860" y="400" font-family="Helvetica,Arial,sans-serif" font-size="16" font-weight="600" fill="#94A3B8" text-anchor="start" opacity="1">Regular · Bold · Black</text>
  <rect x="610" y="510" width="210" height="130" rx="14" fill="#C8552B" opacity="1" transform="rotate(-5 715 575)"/><text transform="rotate(-5 715 575)" x="640" y="590" font-family="Helvetica,Arial,sans-serif" font-size="26" font-weight="800" fill="#fff">Saffra</text>
  <rect x="850" y="520" width="220" height="130" rx="14" fill="#fff" opacity="1" />
  <circle cx="890" cy="560" r="16" fill="#F2B84B"/>
  <rect x="880" y="600" width="140" height="10" rx="5" fill="#D5DCE6" opacity="1" />
  <rect x="880" y="620" width="100" height="10" rx="5" fill="#D5DCE6" opacity="1" />
</svg>`,
  digital1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#eef4fb"/>
      <stop offset="1" stop-color="#c9def5"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <rect x="110" y="80" width="980" height="590" rx="20" fill="#fff" opacity="1" />
  <rect x="110" y="80" width="980" height="56" rx="20" fill="#EEF2F7" opacity="1" />
  <rect x="110" y="110" width="980" height="26" rx="0" fill="#EEF2F7" opacity="1" />
  <circle cx="146" cy="108" r="8" fill="#F87171"/>
  <circle cx="172" cy="108" r="8" fill="#FBBF24"/>
  <circle cx="198" cy="108" r="8" fill="#34D399"/>
  <rect x="330" y="94" width="520" height="28" rx="14" fill="#fff" opacity="1" />
  <rect x="110" y="136" width="980" height="250" rx="0" fill="#1E78BD" opacity="0.1" />
  <text x="170" y="240" font-family="Helvetica,Arial,sans-serif" font-size="52" font-weight="800" fill="#1E2A3B" text-anchor="start" opacity="1">Orbit Studio</text>
  <rect x="170" y="272" width="360" height="12" rx="6" fill="#B8C4D3" opacity="1" />
  <rect x="170" y="296" width="280" height="12" rx="6" fill="#B8C4D3" opacity="1" />
  <rect x="170" y="330" width="170" height="48" rx="24" fill="#1E78BD" opacity="1" />
  <text x="255" y="362" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700" fill="#fff" text-anchor="middle" opacity="1">Get started</text>
  <circle cx="900" cy="262" r="96" fill="#1E78BD"/><circle cx="968" cy="306" r="62" fill="#1E78BD" opacity=".35"/>
  <rect x="150" y="420" width="280" height="220" rx="16" fill="#F3F6FA" opacity="1" />
  <circle cx="190" cy="470" r="22" fill="#1E78BD" opacity="0.5"/>
  <rect x="180" y="520" width="200" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="180" y="548" width="150" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="180" y="590" width="90" height="26" rx="13" fill="#1E78BD" opacity="0.85" />
  <rect x="460" y="420" width="280" height="220" rx="16" fill="#F3F6FA" opacity="1" />
  <circle cx="500" cy="470" r="22" fill="#1E78BD" opacity="0.7"/>
  <rect x="490" y="520" width="200" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="490" y="548" width="150" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="490" y="590" width="90" height="26" rx="13" fill="#1E78BD" opacity="0.85" />
  <rect x="770" y="420" width="280" height="220" rx="16" fill="#F3F6FA" opacity="1" />
  <circle cx="810" cy="470" r="22" fill="#1E78BD" opacity="0.9"/>
  <rect x="800" y="520" width="200" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="800" y="548" width="150" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="800" y="590" width="90" height="26" rx="13" fill="#1E78BD" opacity="0.85" />
</svg>`,
  digital2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e9f7f4"/>
      <stop offset="1" stop-color="#c3ebe4"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <rect x="110" y="80" width="980" height="590" rx="20" fill="#fff" opacity="1" />
  <rect x="110" y="80" width="980" height="56" rx="20" fill="#EEF2F7" opacity="1" />
  <rect x="110" y="110" width="980" height="26" rx="0" fill="#EEF2F7" opacity="1" />
  <circle cx="146" cy="108" r="8" fill="#F87171"/>
  <circle cx="172" cy="108" r="8" fill="#FBBF24"/>
  <circle cx="198" cy="108" r="8" fill="#34D399"/>
  <rect x="330" y="94" width="520" height="28" rx="14" fill="#fff" opacity="1" />
  <rect x="110" y="136" width="980" height="250" rx="0" fill="#0E9F8E" opacity="0.1" />
  <text x="170" y="240" font-family="Helvetica,Arial,sans-serif" font-size="52" font-weight="800" fill="#1E2A3B" text-anchor="start" opacity="1">Verde Studio</text>
  <rect x="170" y="272" width="360" height="12" rx="6" fill="#B8C4D3" opacity="1" />
  <rect x="170" y="296" width="280" height="12" rx="6" fill="#B8C4D3" opacity="1" />
  <rect x="170" y="330" width="170" height="48" rx="24" fill="#0E9F8E" opacity="1" />
  <text x="255" y="362" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="700" fill="#fff" text-anchor="middle" opacity="1">Get started</text>
  <circle cx="900" cy="262" r="96" fill="#0E9F8E"/><circle cx="968" cy="306" r="62" fill="#0E9F8E" opacity=".35"/>
  <rect x="150" y="420" width="280" height="220" rx="16" fill="#F3F6FA" opacity="1" />
  <circle cx="190" cy="470" r="22" fill="#0E9F8E" opacity="0.5"/>
  <rect x="180" y="520" width="200" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="180" y="548" width="150" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="180" y="590" width="90" height="26" rx="13" fill="#0E9F8E" opacity="0.85" />
  <rect x="460" y="420" width="280" height="220" rx="16" fill="#F3F6FA" opacity="1" />
  <circle cx="500" cy="470" r="22" fill="#0E9F8E" opacity="0.7"/>
  <rect x="490" y="520" width="200" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="490" y="548" width="150" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="490" y="590" width="90" height="26" rx="13" fill="#0E9F8E" opacity="0.85" />
  <rect x="770" y="420" width="280" height="220" rx="16" fill="#F3F6FA" opacity="1" />
  <circle cx="810" cy="470" r="22" fill="#0E9F8E" opacity="0.9"/>
  <rect x="800" y="520" width="200" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="800" y="548" width="150" height="12" rx="6" fill="#C6D0DC" opacity="1" />
  <rect x="800" y="590" width="90" height="26" rx="13" fill="#0E9F8E" opacity="0.85" />
</svg>`,
  print1: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#dfe8f3"/>
      <stop offset="1" stop-color="#b9cde3"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <ellipse cx="560" cy="650" rx="290" ry="24" fill="#000" opacity=".22"/>
  <polygon points="330,270 460,215 800,215 670,270" fill="#1E2A3B"/><polygon points="330,270 460,215 800,215 670,270" fill="#fff" opacity=".28"/>
  <polygon points="670,270 800,215 800,555 670,610" fill="#1E2A3B"/><polygon points="670,270 800,215 800,555 670,610" fill="#000" opacity=".28"/>
  <rect x="330" y="270" width="340" height="340" rx="0" fill="#1E2A3B" opacity="1" />
  <rect x="330" y="470" width="340" height="8" rx="0" fill="#fff" opacity="0.55" />
  <text x="500" y="388" font-family="Helvetica,Arial,sans-serif" font-size="58" font-weight="800" fill="#fff" text-anchor="middle" opacity="1">Elan</text>
  <text x="500" y="432" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="600" fill="#fff" text-anchor="middle" opacity="0.8">PREMIUM PACKAGING</text>
  <circle cx="500" cy="540" r="26" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
  <rect x="90" y="430" width="210" height="124" rx="10" fill="#fff" opacity="1" transform="rotate(-9 195 490)"/>
  <rect x="110" y="470" width="210" height="124" rx="10" fill="#1E2A3B" opacity="1" transform="rotate(-3 215 530)"/>
  <text transform="rotate(-3 215 530)" x="135" y="540" font-family="Helvetica,Arial,sans-serif" font-size="26" font-weight="800" fill="#fff">Elan</text>
</svg>`,
  print2: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fbeee1"/>
      <stop offset="1" stop-color="#f3d3b5"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <ellipse cx="560" cy="650" rx="290" ry="24" fill="#000" opacity=".22"/>
  <polygon points="330,270 460,215 800,215 670,270" fill="#C8552B"/><polygon points="330,270 460,215 800,215 670,270" fill="#fff" opacity=".28"/>
  <polygon points="670,270 800,215 800,555 670,610" fill="#C8552B"/><polygon points="670,270 800,215 800,555 670,610" fill="#000" opacity=".28"/>
  <rect x="330" y="270" width="340" height="340" rx="0" fill="#C8552B" opacity="1" />
  <rect x="330" y="470" width="340" height="8" rx="0" fill="#fff" opacity="0.55" />
  <text x="500" y="388" font-family="Helvetica,Arial,sans-serif" font-size="58" font-weight="800" fill="#fff" text-anchor="middle" opacity="1">Miel</text>
  <text x="500" y="432" font-family="Helvetica,Arial,sans-serif" font-size="18" font-weight="600" fill="#fff" text-anchor="middle" opacity="0.8">PREMIUM PACKAGING</text>
  <circle cx="500" cy="540" r="26" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
  <rect x="90" y="430" width="210" height="124" rx="10" fill="#fff" opacity="1" transform="rotate(-9 195 490)"/>
  <rect x="110" y="470" width="210" height="124" rx="10" fill="#C8552B" opacity="1" transform="rotate(-3 215 530)"/>
  <text transform="rotate(-3 215 530)" x="135" y="540" font-family="Helvetica,Arial,sans-serif" font-size="26" font-weight="800" fill="#fff">Miel</text>
</svg>`
};

// يحوّل نص SVG إلى رابط صورة صالح لعنصر <img> (بدون أي ترميز يدوي)
const _svgUrlCache = {};
function svgUrl(key) {
    if (_svgUrlCache[key]) return _svgUrlCache[key];
    const blob = new Blob([CONCEPT_SVGS[key]], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    _svgUrlCache[key] = url;
    return url;
}

// ==========================================
// وكالة نورمال الإبداعية - النظام الكامل والمنظم (5 أقسام مع الترجمة الفورية)
// ==========================================

const servicesData = {
    'Marketing': {
        titleAr: 'نورمال للتسويق',
        titleEn: 'Normal Marketing',
        titleFr: 'Normal Marketing',
        groups: [
            { k: 'content', ar: 'محتوى', en: 'Content', fr: 'Contenu' },
            { k: 'accounts', ar: 'الحسابات', en: 'Accounts', fr: 'Comptes' },
            { k: 'ads', ar: 'إعلانات', en: 'Ads', fr: 'Publicité' },
            { k: 'offers', ar: 'واتساب وعروض', en: 'WhatsApp & Offers', fr: 'WhatsApp et offres' },
            { k: 'analysis', ar: 'تحليل وخطط', en: 'Analysis & Plans', fr: 'Analyse et plans' },
            { k: 'packs', ar: 'باقات', en: 'Packs', fr: 'Packs' }
        ],
        items: [
            { ar: 'تدقيق سريع لحساباتك (تقرير مختصر)', en: 'Quick Social Audit', fr: 'Audit rapide de vos comptes', price: '150', g: 'accounts' },
            { ar: 'تصميم قوالب المنشورات', en: 'Post Template Design', fr: 'Modèles de publications', price: '350', g: 'content' },
            { ar: 'تقويم محتوى شهري', en: 'Monthly Content Calendar', fr: 'Calendrier de contenu mensuel', price: '300', g: 'content' },
            { ar: 'كتابة 10 كابشنات جاهزة', en: '10 Ready Captions', fr: '10 légendes prêtes à publier', price: '100', g: 'content' },
            { ar: 'سيناريو ريلز (3 أفكار)', en: 'Reels Scripts (3 ideas)', fr: 'Scénarios de Reels (3 idées)', price: '200', g: 'content' },
            { ar: 'تحسين البايو وهوية الحساب', en: 'Bio & Profile Makeover', fr: 'Optimisation de la bio et du profil', price: '200', g: 'accounts' },
            { ar: 'أغلفة الهايلايت (8 أغلفة)', en: 'Highlight Covers (8)', fr: 'Couvertures de stories à la une (8)', price: '150', g: 'accounts' },
            { ar: 'اختيار الهاشتاقات المناسبة لنشاطك', en: 'Hashtag Research', fr: 'Recherche de hashtags', price: '100', g: 'content' },
            { ar: 'إعداد ميتركول وجدولة شهر', en: 'Metricool Setup + 1 Month Scheduling', fr: 'Configuration Metricool + 1 mois de planification', price: '500', g: 'accounts' },
            { ar: 'إعداد ملف جوجل للأعمال', en: 'Google Business Profile Setup', fr: 'Création du profil Google Business', price: '300', g: 'accounts' },
            { ar: 'إعداد حملة إعلانية واحدة', en: 'Single Ad Campaign Setup', fr: 'Mise en place d\'une campagne publicitaire', price: '550', g: 'ads' },
            { ar: 'تصميم إعلان (3 تصاميم)', en: 'Ad Creatives (3)', fr: 'Visuels publicitaires (3)', price: '300', g: 'ads' },
            { ar: 'كتابة نص إعلاني', en: 'Ad Copywriting', fr: 'Rédaction d\'un texte publicitaire', price: '120', g: 'ads' },
            { ar: 'رسائل واتساب التسويقية (3 رسائل)', en: 'WhatsApp Marketing Messages (3)', fr: 'Messages marketing WhatsApp (3)', price: '150', g: 'offers' },
            { ar: 'رد آلي وقائمة ترحيب لواتساب للأعمال', en: 'WhatsApp Business Setup', fr: 'Configuration WhatsApp Business', price: '250', g: 'offers' },
            { ar: 'مسابقة أو هدية لزيادة التفاعل', en: 'Giveaway Campaign', fr: 'Concours / giveaway d\'engagement', price: '450', g: 'offers' },
            { ar: 'تصميم عرض ترويجي ومواسم', en: 'Seasonal Promo Design', fr: 'Design de promo saisonnière', price: '200', g: 'offers' },
            { ar: 'تحليل 3 منافسين (صفحة واحدة)', en: 'Mini Competitor Check (3)', fr: 'Analyse de 3 concurrents (1 page)', price: '350', g: 'analysis' },
            { ar: 'تقرير أداء شهري مبسّط', en: 'Simple Monthly Report', fr: 'Rapport de performance mensuel', price: '300', g: 'analysis' },
            { ar: 'تتبع الزيارات والتحويلات للموقع', en: 'Website Analytics Setup', fr: 'Suivi des visites et conversions', price: '350', g: 'analysis' },
            { ar: 'صفحة هبوط بسيطة', en: 'Simple Landing Page', fr: 'Page d\'atterrissage simple', price: '1200', g: 'analysis' },
            { ar: 'خطة نشر ربع سنوية', en: '3-Month Content Plan', fr: 'Plan de contenu trimestriel', price: '600', g: 'content' },
            { ar: 'كتابة مقالة أو بيان صحفي', en: 'Article / Press Release', fr: 'Article ou communiqué de presse', price: '300', g: 'content' },
            { ar: 'استشارة تسويقية (ساعة)', en: '1-Hour Consultation', fr: 'Consultation d\'1 heure', price: '250', g: 'analysis' },
            { ar: 'باقة «البداية»: بايو + 3 قوالب + تقويم شهر', en: 'Starter Pack: Bio + 3 Templates + Calendar', fr: 'Pack Démarrage : bio + 3 modèles + calendrier', price: '650', g: 'packs' }
        ]
    },
    'Digital': {
        titleAr: 'نورمال ديجيتال',
        titleEn: 'Normal Digital',
        titleFr: 'Normal Digital',
        groups: [
            { k: 'social', ar: 'حسابات ومحتوى', en: 'Social & Content', fr: 'Réseaux et contenu' },
            { k: 'ads', ar: 'إعلانات وبريد', en: 'Ads & Email', fr: 'Pub et email' },
            { k: 'web', ar: 'مواقع وبحث', en: 'Web & SEO', fr: 'Web et SEO' },
            { k: 'strategy', ar: 'استراتيجية وتحليل', en: 'Strategy & Analytics', fr: 'Stratégie et analyse' }
        ],
        items: [
            { ar: 'إدارة حسابات التواصل', en: 'Social Media Management', fr: 'Gestion des réseaux sociaux', price: '1300', g: 'social' },
            { ar: 'إطلاق الحملات الإعلانية', en: 'Ad Campaigns Launch', fr: 'Lancement publicitaire', price: '500', g: 'ads' },
            { ar: 'كتابة المحتوى والسيناريو', en: 'Content & Scriptwriting', fr: 'Rédaction de contenu', price: '150', g: 'social' },
            { ar: 'إنشاء المواقع والمتاجر', en: 'Web & E-Commerce Dev', fr: 'Création de sites', price: '1000', g: 'web' },
            { ar: 'تحسين محركات البحث SEO', en: 'SEO Optimization', fr: 'Optimisation SEO', price: '700', g: 'web' },
            { ar: 'استراتيجية التسويق الرقمي', en: 'Digital Marketing Strategy', fr: 'Stratégie digitale', price: '800', g: 'strategy' },
            { ar: 'تحليل البيانات والتقارير', en: 'Data Analytics & Reports', fr: 'Analyse de données', price: '400', g: 'strategy' },
            { ar: 'التسويق عبر البريد', en: 'Email Marketing', fr: 'Email marketing', price: '300', g: 'ads' },
            { ar: 'إدارة حملات المشاهير', en: 'Influencer Campaigns', fr: 'Campagnes d’influenceurs', price: '1000', g: 'social' },
            { ar: 'إعادة بناء الهوية الرقمية', en: 'Rebranding Strategy', fr: 'Stratégie de rebranding', price: '900', g: 'strategy' },
            { ar: 'استشارات تسويقية', en: 'Marketing Consultation', fr: 'Conseil en marketing', price: '300', g: 'strategy' },
            { ar: 'إدارة سمعة العلامة التجارية', en: 'Brand Reputation Mgmt', fr: 'Gestion de réputation', price: '600', g: 'strategy' },
            { ar: 'ربط البوابات والأدوات', en: 'API & Tool Integration', fr: 'Intégration d’API', price: '500', g: 'web' },
            { ar: 'إدارة الحملات التفاعلية', en: 'Interactive Campaigns', fr: 'Campagnes interactives', price: '600', g: 'social' },
            { ar: 'إعداد خطط نشر المحتوى', en: 'Content Calendar Planning', fr: 'Planification', price: '250', g: 'social' }
        ]
    },
    'Studio': {
        titleAr: 'نورمال ستوديو',
        titleEn: 'Normal Studio',
        titleFr: 'Normal Studio',
        groups: [
            { k: 'editing', ar: 'مونتاج ومؤثرات', en: 'Editing & VFX', fr: 'Montage et VFX' },
            { k: 'shooting', ar: 'تصوير وإنتاج', en: 'Shooting & Production', fr: 'Tournage et production' },
            { k: 'events', ar: 'فعاليات وبث', en: 'Events & Live', fr: 'Événements et direct' },
            { k: 'sound', ar: 'صوتيات', en: 'Audio', fr: 'Audio' }
        ],
        items: [
            { ar: 'مونتاج وتعديل الفيديو', en: 'Video Editing', fr: 'Montage vidéo', price: '300', g: 'editing' },
            { ar: 'تصحيح وتدرج الألوان', en: 'Color Grading', fr: 'Étalonnage couleur', price: '225', g: 'editing' },
            { ar: 'إنتاج فيديو إعلاني كامل', en: 'Commercial Video Production', fr: 'Production commerciale', price: '950', g: 'shooting' },
            { ar: 'المؤثرات البصرية Visual Effects', en: 'VFX & Visual Effects', fr: 'Effets visuels (VFX)', price: '450', g: 'editing' },
            { ar: 'تصوير منتجات ميداني', en: 'Product Photography', fr: 'Photographie produits', price: '850', g: 'shooting' },
            { ar: 'المونتاج السينمائي', en: 'Cinematic Editing', fr: 'Montage cinématographique', price: '600', g: 'editing' },
            { ar: 'المؤثرات الصوتية والهندسة', en: 'Sound Design & Engineering', fr: 'Design sonore', price: '250', g: 'sound' },
            { ar: 'تصوير وتسجيل ستوديو', en: 'Studio Shooting & Recording', fr: 'Tournage studio', price: '950', g: 'shooting' },
            { ar: 'إنتاج فيديو موشن جرافيك', en: 'Motion Graphics Video', fr: 'Motion Design', price: '550', g: 'editing' },
            { ar: 'مونتاج الريلز والشورتس', en: 'Reels & Shorts Editing', fr: 'Montage Reels', price: '150', g: 'editing' },
            { ar: 'تأجير معدات إضاءة واستوديو', en: 'Studio Equipment Rental', fr: 'Location d’équipement', price: '700', g: 'shooting' },
            { ar: 'إخراج كليبات وإعلانات', en: 'Directing Services', fr: 'Réalisation', price: '1450', g: 'shooting' },
            { ar: 'تغطية الفعاليات والمؤتمرات', en: 'Event Coverage', fr: 'Couverture d’événements', price: '1200', g: 'events' },
            { ar: 'البث المباشر الاحترافي', en: 'Professional Live Streaming', fr: 'Streaming en direct', price: '1100', g: 'events' },
            { ar: 'معالجة ومكساج الصوت', en: 'Audio Post-Production', fr: 'Post-production audio', price: '300', g: 'sound' }
        ]
    },
    'Art': {
        titleAr: 'نورمال آرت',
        titleEn: 'Normal Art',
        titleFr: 'Normal Art',
        groups: [
            { k: 'identity', ar: 'هوية وشعار', en: 'Identity & Logo', fr: 'Identité et logo' },
            { k: 'social', ar: 'سوشيال وإعلان', en: 'Social & Ads', fr: 'Réseaux et pub' },
            { k: 'printd', ar: 'مطبوعات', en: 'Print Design', fr: 'Design imprimé' },
            { k: 'other', ar: 'واجهات وعروض', en: 'UI & Decks', fr: 'UI et présentations' }
        ],
        items: [
            { ar: 'تصميم هوية بصرية كاملة', en: 'Full Brand Identity Design', fr: 'Design d’identité visuelle', price: '1100', g: 'identity' },
            { ar: 'تصميم شعار Logo Design', en: 'Logo Design', fr: 'Conception de logo', price: '450', g: 'identity' },
            { ar: 'تصاميم السوشيال ميديا', en: 'Social Media Designs', fr: 'Design réseaux sociaux', price: '100', g: 'social' },
            { ar: 'تصميم البكجات والتغليف', en: 'Packaging Design', fr: 'Design d’emballage', price: '550', g: 'printd' },
            { ar: 'تصميم الملف التعريفي Profile', en: 'Company Profile Design', fr: 'Profile d’entreprise', price: '500', g: 'identity' },
            { ar: 'رسم واختيار الشخصيات', en: 'Character Design', fr: 'Design de personnages', price: '600', g: 'other' },
            { ar: 'تصميم العروض التقديمية', en: 'Presentation Deck Design', fr: 'Design de présentation', price: '400', g: 'other' },
            { ar: 'تصميم لوحات وإعلانات', en: 'Banner & Sign Design', fr: 'Design de bannières', price: '300', g: 'social' },
            { ar: 'تصميم المطبوعات والكتالوجات', en: 'Brochure & Catalog Design', fr: 'Design de brochures', price: '400', g: 'printd' },
            { ar: 'تصميم واجهات المستخدم UI/UX', en: 'UI/UX Interface Design', fr: 'UI/UX Design', price: '1000', g: 'other' },
            { ar: 'تصميم القوائم والمنيو', en: 'Menu Design', fr: 'Design de menu', price: '275', g: 'printd' },
            { ar: 'تصميم كروت الأعمال', en: 'Business Cards Design', fr: 'Cartes de visite', price: '125', g: 'printd' },
            { ar: 'تطوير ودليل العلامة التجارية', en: 'Brand Guidelines Manual', fr: 'Guide de marque', price: '700', g: 'identity' },
            { ar: 'تصميم ملصقات واستيكرات', en: 'Sticker Design', fr: 'Design d’autocollants', price: '100', g: 'social' },
            { ar: 'تعديل ومعالجة الصور', en: 'Photo Retouching', fr: 'Retouche photo', price: '75', g: 'other' }
        ]
    },
    'Print': {
        titleAr: 'نورمال برينت',
        titleEn: 'Normal Print',
        titleFr: 'Normal Print',
        groups: [
            { k: 'paper', ar: 'ورقيات', en: 'Paper', fr: 'Papeterie' },
            { k: 'pack', ar: 'تغليف', en: 'Packaging', fr: 'Emballage' },
            { k: 'signs', ar: 'لوحات ومعارض', en: 'Signs & Expo', fr: 'Enseignes et salons' },
            { k: 'gifts', ar: 'هدايا وأزياء', en: 'Gifts & Apparel', fr: 'Cadeaux et textile' }
        ],
        items: [
            { ar: 'طباعة كروت وأوراق رسمية', en: 'Business Cards Printing', fr: 'Impression cartes de visite', price: '100', g: 'paper' },
            { ar: 'طباعة التغليف والأكياس', en: 'Packaging Printing', fr: 'Impression d’emballages', price: '275', g: 'pack' },
            { ar: 'طباعة الهدايا الدعائية', en: 'Promo Gifts Printing', fr: 'Cadeaux promotionnels', price: '175', g: 'gifts' },
            { ar: 'طباعة اللوحات الإعلانية', en: 'Signboards Printing', fr: 'Impression d’enseignes', price: '225', g: 'signs' },
            { ar: 'طباعة البروشورات والمنشورات', en: 'Flyers Printing', fr: 'Impression de flyers', price: '125', g: 'paper' },
            { ar: 'طباعة الكتب والكتالوجات', en: 'Catalog Printing', fr: 'Impression de catalogues', price: '400', g: 'paper' },
            { ar: 'طباعة المنسوجات والزي', en: 'Apparel & Uniform Printing', fr: 'Impression textile', price: '200', g: 'gifts' },
            { ar: 'طباعة الاستيكرات والملصقات', en: 'Stickers Roll Printing', fr: 'Impression d’autocollants', price: '100', g: 'pack' },
            { ar: 'طباعة العلب الكرتونية', en: 'Carton Box Printing', fr: 'Impression de boîtes', price: '350', g: 'pack' },
            { ar: 'طباعة الأجنحة والمعارض', en: 'Exhibition Booth Printing', fr: 'Impression pour stands', price: '900', g: 'signs' },
            { ar: 'طباعة التقاويم والمذكرات', en: 'Diaries Printing', fr: 'Impression d’agendas', price: '175', g: 'paper' },
            { ar: 'طباعة المنيو البلاستيكي', en: 'Menu Board Printing', fr: 'Impression de menus', price: '125', g: 'signs' },
            { ar: 'طباعة الأظرف والوسائل', en: 'Envelope Printing', fr: 'Impression d’enveloppes', price: '100', g: 'paper' },
            { ar: 'طباعة الأوراق الذهبية', en: 'Gold Foil Printing', fr: 'Impression dorure', price: '275', g: 'paper' },
            { ar: 'طباعة الأعلام والرولات Roll-up', en: 'Roll-up Banners Printing', fr: 'Impression de Roll-up', price: '200', g: 'signs' }
        ]
    },
    'Office': {
        titleAr: 'نورمال أوفيس',
        titleEn: 'Normal Office',
        titleFr: 'Normal Office',
        groups: [
            { k: 'docs', ar: 'مستندات', en: 'Documents', fr: 'Documents' },
            { k: 'design', ar: 'تصميم مكتبي', en: 'Office Design', fr: 'Design bureautique' },
            { k: 'finance', ar: 'دراسات وتقارير', en: 'Studies & Reports', fr: 'Études et rapports' }
        ],
        items: [
            { ar: 'تصميم السيرة الذاتية CV الاحترافية', en: 'Professional CV Design', fr: 'Design de CV professionnel', price: '150', g: 'design' },
            { ar: 'تصميم عروض الأسعار للشركات Quotation', en: 'Corporate Quotation Design', fr: 'Design de devis d’entreprise', price: '225', g: 'design' },
            { ar: 'إعداد الملف التعريفي Company Profile', en: 'Company Profile Creation', fr: 'Création de profil d’entreprise', price: '350', g: 'design' },
            { ar: 'كتابة الخطابات الرسمية والإدارية', en: 'Official Administrative Letters', fr: 'Lettres administratives officielles', price: '100', g: 'docs' },
            { ar: 'ترجمة المستندات والوثائق الرسمية', en: 'Document Translation Services', fr: 'Services de traduction de documents', price: '150', g: 'docs' },
            { ar: 'تنسيق وعمل العروض التقديمية PPT', en: 'Presentation Formatting (PPT)', fr: 'Mise en page de présentations', price: '225', g: 'design' },
            { ar: 'صياغة العقود واتفاقيات العمل', en: 'Contracts & Work Agreements', fr: 'Rédaction de contrats de travail', price: '450', g: 'docs' },
            { ar: 'تفريغ النصوص والملفات الصوتية', en: 'Transcription & Typing Services', fr: 'Services de transcription', price: '100', g: 'docs' },
            { ar: 'إعداد دراسات الجدوى المبسطة', en: 'Simplified Feasibility Studies', fr: 'Études de faisabilité simplifiées', price: '650', g: 'finance' },
            { ar: 'إعداد التقارير المالية والإدارية', en: 'Financial & Administrative Reports', fr: 'Rapports financiers et administratifs', price: '300', g: 'finance' },
            { ar: 'تصميم النماذج والفواتير المعتمدة', en: 'Invoice & Form Templates Design', fr: 'Design de factures et formulaires', price: '125', g: 'design' },
            { ar: 'كتابة المحتوى الإداري للمراسلات', en: 'Business Correspondence Content', fr: 'Contenu de correspondance d’affaires', price: '125', g: 'docs' },
            { ar: 'تنظيم وتدقيق الجداول الإحصائية Excel', en: 'Excel Data Organization & Sheets', fr: 'Organisation de données Excel', price: '175', g: 'finance' },
            { ar: 'إعداد خطط العمل التشغيلية Operations', en: 'Operational Business Plans', fr: 'Plans d’affaires opérationnels', price: '400', g: 'finance' },
            { ar: 'خدمة أعمال مكتبية أخرى (مخصصة)', en: 'Other Custom Office Services', fr: 'Autres services de bureau personnalisés', price: '175', g: 'docs' }
        ]
    },
};

// ==========================================
// بيانات آراء العملاء (تحكم كامل: أضف/عدّل/احذف أي تقييم من هنا مباشرة)
// ⚠️ هذه بيانات تجريبية/نموذجية فقط — استبدلها بتقييمات عملائك الحقيقية قبل النشر.
// نظرًا لأن الموقع ثابت (Static) بدون قاعدة بيانات، فإن أبسط وأدق طريقة للتحكم بما
// يظهر (بما في ذلك حذف أي تقييم سلبي) هي تعديل هذه القائمة مباشرة بدل نظام تعليقات حي.
// ==========================================
// ==========================================




// إن رُفعت الصور/الفيديوهات خارج مجلداتها (مثل رفعها من الجوال) نبحث عنها في الجذر
function flatFallback(el) {
    const s = el.getAttribute('src') || ''; if (!s || el.dataset.fb) return; el.dataset.fb = '1';
    const f = s.split('/').pop();
    if (f && f !== s) el.setAttribute('src', f);
}
function assetUrl(p) { return (window.__ASSETS && window.__ASSETS[p]) || p; }
let ownerMode = false;
let portfolioFilter = 'all';

function langKey() { return currentLang === 'ar' ? 'Ar' : (currentLang === 'en' ? 'En' : 'Fr'); }

function setPortfolioFilter(cat) {
    portfolioFilter = cat;
    renderPortfolio();
}

function renderPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;
    const L = langKey();
    const emptyText = { Ar: 'يُضاف مشروع قريبًا', En: 'Project coming soon', Fr: 'Projet à venir' }[L];
    const sampleLbl = { Ar: 'نموذج ببيانات وهمية', En: 'Sample · fictional data', Fr: 'Exemple · données fictives' }[L];
    const conceptLbl = { Ar: 'تصور تصميمي', En: 'Design concept', Fr: 'Concept' }[L];

    document.querySelectorAll('.filter-chip').forEach(c =>
        c.classList.toggle('active', c.getAttribute('data-cat') === portfolioFilter));

    grid.innerHTML = '';
    // ترتيب العرض فقط (لا يغيّر البيانات): التسويق ثم الفيديو الإعلاني ثم البقية
    const rank = p => p.first ? -1 : (p.cat === 'Marketing' ? 0 : (p.video ? 1 : 2));
    const order = portfolioData.map((p, i) => i).sort((a, b) => rank(portfolioData[a]) - rank(portfolioData[b]) || a - b);
    let shown = 0;
    order.forEach(i => {
        const p = portfolioData[i];
        if (p.hidden && !ownerMode) return;
        if (portfolioFilter !== 'all' && p.cat !== portfolioFilter) return;
        shown++;
        const cat = servicesData[p.cat];
        const badge = cat ? cat['title' + L] : p.cat;
        const src = p.svgKey ? svgUrl(p.svgKey) : assetUrl(p.img);
        const playIcon = p.video ? '<span class="play-badge">▶</span>' : '';
        const media = src
            ? `<img src="${src}" alt="${p['title' + L]}" loading="lazy" decoding="async" onerror="window.flatFallback&&flatFallback(this)">${playIcon}`
            : `<div class="p-empty"><img src="logo-mark.png" alt="" class="light-only"><img src="logo-mark-dark.png" alt="" class="dark-only"><span>${emptyText}</span></div>`;
        const card = document.createElement('div');
        card.className = 'portfolio-card' + (src ? '' : ' is-empty');
        if (src) { card.onclick = () => openPortfolioItem(i); card.tabIndex = 0; card.setAttribute('role', 'button'); card.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openPortfolioItem(i); } }; }
        if (p.hidden) card.style.opacity = '.45';
        card.innerHTML = `
            <div class="p-card-img-wrap">${media}<span class="p-badge">${badge}</span></div>
            <div class="p-card-content"><h3>${p['title' + L]}</h3><p>${p['desc' + L]}</p></div>`;
        grid.appendChild(card);
    });
    if (!shown && portfolioFilter !== 'all') {
        const e = document.createElement('div');
        e.className = 'portfolio-card is-empty';
        e.innerHTML = `<div class="p-card-img-wrap"><div class="p-empty"><img src="logo-mark.png" alt="" class="light-only"><img src="logo-mark-dark.png" alt="" class="dark-only"><span>${emptyText}</span></div></div><div class="p-card-content"><h3>${servicesData[portfolioFilter] ? servicesData[portfolioFilter]['title' + L] : ''}</h3></div>`;
        grid.appendChild(e);
    }
    renderShowcase();
}


// ==========================================
// شاشة العرض — أعمالنا على الشاشة (تُبنى من showcaseData)
// ==========================================
const NS = { i: 0, filter: 'all', paused: false, muted: true, t0: 0, el: null, built: false, vis: true, hover: false, slides: [], list: [] };
const NS_ICON = {
    prev: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M7 4.5v15l13-7.5z"/></svg>', pause: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    on: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    vid: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>', img: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 6-5 4 3 3-2 3 3"/></svg>'
};
const NS_LBL = {
    video: { Ar: 'فيديو', En: 'Video', Fr: 'Vidéo' }, image: { Ar: 'صورة', En: 'Photo', Fr: 'Photo' }, poster: { Ar: 'بوستر', En: 'Poster', Fr: 'Affiche' },
    all: { Ar: 'الكل', En: 'All', Fr: 'Tout' }
};

function nsList() { return (typeof showcaseData === 'undefined' ? [] : showcaseData).filter(s => NS.filter === 'all' || s.cat === NS.filter); }

function nsBuildSlides() {
    const stage = document.getElementById('nsStage'), th = document.getElementById('nsThumbs');
    stage.innerHTML = ''; th.innerHTML = ''; NS.slides = [];
    NS.list = nsList();
    NS.list.forEach((s, k) => {
        const el = document.createElement('div'); el.className = 'ns-slide';
        const cover = assetUrl(s.poster || s.src);
        const bg = document.createElement('div'); bg.className = 'ns-bgimg'; bg.style.backgroundImage = 'url("' + cover + '")'; el.appendChild(bg);
        let media;
        if (s.type === 'video') {
            media = document.createElement('video'); media.muted = true; media.defaultMuted = true; media.playsInline = true; media.preload = 'none'; media.poster = cover; media.setAttribute('playsinline', '');
            media.dataset.src = assetUrl(s.src);
            media.addEventListener('ended', () => { if (NS.list[NS.i] === s && !NS.paused) nsGo(NS.i + 1); });
            media.addEventListener('click', () => { media.paused ? media.play().catch(() => {}) : media.pause(); });
        } else { media = document.createElement('img'); media.loading = k < 3 ? 'eager' : 'lazy'; media.decoding = 'async'; media.src = cover; media.alt = ''; }
        el.appendChild(media); stage.appendChild(el); NS.slides.push({ el, media, s });
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ns-th';
        b.innerHTML = '<img src="' + cover + '" alt="" loading="lazy">' + (s.type === 'video' ? '<i></i>' : '');
        b.onclick = () => nsGo(k); th.appendChild(b);
    });
}

function nsLabels() {
    const L = langKey(), rtl = currentLang === 'ar';
    const tabs = document.getElementById('nsTabs'); tabs.innerHTML = '';
    const cats = ['all'].concat(['Marketing', 'Studio', 'Office', 'Print', 'Art', 'Digital'].filter(c => (typeof showcaseData !== 'undefined') && showcaseData.some(s => s.cat === c)));
    cats.forEach(c => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ns-tab' + (NS.filter === c ? ' on' : ''); b.setAttribute('role', 'tab');
        b.textContent = c === 'all' ? NS_LBL.all[L] : ((servicesData[c] && servicesData[c]['title' + L]) || c);
        b.onclick = () => { NS.filter = c; NS.i = 0; nsBuildSlides(); nsLabels(); nsGo(0); };
        tabs.appendChild(b);
    });
    document.getElementById('nsL').innerHTML = NS_ICON.prev; document.getElementById('nsR').innerHTML = NS_ICON.next;
    document.getElementById('nsL').setAttribute('aria-label', rtl ? 'Next' : 'Previous'); document.getElementById('nsR').setAttribute('aria-label', rtl ? 'Previous' : 'Next');
    nsRender();
}

function nsRender() {
    const L = langKey(), cur = NS.slides[NS.i]; if (!cur) return;
    const s = cur.s;
    NS.slides.forEach((x, k) => {
        const on = k === NS.i; x.el.classList.toggle('on', on);
        if (x.s.type === 'video') {
            if (on) { if (!x.media.getAttribute('src')) x.media.src = x.media.dataset.src; x.media.muted = NS.muted; x.media.currentTime = 0; const p = x.media.play(); if (p && p.catch) p.catch(() => {}); if (NS.paused) x.media.pause(); }
            else { x.media.pause(); }
        }
    });
    document.querySelectorAll('#nsThumbs .ns-th').forEach((b, k) => { b.classList.toggle('on', k === NS.i); if (k === NS.i && b.scrollIntoView && NS.vis) { try { const t = document.getElementById('nsThumbs'); t.scrollTo({ left: b.offsetLeft - t.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' }); } catch (e) {} } });
    document.getElementById('nsCnt').textContent = ('0' + (NS.i + 1)).slice(-2) + ' / ' + ('0' + NS.list.length).slice(-2);
    document.getElementById('nsBdg').innerHTML = (s.type === 'video' ? NS_ICON.vid : NS_ICON.img) + NS_LBL[s.type][L];
    document.getElementById('nsTitle').textContent = s[currentLang];
    document.getElementById('nsCat').textContent = (servicesData[s.cat] && servicesData[s.cat]['title' + L]) || s.cat;
    document.getElementById('nsGlow').style.backgroundImage = 'url("' + assetUrl(s.poster || s.src) + '")';
    const mute = document.getElementById('nsMute'); mute.innerHTML = NS.muted ? NS_ICON.off : NS_ICON.on; mute.disabled = s.type !== 'video';
    document.getElementById('nsPlay').innerHTML = NS.paused ? NS_ICON.play : NS_ICON.pause;
    document.getElementById('nsFull').innerHTML = NS_ICON.full;
}

function nsGo(n) {
    const len = NS.list.length; if (!len) return;
    NS.i = (n + len) % len; NS.t0 = performance.now(); nsRender();
}

function renderShowcase() {
    const root = document.getElementById('nshow'); if (!root || typeof showcaseData === 'undefined') return;
    if (!NS.built) {
        NS.built = true;
        try { NS.paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
        nsBuildSlides();
        const scr = document.getElementById('nsScreen');
        const step = d => nsGo(NS.i + d);
        document.getElementById('nsL').onclick = () => step(currentLang === 'ar' ? 1 : -1);
        document.getElementById('nsR').onclick = () => step(currentLang === 'ar' ? -1 : 1);
        document.getElementById('nsPlay').onclick = () => { NS.paused = !NS.paused; NS.t0 = performance.now(); const c = NS.slides[NS.i]; if (c && c.s.type === 'video') { NS.paused ? c.media.pause() : c.media.play().catch(() => {}); } nsRender(); };
        document.getElementById('nsMute').onclick = () => { NS.muted = !NS.muted; const c = NS.slides[NS.i]; if (c && c.s.type === 'video') c.media.muted = NS.muted; nsRender(); };
        document.getElementById('nsFull').onclick = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else if (scr.requestFullscreen) scr.requestFullscreen(); } catch (e) {} };
        scr.addEventListener('mouseenter', () => { NS.hover = true; }); scr.addEventListener('mouseleave', () => { NS.hover = false; NS.t0 = performance.now(); });
        let tx = 0; scr.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
        scr.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step((currentLang === 'ar' ? dx > 0 : dx < 0) ? 1 : -1); });
        scr.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(currentLang === 'ar' ? 1 : -1); else if (e.key === 'ArrowRight') step(currentLang === 'ar' ? -1 : 1); else if (e.key === ' ') { e.preventDefault(); document.getElementById('nsPlay').click(); } });
        if ('IntersectionObserver' in window) new IntersectionObserver(en => { NS.vis = en[0].isIntersecting; const c = NS.slides[NS.i]; if (c && c.s.type === 'video') { if (!NS.vis) c.media.pause(); else if (!NS.paused) c.media.play().catch(() => {}); } NS.t0 = performance.now(); }, { threshold: 0.25 }).observe(root);
        const IMG_MS = 5500, bar = document.getElementById('nsBar');
        const tick = now => {
            const c = NS.slides[NS.i];
            if (c) {
                if (c.s.type === 'video') { const d = c.media.duration; bar.style.width = (d && isFinite(d) ? Math.min(100, c.media.currentTime / d * 100) : 0) + '%'; }
                else if (!NS.paused && NS.vis && !NS.hover) { const e = now - NS.t0; bar.style.width = Math.min(100, e / IMG_MS * 100) + '%'; if (e >= IMG_MS) nsGo(NS.i + 1); }
                else if (NS.paused) bar.style.width = '0%';
                else NS.t0 = now - (parseFloat(bar.style.width) || 0) / 100 * IMG_MS;
            }
            requestAnimationFrame(tick);
        };
        NS.t0 = performance.now(); requestAnimationFrame(tick);
    }
    if (NS.lang !== currentLang) { NS.lang = currentLang; nsLabels(); }
}

// ==========================================
// الوضع الصباحي / الليلي (يُحفظ اختيار الزائر)
// ==========================================
function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
}

let currentCategory = null;
let subFilter = 'all';
let subFilterCat = null;
let currentLang = 'ar';

function toggleLangMenu(event) {
    event.stopPropagation();
    document.querySelector('.lang-selector').classList.toggle('open');
}

document.addEventListener('click', function() {
    const selector = document.querySelector('.lang-selector');
    if (selector && selector.classList.contains('open')) {
        selector.classList.remove('open');
    }
});

function selectLanguage(lang) {
    if (currentLang === lang) return;
    currentLang = lang;

    const langNames = { 'ar': 'العربية', 'en': 'English', 'fr': 'Français' };
    document.getElementById('currentLangText').innerText = langNames[lang];

    document.querySelectorAll('.lang-option').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    document.querySelectorAll('[data-ar]').forEach(el => {
        if (currentLang === 'ar') el.innerText = el.getAttribute('data-ar');
        else if (currentLang === 'en') el.innerText = el.getAttribute('data-en');
        else if (currentLang === 'fr') el.innerText = el.getAttribute('data-fr');
    });

    document.querySelectorAll('[data-ar-placeholder]').forEach(input => {
        if (currentLang === 'ar') input.placeholder = input.getAttribute('data-ar-placeholder');
        else if (currentLang === 'en') input.placeholder = input.getAttribute('data-en-placeholder');
        else if (currentLang === 'fr') input.placeholder = input.getAttribute('data-fr-placeholder');
    });

    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', currentLang);
    document.title = { ar: 'Normal Marketing SA | نورمال للتسويق', en: 'Normal Marketing SA', fr: 'Normal Marketing SA' }[currentLang];
    document.querySelectorAll('.modal-lang-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === currentLang));
    try { localStorage.setItem('lang', currentLang); } catch (e) {}

    if (document.getElementById('modal').style.display === 'flex' && currentCategory) {
        openModal(currentCategory);
    }

    renderTestimonials();
    renderPortfolio();
    renderMarquee();
}

function openModal(category) {
    currentCategory = category;
    const data = servicesData[category];
    if (!data) return;

    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImg = document.getElementById('modalWorkSample');
    const container = document.getElementById('subServicesContainer');
    
    modalTitle.innerText = currentLang === 'ar' ? data.titleAr : (currentLang === 'en' ? data.titleEn : data.titleFr);
    const sample = portfolioData.find(p => p.cat === category && (p.img || p.svgKey));
    const sampleBox = modalImg.parentElement;
    if (sample) { modalImg.src = sample.svgKey ? svgUrl(sample.svgKey) : assetUrl(sample.img); sampleBox.style.display = 'block'; }
    else { modalImg.removeAttribute('src'); sampleBox.style.display = 'none'; }

    if (subFilterCat !== category) { subFilter = 'all'; subFilterCat = category; }
    const filters = document.getElementById('subServicesFilters');
    const L2 = currentLang === 'ar' ? 'ar' : (currentLang === 'en' ? 'en' : 'fr');
    const allLabel = { ar: 'الكل', en: 'All', fr: 'Tout' }[L2];

    function renderItems() {
        container.innerHTML = '';
        data.items.filter(it => subFilter === 'all' || it.g === subFilter).forEach(item => {
            const btn = document.createElement('div');
            btn.className = 'sub-service-item';

            let itemName = item.ar;
            let priceTag = `(تبدأ من ${item.price} ر.س)`;

            if (currentLang === 'en') {
                itemName = item.en;
                priceTag = `(From ${item.price} SAR)`;
            } else if (currentLang === 'fr') {
                itemName = item.fr || item.en;
                priceTag = `(À partir de ${item.price} SAR)`;
            }

            btn.innerHTML = `<span>${itemName}</span><span class="service-price-tag">${priceTag}</span>`;

            btn.onclick = function() {
                document.querySelectorAll('.sub-service-item').forEach(el => el.classList.remove('selected-item'));
                btn.classList.add('selected-item');
                document.getElementById('serviceName').value = `${itemName} - [${priceTag}]`;
            };

            container.appendChild(btn);
        });
        container.scrollTop = 0;
    }

    function renderFilters() {
        if (!filters) return;
        filters.innerHTML = '';
        const chips = [{ k: 'all', label: allLabel, n: data.items.length }].concat((data.groups || []).map(g => ({ k: g.k, label: g[L2], n: data.items.filter(it => it.g === g.k).length })));
        if (chips.length < 3) { filters.style.display = 'none'; return; }
        filters.style.display = 'flex';
        chips.forEach(c => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'sub-filter-chip' + (c.k === subFilter ? ' active' : '');
            chip.textContent = `${c.label} ${c.n}`;
            chip.onclick = function() { subFilter = c.k; renderFilters(); renderItems(); };
            filters.appendChild(chip);
        });
    }

    renderFilters();
    renderItems();

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    subFilterCat = null;
    document.getElementById('modal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('requestForm').reset();
}

// فتح مشروع من المعرض (يدعم العربية والإنجليزية والفرنسية)
function openPortfolioItem(index) {
    const p = portfolioData[index];
    const lightbox = document.getElementById('portfolioLightbox');
    const src = p && (p.svgKey ? svgUrl(p.svgKey) : assetUrl(p.img));
    if (!p || !src || !lightbox) return;
    const L = langKey();
    const img = document.getElementById('lightboxImg');
    const vid = document.getElementById('lightboxVideo');
    if (p.video) {
        const srcEl = vid.querySelector('source'); const msg = document.getElementById('lightboxVideoMsg');
        const vpath = assetUrl(p.video); let tried = false;
        if (msg) msg.style.display = 'none';
        const fail = () => {
            if (!tried && vpath.indexOf('/') > -1 && vpath.indexOf('_blob') === -1) { tried = true; srcEl.setAttribute('src', vpath.split('/').pop()); vid.load(); return; }
            if (msg) { msg.style.display = 'block'; msg.innerHTML = ''; const a = document.createElement('a'); a.href = vpath; a.target = '_blank'; a.rel = 'noopener'; a.textContent = { Ar: 'تعذّر تشغيل الفيديو هنا — اضغط لفتحه في صفحة مستقلة', En: 'Could not play the video here — tap to open it on its own', Fr: 'Lecture impossible ici — touchez pour l’ouvrir seul' }[L]; msg.appendChild(a); }
        };
        srcEl.onerror = fail; vid.onerror = fail; vid.poster = assetUrl(p.img);
        srcEl.setAttribute('src', vpath);
        vid.load();
        vid.style.display = 'block';
        const pp = vid.play(); if (pp && pp.catch) pp.catch(() => {});
        img.style.display = 'none';
    } else {
        vid.pause();
        { const m = document.getElementById('lightboxVideoMsg'); if (m) m.style.display = 'none'; }
        vid.style.display = 'none';
        img.style.display = 'block';
        img.src = src;
    }
    document.getElementById('lightboxTitle').innerText = p['title' + L];
    document.getElementById('lightboxDesc').innerText = p['desc' + L];
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closePortfolioLightbox(event) {
    const lightbox = document.getElementById('portfolioLightbox');
    const vid = document.getElementById('lightboxVideo');
    if (vid) vid.pause();
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// عرض تقييمات العملاء — يعيد الرسم عند تبديل اللغة
function renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;
    const section = document.getElementById('testimonials-section');
    if (section) section.style.display = '';

    grid.innerHTML = '';
    let pend = []; try { pend = JSON.parse(localStorage.getItem('pendingReviews') || '[]'); } catch (e) {}
    testimonialsData.concat(pend).forEach(t => {
        const name = (currentLang === 'ar' ? t.nameAr : (currentLang === 'en' ? t.nameEn : t.nameFr)) || t.nameAr || '?';
        const role = currentLang === 'ar' ? t.roleAr : (currentLang === 'en' ? t.roleEn : t.roleFr);
        const text = (currentLang === 'ar' ? t.textAr : (currentLang === 'en' ? t.textEn : t.textFr)) || t.textAr || '';
        const rt = Math.max(0, Math.min(5, parseInt(t.rating, 10) || 0));
        const stars = rt ? '★'.repeat(rt) + '☆'.repeat(5 - rt) : '';
        const sampleLbl = { Ar: 'مثال توضيحي', En: 'Sample', Fr: 'Exemple' }[langKey()];

        const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <div class="testimonial-stars">${stars}${t.pending ? `<em class="sample-pill">${{ Ar: 'رأيك — قيد المراجعة', En: 'Your review — pending', Fr: 'Votre avis — en attente' }[langKey()]}</em>` : ''}</div>
            <p class="testimonial-text">"${esc(text)}"</p>
            <div class="testimonial-author">
                <div class="testimonial-avatar">${esc(name.charAt(0))}</div>
                <div>
                    <div class="testimonial-name">${esc(name)}</div>
                    ${role ? `<div class="testimonial-role">${esc(role)}</div>` : ''}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function sendViaWhatsApp() {
    const service = document.getElementById('serviceName').value;
    const name = document.getElementById('clientName').value || (currentLang === 'ar' ? 'عميل جديد' : 'New Client');
    const details = document.getElementById('orderDetails').value;

    if (!service) {
        alert(currentLang === 'ar' ? 'يرجى اختيار إحدى الخدمات الفرعية أولاً' : (currentLang === 'en' ? 'Please select a sub-service first' : 'Veuillez d\'abord sélectionner un service'));
        return;
    }

    const phoneNumber = "966543262920";
    const message = `مرحباً نورمال للتسويق 👋%0A%0A*طلب خدمة جديد / New Order:*%0A• *الخدمة والسعر:* ${encodeURIComponent(service)}%0A• *الاسم:* ${encodeURIComponent(name)}%0A• *التفاصيل:* ${encodeURIComponent(details)}`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    try { const sl = localStorage.getItem('lang'); if (sl && sl !== 'ar') selectLanguage(sl); } catch (e) {}
    renderMarquee();
    renderPortfolio();
    renderTestimonials();
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.innerText = new Date().getFullYear();
});

// شريط أسماء الأقسام المتحرك
function renderMarquee() {
    const t = document.getElementById('marqueeTrack');
    if (!t) return;
    const L = langKey();
    const names = Object.values(servicesData).map(d => d['title' + L]);
    let out = '';
    for (let half = 0; half < 2; half++)
        for (let k = 0; k < 3; k++)
            names.forEach(n => out += `<span class="mq-item"><img src="logo-mark.png" alt="" class="light-only"><img src="logo-mark-dark.png" alt="" class="dark-only">${n}</span>`);
    t.innerHTML = out;
}

// توهج البطاقات يتبع المؤشر + شريط تقدم التمرير
document.addEventListener('mousemove', function(e) {
    const el = e.target.closest && e.target.closest('.card, .portfolio-card, .testimonial-card');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
window.addEventListener('scroll', function() {
    const bar = document.getElementById('scrollProgress');
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && max > 0) bar.style.width = (window.scrollY / max * 100) + '%';
}, { passive: true });

// ==========================================
// شاركنا رأيك — يصلك الرأي على بريدك (Formspree) وأنت تقرر إضافته أو لا
// ==========================================
function openReviewModal() { document.getElementById('reviewMsg').innerText = ''; document.getElementById('reviewModal').style.display = 'flex'; document.body.style.overflow = 'hidden'; }
function closeReviewModal() { document.getElementById('reviewModal').style.display = 'none'; document.body.style.overflow = 'auto'; }
async function submitReview(e) {
    e.preventDefault();
    const f = e.target, msg = document.getElementById('reviewMsg'), L = currentLang;
    const t = { ar: ['جارٍ الإرسال...', 'شكرًا لك! سيظهر رأيك بعد مراجعته.', 'تعذّر الإرسال، حاول مرة أخرى.'], en: ['Sending...', 'Thank you! Your review will appear after it is reviewed.', 'Could not send, please try again.'], fr: ['Envoi...', 'Merci ! Votre avis apparaîtra après vérification.', 'Échec de l’envoi, réessayez.'] }[L];
    msg.innerText = t[0];
    try {
        const res = await fetch('https://formspree.io/f/xykvqjek', { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ Type: 'Customer review', Name: f.rName.value, Role: f.rRole.value, Rating: f.rRating.value, Comment: f.rComment.value }) });
        if (!res.ok) throw new Error('bad');
        msg.innerText = t[1]; addPendingReview({ nameAr: f.rName.value, nameEn: f.rName.value, nameFr: f.rName.value, roleAr: f.rRole.value, roleEn: f.rRole.value, roleFr: f.rRole.value, rating: +f.rRating.value, textAr: f.rComment.value, textEn: f.rComment.value, textFr: f.rComment.value, pending: true }); f.reset(); setTimeout(closeReviewModal, 2600);
    } catch (err) { msg.innerText = t[2]; }
}


// ===== شريط التنقل السفلي: واتساب جاهز الرسالة + تمييز القسم الحالي =====
function openWa(kind) {
    const m = {
        consult: { ar: 'مرحباً نورمال للتسويق، أرغب بحجز استشارة.', en: 'Hello Normal Marketing SA, I would like to book a consultation.', fr: 'Bonjour Normal Marketing SA, je souhaite réserver une consultation.' },
        support: { ar: 'مرحباً نورمال للتسويق، أحتاج مساعدة من خدمة العملاء.', en: 'Hello Normal Marketing SA, I need help from customer support.', fr: 'Bonjour Normal Marketing SA, j’ai besoin d’aide du service client.' }
    };
    window.open('https://wa.me/966543262920?text=' + encodeURIComponent(m[kind][currentLang]), '_blank');
}
(function () {
    const map = [['home', null], ['work', 'portfolio-gallery'], ['grid', 'services-section']];
    function spy() {
        let cur = 'home';
        map.forEach(([k, id]) => {
            if (!id) return;
            const el = document.getElementById(id);
            if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = k;
        });
        document.querySelectorAll('.bn-item[data-nav]').forEach(a => {
            if (a.classList.contains('bn-cta')) return;
            if (['home', 'grid', 'work'].includes(a.dataset.nav)) a.classList.toggle('active', a.dataset.nav === cur);
        });
    }
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('load', spy);
})();


// ===== إحصائيات حركية: عدّاد + حلقات تمتلئ عند ظهور القسم =====
(function () {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function run(card) {
        if (card.classList.contains('in')) return;
        card.classList.add('in');
        const p = parseFloat(card.dataset.p) / 100;
        const fg = card.querySelector('.ring-fg');
        const num = card.querySelector('.count');
        const target = parseInt(num.dataset.count, 10);
        requestAnimationFrame(() => { fg.style.strokeDashoffset = (326.7 * (1 - p)).toFixed(1); });
        if (reduce) { num.textContent = target; return; }
        const t0 = performance.now(), dur = 1900;
        (function tick(now) {
            const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
            num.textContent = Math.round(target * e);
            if (k < 1) requestAnimationFrame(tick);
        })(t0);
    }
    document.addEventListener('DOMContentLoaded', function () {
        const cards = document.querySelectorAll('.stat-card');
        if (!('IntersectionObserver' in window)) { cards.forEach(run); return; }
        const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.35 });
        cards.forEach(c => io.observe(c));
    });
})();


// ===== إحصائيات (تصميم ب): عدّاد + منحنى يُرسم + أشرطة متدرجة =====
(function () {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function countUp(el, dur) {
        const target = parseInt(el.dataset.count, 10);
        const from = parseInt(el.dataset.from || '0', 10);
        if (reduce) { el.textContent = target.toLocaleString('en'); return; }
        const t0 = performance.now();
        (function tick(now) {
            const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
            el.textContent = Math.round(from + (target - from) * e).toLocaleString('en');
            if (k < 1) requestAnimationFrame(tick);
        })(t0);
    }
    function run(panel) {
        panel.classList.add('in');
        panel.querySelectorAll('.sb-bar').forEach((b, i) => {
            setTimeout(() => { b.querySelector('.sb-fill').style.width = b.dataset.p + '%'; }, 500 + i * 180);
        });
        panel.querySelectorAll('.count').forEach(el => {
            const big = !!el.closest('.sb-big');
            countUp(el, big ? 2600 : 1800);
            if (big && !reduce) setTimeout(() => liveTick(el), 2900);
        });
    }
    document.addEventListener('DOMContentLoaded', function () {
        const panel = document.querySelector('.sb-panel');
        if (!panel) return;
        if (!('IntersectionObserver' in window)) { run(panel); return; }
        const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.3 });
        io.observe(panel);
    });
})();


// بعد الوصول إلى 1,000 يستمر الرقم بالارتفاع تدريجيًا دون توقف (حركة عرض فقط)
function liveTick(el) {
    let v = parseInt(el.textContent.replace(/,/g, ''), 10) || 1000;
    (function loop() {
        v += 1;
        el.textContent = v.toLocaleString('en');
        el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
        setTimeout(loop, 1100 + Math.random() * 1900);
    })();
}

// =====================================================================
// لوحة المالك — تظهر فقط عند فتح الموقع بالرابط: ...#owner
// التعديلات هنا تظهر لك أنت فقط؛ لتثبيتها للجميع: انسخ ملف works.js الناتج والصقه في GitHub.
// الأمان الحقيقي: لا يستطيع أحد تغيير الموقع العام إلا من يملك صلاحية الكتابة على المستودع.
// =====================================================================
(function () {
    const CATS = { Marketing: 'تسويق', Office: 'أوفيس', Studio: 'ستوديو', Art: 'آرت', Digital: 'ديجيتال', Print: 'برينت' };
    let panel = null;
    function el(tag, props, kids) {
        const e = document.createElement(tag);
        Object.keys(props || {}).forEach(k => { if (k === 'text') e.textContent = props[k]; else if (k === 'class') e.className = props[k]; else if (k.startsWith('on')) e[k] = props[k]; else e[k] = props[k]; });
        (kids || []).forEach(c => e.appendChild(c)); return e;
    }
    function field(label, obj, key, rtl) {
        const inp = el('input', { type: 'text', value: obj[key] || '', dir: rtl ? 'rtl' : 'ltr', placeholder: label });
        inp.oninput = () => { obj[key] = inp.value; renderPortfolio(); };
        return el('label', { class: 'op-f' }, [el('span', { text: label }), inp]);
    }
    function toFile() {
        return '// ملف الأعمال والآراء — يُنشأ من لوحة المالك\n// hidden: true = إخفاء العمل دون حذفه\nconst portfolioData = ' + JSON.stringify(portfolioData, null, 2) + ';\n\n// آراء العملاء الحقيقيين فقط (بإذنهم)\nconst testimonialsData = ' + JSON.stringify(testimonialsData, null, 2) + ';\n';
    }
    function copyText(t, btn) {
        const done = () => { const o = btn.textContent; btn.textContent = 'تم النسخ ✓'; setTimeout(() => btn.textContent = o, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => fallback());
        else fallback();
        function fallback() { const ta = el('textarea', { value: t }); document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
    }
    function move(i, d) { const k = i + d; if (k < 0 || k >= portfolioData.length) return; const t = portfolioData[i]; portfolioData[i] = portfolioData[k]; portfolioData[k] = t; build(); renderPortfolio(); }
    function row(w, i) {
        const thumb = el('img', { src: assetUrl(w.img), alt: '' });
        const title = el('input', { type: 'text', value: w.titleAr || '', class: 'op-title' }); title.oninput = () => { w.titleAr = title.value; renderPortfolio(); };
        const cat = el('select', {}, Object.keys(CATS).map(k => { const o = el('option', { value: k, text: CATS[k] }); if (w.cat === k) o.selected = true; return o; })); cat.onchange = () => { w.cat = cat.value; renderPortfolio(); };
        const hid = el('input', { type: 'checkbox' }); hid.checked = !!w.hidden; hid.onchange = () => { w.hidden = hid.checked; build(); renderPortfolio(); };
        const det = el('div', { class: 'op-det', style: 'display:none' }, [
            field('العنوان بالإنجليزي', w, 'titleEn'), field('العنوان بالفرنسي', w, 'titleFr'),
            field('الوصف بالعربي', w, 'descAr', true), field('الوصف بالإنجليزي', w, 'descEn'), field('الوصف بالفرنسي', w, 'descFr'),
            field('مسار الغلاف (images/...)', w, 'img'), field('مسار الفيديو (videos/...) — اتركه فارغًا للصور', w, 'video')]);
        const edit = el('button', { text: '✎ تفاصيل', onclick: () => { det.style.display = det.style.display === 'none' ? 'grid' : 'none'; } });
        const del = el('button', { text: '🗑 حذف', class: 'op-del', onclick: () => { if (confirm('حذف «' + (w.titleAr || 'هذا العمل') + '» نهائيًا من القائمة؟ (يمكنك بدل الحذف أن تخفيه)')) { portfolioData.splice(i, 1); build(); renderPortfolio(); } } });
        return el('div', { class: 'op-row' + (w.hidden ? ' is-hidden' : '') }, [
            el('div', { class: 'op-main' }, [thumb, title, cat, el('label', { class: 'op-hid' }, [hid, el('span', { text: 'مخفي' })]),
                el('button', { text: '↑', onclick: () => move(i, -1) }), el('button', { text: '↓', onclick: () => move(i, 1) }), edit, del]), det]);
    }
    function trow(t, i) {
        const f = (k, ph, ta) => { const x = el(ta ? 'textarea' : 'input', ta ? { class: 'op-ta', placeholder: ph, value: t[k] || '' } : { type: 'text', placeholder: ph, value: t[k] || '' }); x.oninput = () => { t[k] = x.value; renderTestimonials(); }; return x; };
        const rate = el('select', {}, [5, 4, 3, 2, 1].map(n => { const o = el('option', { value: n, text: n + ' ★' }); if (t.rating === n) o.selected = true; return o; })); rate.onchange = () => { t.rating = +rate.value; renderTestimonials(); };
        const del = el('button', { text: '🗑 حذف', class: 'op-del', onclick: () => { testimonialsData.splice(i, 1); build(); renderTestimonials(); } });
        return el('div', { class: 'op-row' }, [el('div', { class: 'op-main' }, [f('nameAr', 'الاسم'), f('roleAr', 'النشاط / المسمى'), rate, del]), f('textAr', 'نص الرأي بالعربي', true), f('textEn', 'Review in English', true), f('textFr', 'Avis en français', true)]);
    }
    function build() {
        if (panel) panel.remove();
        const copyBtn = el('button', { class: 'op-primary', text: 'نسخ ملف works.js' }); copyBtn.onclick = () => copyText(toFile(), copyBtn);
        const dl = el('button', { text: 'تنزيل works.js', onclick: () => { const a = el('a', { href: URL.createObjectURL(new Blob([toFile()], { type: 'text/javascript' })), download: 'works.js' }); document.body.appendChild(a); a.click(); a.remove(); } });
        const add = el('button', { text: '＋ إضافة عمل', onclick: () => { portfolioData.unshift({ cat: 'Studio', img: 'images/new.webp', video: '', titleAr: 'عمل جديد', titleEn: 'New work', titleFr: 'Nouveau travail', descAr: '', descEn: '', descFr: '' }); build(); renderPortfolio(); } });
        const close = el('button', { text: '✕ إغلاق', onclick: () => { ownerMode = false; panel.remove(); panel = null; history.replaceState(null, '', location.pathname + location.search); renderPortfolio(); } });
        panel = el('div', { id: 'ownerPanel', class: 'owner-panel', dir: 'rtl' }, [el('div', { class: 'op-box' }, [
            el('div', { class: 'op-head' }, [el('h3', { text: 'لوحة المالك — إدارة الأعمال' }), close]),
            el('p', { class: 'op-note', text: 'عدّل أو أخفِ أو احذف أو رتّب أي عمل، وستراه يتغير في المعرض فورًا (عندك أنت فقط). ولتثبيت التغيير للجميع: اضغط «نسخ ملف works.js» ثم الصقه مكان محتوى works.js في GitHub واضغط Commit. هذا يستطيعه فقط من يملك صلاحية الكتابة على المستودع، وهو الذي يحمي موقعك.' }),
            el('div', { class: 'op-bar' }, [add, copyBtn, dl]),
            el('div', { class: 'op-list' }, portfolioData.map(row)),
            el('h4', { class: 'op-sub', text: 'آراء العملاء (الحقيقية فقط وبإذنهم)' }),
            el('div', { class: 'op-bar' }, [el('button', { text: '＋ إضافة رأي', onclick: () => { testimonialsData.push({ nameAr: '', roleAr: '', rating: 5, textAr: '', textEn: '', textFr: '' }); build(); renderTestimonials(); } })]),
            el('div', { class: 'op-list' }, testimonialsData.map(trow))])]);
        document.body.appendChild(panel);
    }
    function check() { if (location.hash === '#owner') { ownerMode = true; build(); renderPortfolio(); } }
    window.addEventListener('hashchange', check);
    document.addEventListener('DOMContentLoaded', check);
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { const lb = document.getElementById('portfolioLightbox'); if (lb && lb.style.display === 'flex') closePortfolioLightbox(); } });
})();


// ظهور خطوات «كيف نعمل»
(function () {
    const steps = document.querySelectorAll('.pstep');
    if (!('IntersectionObserver' in window)) { steps.forEach(x => x.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.2 });
    steps.forEach(x => io.observe(x));
})();


// رأي الزائر يظهر له فورًا (على جهازه) وبوسم «قيد المراجعة»، ويصلك على بريدك لتعتمده للجميع من لوحة المالك
function addPendingReview(r) {
  try { const a = JSON.parse(localStorage.getItem('pendingReviews') || '[]'); a.push(r); localStorage.setItem('pendingReviews', JSON.stringify(a.slice(-5))); } catch (e) {}
  renderTestimonials();
}




/* الصعود إلى أعلى الصفحة بضغطة واحدة على شعار نورمال (نحو ثانية واحدة) */
(function () {
    function toTop() {
        const start = window.pageYOffset || document.documentElement.scrollTop;
        if (start <= 0) return;
        const dur = Math.min(1100, 450 + start / 6), t0 = performance.now();
        const root = document.documentElement, prev = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        const ease = t => 1 - Math.pow(1 - t, 3);
        (function step(now) {
            const p = Math.min(1, (now - t0) / dur);
            window.scrollTo(0, start * (1 - ease(p)));
            if (p < 1) requestAnimationFrame(step); else root.style.scrollBehavior = prev;
        })(t0);
    }
    ['brandTop', 'footerBrandTop'].forEach(function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('click', toTop);
        el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toTop(); } });
    });
})();


/* Hero: the hand taps the logo -> the hero lights up; the hand returns every minute */
(function () {
    const scene = document.getElementById('heroScene'), hero = document.getElementById('heroSection');
    if (!scene || !hero) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const side = window.matchMedia('(min-width: 861px)').matches;
    let busy = false, inView = false, first = true;
    function setFinger() {
        const hr = hero.getBoundingClientRect(), r = scene.getBoundingClientRect();
        hero.style.setProperty('--fx', (r.left - hr.left + r.width * (0.131 + 0.7619 * 0.4262)) + 'px');
        hero.style.setProperty('--fy', (r.top - hr.top + r.height * (0.3108 + 0.4612 * 0.384)) + 'px');
    }
    function wave() { hero.classList.remove('hs-waving'); void hero.offsetWidth; hero.classList.add('hs-waving'); }
    function run(full) {
        if (busy) return; busy = true;
        setFinger();
        scene.classList.remove('hs-play', 'hs-tap');
        if (full) {
            if (side) { hero.classList.remove('hs-lit'); hero.classList.add('hs-dim'); }
            scene.classList.add('hs-pre'); void scene.offsetWidth;
            scene.classList.add('hs-play');
            setTimeout(function () { if (side) hero.classList.add('hs-lit'); wave(); }, 1720);
            setTimeout(function () { scene.classList.remove('hs-pre'); }, 4400);
        } else {
            void scene.offsetWidth; scene.classList.add('hs-tap');
            setTimeout(wave, 1720);
        }
        setTimeout(function () { busy = false; }, 4400);
    }
    scene.classList.add('hs-pre'); if (side) hero.classList.add('hs-dim');
    function start() { if (first) { first = false; run(true); } }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { inView = e.isIntersecting; if (inView) start(); }); }, { threshold: 0.3 }).observe(scene);
    } else { start(); inView = true; }
    scene.addEventListener('click', function () { run(false); });
    scene.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(false); } });
    setInterval(function () { if (!first && inView && document.visibilityState === 'visible') run(false); }, 60000);
})();
