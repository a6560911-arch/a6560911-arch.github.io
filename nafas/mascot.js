/* نَفّوس — the breath spirit. Returns inline SVG markup. */
function mascot(id, opts) {
  opts = opts || {};
  const o = {
    w: opts.w || 420, h: opts.h || 500,
    cls: opts.cls || '',
    glow: opts.glow === undefined ? false : opts.glow
  };
  const p = id;
  return `
<svg class="${o.cls}" width="${o.w}" height="${o.h}" viewBox="0 0 420 500" fill="none" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">
 <defs>
  <radialGradient id="${p}-body" cx="34%" cy="20%" r="88%">
   <stop offset="0%" stop-color="#FEF8E9"/>
   <stop offset="34%" stop-color="#F7EAD0"/>
   <stop offset="68%" stop-color="#E7D1A9"/>
   <stop offset="100%" stop-color="#C9A87A"/>
  </radialGradient>
  <linearGradient id="${p}-gold" x1="0" y1="0" x2="0.6" y2="1">
   <stop offset="0%" stop-color="#FBEFC9"/>
   <stop offset="45%" stop-color="#E6C97F"/>
   <stop offset="100%" stop-color="#B0862F"/>
  </linearGradient>
  <radialGradient id="${p}-eye" cx="40%" cy="28%" r="82%">
   <stop offset="0%" stop-color="#1E6450"/>
   <stop offset="52%" stop-color="#0B2E26"/>
   <stop offset="100%" stop-color="#041714"/>
  </radialGradient>
  <radialGradient id="${p}-blush" cx="50%" cy="50%" r="50%">
   <stop offset="0%" stop-color="#FF8F72" stop-opacity=".55"/>
   <stop offset="100%" stop-color="#FF8F72" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="${p}-cloak" x1="0.1" y1="0" x2="0.35" y2="1">
   <stop offset="0%" stop-color="#1E8A6B"/>
   <stop offset="40%" stop-color="#0E5A48"/>
   <stop offset="100%" stop-color="#052A22"/>
  </linearGradient>
  <linearGradient id="${p}-leaf" x1="0" y1="0" x2="1" y2="1">
   <stop offset="0%" stop-color="#A8E3CD"/>
   <stop offset="100%" stop-color="#3E9C7C"/>
  </linearGradient>
  <filter id="${p}-soft" x="-40%" y="-40%" width="180%" height="180%">
   <feGaussianBlur stdDeviation="10"/>
  </filter>
  <filter id="${p}-halo" x="-80%" y="-80%" width="260%" height="260%">
   <feGaussianBlur stdDeviation="30"/>
  </filter>
 </defs>

 ${o.glow ? `<ellipse cx="210" cy="250" rx="150" ry="160" fill="#7FE0BF" opacity=".14" filter="url(#${p}-halo)"/>` : ''}

 <!-- back wind curl -->
 <path d="M70 300 C 18 288 -4 228 30 192 C 58 166 98 180 98 212" stroke="url(#${p}-gold)" stroke-width="8" stroke-linecap="round" opacity=".38"/>

 <!-- feet -->
 <ellipse cx="166" cy="452" rx="36" ry="16" fill="#C9AE7E"/>
 <ellipse cx="254" cy="452" rx="36" ry="16" fill="#C9AE7E"/>

 <!-- arms (behind the body) -->
 <path d="M286 330 C 330 322 358 306 368 288" stroke="#F4E5C8" stroke-width="32" stroke-linecap="round"/>
 <circle cx="372" cy="282" r="22" fill="#FBF1DB"/>
 <path d="M124 332 C 82 340 56 356 46 376" stroke="#F1E0C0" stroke-width="30" stroke-linecap="round"/>
 <circle cx="42" cy="382" r="20" fill="#F8ECCF"/>

 <!-- body -->
 <path d="M210 84 C 292 84 342 148 340 224 C 339 262 331 292 320 306 C 280 318 140 318 100 306 C 89 292 81 262 80 224 C 78 148 128 84 210 84 Z" fill="url(#${p}-body)"/>
 <path d="M210 84 C 292 84 342 148 340 224 C 339 262 331 292 320 306 C 280 318 140 318 100 306 C 89 292 81 262 80 224 C 78 148 128 84 210 84 Z" stroke="#BE9B6C" stroke-opacity=".45" stroke-width="2.5"/>

 <!-- shading -->
 <ellipse cx="150" cy="146" rx="60" ry="38" fill="#FFFBEE" opacity=".22" filter="url(#${p}-soft)"/>
 <ellipse cx="304" cy="256" rx="52" ry="54" fill="#CDAA76" opacity=".3" filter="url(#${p}-soft)"/>

 <!-- leaf ears -->
 <path d="M76 212 C 42 194 22 166 28 144 C 58 148 80 174 86 206 Z" fill="url(#${p}-leaf)" opacity=".95"/>
 <path d="M344 212 C 378 194 398 166 392 144 C 362 148 340 174 334 206 Z" fill="url(#${p}-leaf)" opacity=".95"/>
 <path d="M76 212 C 50 198 32 176 29 156" stroke="#0E5A48" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>

 <!-- cape -->
 <path d="M150 298 C 118 326 96 372 84 426 C 150 448 270 448 336 426 C 324 372 302 326 270 298 Z" fill="url(#${p}-cloak)"/>
 <path d="M150 298 C 118 326 96 372 84 426 C 150 448 270 448 336 426 C 324 372 302 326 270 298" stroke="#E6C97F" stroke-opacity=".3" stroke-width="3" fill="none"/>
 <path d="M150 298 C 176 310 244 310 270 298" stroke="url(#${p}-gold)" stroke-width="6" stroke-linecap="round" fill="none" opacity=".9"/>
 <path d="M150 330 C 140 366 134 398 132 430" stroke="#04211C" stroke-width="5" opacity=".25" fill="none"/>
 <path d="M270 330 C 280 366 286 398 288 430" stroke="#04211C" stroke-width="5" opacity=".25" fill="none"/>
 <circle cx="210" cy="340" r="6" fill="#E6C97F"/>
 <circle cx="210" cy="380" r="6" fill="#E6C97F" opacity=".85"/>
 <circle cx="210" cy="420" r="6" fill="#E6C97F" opacity=".7"/>

 <!-- face -->
 <ellipse cx="162" cy="222" rx="28" ry="34" fill="url(#${p}-eye)"/>
 <ellipse cx="258" cy="222" rx="28" ry="34" fill="url(#${p}-eye)"/>
 <path d="M134 210 A 28 34 0 0 1 190 210" stroke="#04211C" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/>
 <path d="M230 210 A 28 34 0 0 1 286 210" stroke="#04211C" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/>
 <circle cx="171" cy="210" r="10.5" fill="#FFFFFF" opacity=".97"/>
 <circle cx="249" cy="210" r="10.5" fill="#FFFFFF" opacity=".97"/>
 <circle cx="152" cy="234" r="4.4" fill="#FFFFFF" opacity=".6"/>
 <circle cx="268" cy="234" r="4.4" fill="#FFFFFF" opacity=".6"/>
 <circle cx="176" cy="234" r="3.2" fill="#E6C97F" opacity=".95"/>
 <circle cx="244" cy="234" r="3.2" fill="#E6C97F" opacity=".95"/>

 <path d="M132 170 Q160 154 188 170" stroke="#2A4A40" stroke-width="6.5" stroke-linecap="round" opacity=".9"/>
 <path d="M232 166 Q260 146 288 164" stroke="#2A4A40" stroke-width="6.5" stroke-linecap="round" opacity=".9"/>

 <ellipse cx="112" cy="268" rx="30" ry="18" fill="url(#${p}-blush)"/>
 <ellipse cx="308" cy="268" rx="30" ry="18" fill="url(#${p}-blush)"/>

 <path d="M210 246 q 7 9 -1 13" stroke="#C9AE86" stroke-width="5" stroke-linecap="round" fill="none"/>
 <path d="M188 276 Q210 306 232 276 Q210 290 188 276 Z" fill="#6B2E22"/>
 <path d="M194 284 Q210 296 226 284" stroke="#E8836F" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/>

 <!-- tuft -->
 <path d="M206 86 C 196 46 214 20 246 16" stroke="url(#${p}-gold)" stroke-width="9" stroke-linecap="round"/>
 <path d="M216 90 C 226 60 250 50 272 56" stroke="url(#${p}-gold)" stroke-width="7" stroke-linecap="round" opacity=".85"/>
 <path d="M200 92 C 182 64 158 56 138 64" stroke="url(#${p}-gold)" stroke-width="6" stroke-linecap="round" opacity=".7"/>
 <circle cx="248" cy="15" r="7" fill="#FBEFC9"/>
 <circle cx="274" cy="55" r="5.5" fill="#FBEFC9" opacity=".9"/>
</svg>`;
}

