/**
 * CLASSIC 90s CEL-SHADED ANIME HAND SPRITES (One Piece East Blue Era Aesthetic)
 * Smooth vector Bezier linework with bold ink outlines, two-tone cel shading,
 * anatomical knuckles/nails, and pirate vs. marine sleeves.
 */

const PALETTES = {
  player: {
    ink: '#14100d',
    skinBase: '#f5b887',
    skinShadow: '#d88352',
    skinDeep: '#a6502b',
    skinHighlight: '#ffe5cc',
    nailFill: '#ffd9c2',
    cuffMain: '#d92b2b',      // Straw-hat captain red sleeve
    cuffShadow: '#911616',
    cuffHighlight: '#f25c54',
    trimMain: '#f7c948',      // Straw gold cuff band
    trimShadow: '#c28816',
    trimButton: '#fff2b2'
  },
  computer: {
    ink: '#10141c',
    skinBase: '#95b2d6',      // Cool rival / Marine steel-toned cel skin
    skinShadow: '#5e7da6',
    skinDeep: '#354b6e',
    skinHighlight: '#cfe2fa',
    nailFill: '#dceafb',
    cuffMain: '#163559',      // Marine coat navy sleeve
    cuffShadow: '#0b1e36',
    cuffHighlight: '#2b5587',
    trimMain: '#f7c948',      // Marine officer gold band
    trimShadow: '#b37a12',
    trimButton: '#fff2b2'
  }
};

function createHandSvg(type, role = 'player') {
  const pal = PALETTES[role] || PALETTES.player;
  if (type === 'paper') return generateAnimePaperSvg(pal);
  if (type === 'scissors') return generateAnimeScissorsSvg(pal);
  return generateAnimeRockSvg(pal);
}

function createMoveBadgeSvg(type) {
  const pal = PALETTES.player;
  if (type === 'paper') return generateAnimePaperSvg(pal, true);
  if (type === 'scissors') return generateAnimeScissorsSvg(pal, true);
  return generateAnimeRockSvg(pal, true);
}

window.createHandSvg = createHandSvg;
window.createMoveBadgeSvg = createMoveBadgeSvg;

function renderAnimeSleeve(p) {
  return `
    <!-- Forearm & Coat/Shirt Sleeve -->
    <g class="anime-sleeve">
      <!-- Main sleeve body -->
      <path d="M62 214 L178 214 L190 278 L50 278 Z" fill="${p.cuffMain}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Cel shadow on left/bottom fold -->
      <path d="M64 216 L96 216 L90 275 L53 275 Z" fill="${p.cuffShadow}"/>
      <!-- Sleeve fabric folds -->
      <path d="M98 232 Q122 240 144 230" fill="none" stroke="${p.ink}" stroke-width="3" stroke-linecap="round"/>
      <path d="M84 256 Q118 264 156 254" fill="none" stroke="${p.ink}" stroke-width="3" stroke-linecap="round"/>
      <!-- Highlight strip -->
      <path d="M150 222 L170 222 L178 270 L162 270 Z" fill="${p.cuffHighlight}" opacity="0.55"/>

      <!-- Gold Cuff Band -->
      <path d="M56 196 Q120 204 184 196 L186 216 Q120 224 54 216 Z" fill="${p.trimMain}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M57 207 Q120 215 183 207 L184 214 Q120 222 56 214 Z" fill="${p.trimShadow}"/>
      <!-- Cuff Button -->
      <circle cx="158" cy="206" r="6" fill="${p.trimButton}" stroke="${p.ink}" stroke-width="3"/>
    </g>
  `;
}

function generateAnimeRockSvg(p, compact = false) {
  const cls = compact ? 'anime-badge-svg' : 'anime-hand-svg';
  return `
  <svg class="${cls}" viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg">
    <g class="hand-root">
      ${renderAnimeSleeve(p)}

      <!-- Wrist -->
      <path d="M74 166 L166 166 L172 200 Q120 208 68 200 Z" fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M75 170 L102 170 L100 198 L71 198 Z" fill="${p.skinShadow}"/>
      <path d="M106 186 Q122 190 138 185" fill="none" stroke="${p.skinDeep}" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Fist Palm / Back Mass -->
      <path d="M54 96 C50 64, 72 48, 122 48 C170 48, 192 68, 186 106 L182 160 C178 176, 158 184, 120 184 C82 184, 58 172, 56 150 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="6" stroke-linejoin="round"/>

      <!-- Cel Shadow Block on Fist -->
      <path d="M58 106 C58 144, 76 176, 124 180 C94 180, 74 166, 74 138 L78 86 C64 88, 58 96, 58 106 Z"
        fill="${p.skinShadow}"/>

      <!-- Four Curled Fingers (Index, Middle, Ring, Pinky) -->
      <!-- Index -->
      <path d="M56 76 C56 54, 88 52, 92 74 L92 108 C84 114, 62 114, 56 104 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M64 62 Q74 56 84 62" fill="none" stroke="${p.skinHighlight}" stroke-width="4.5" stroke-linecap="round"/>

      <!-- Middle (Tallest Knuckle) -->
      <path d="M90 68 C90 44, 126 44, 128 68 L128 106 C116 112, 98 112, 90 106 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M98 54 Q110 48 120 55" fill="none" stroke="${p.skinHighlight}" stroke-width="5" stroke-linecap="round"/>

      <!-- Ring -->
      <path d="M126 72 C128 50, 160 52, 160 76 L158 110 C148 116, 132 114, 126 106 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M134 60 Q144 55 152 62" fill="none" stroke="${p.skinHighlight}" stroke-width="4.5" stroke-linecap="round"/>

      <!-- Pinky -->
      <path d="M158 84 C162 64, 188 68, 186 92 L180 124 C172 130, 160 126, 156 116 Z"
        fill="${p.skinShadow}" stroke="${p.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M166 76 Q174 73 179 80" fill="none" stroke="${p.skinHighlight}" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Curled Finger Crease Shadow -->
      <path d="M62 106 Q120 118 176 114" fill="none" stroke="${p.skinDeep}" stroke-width="5" stroke-linecap="round"/>

      <!-- Strong Thumb Locked Across Curled Fingers -->
      <path d="M46 116 C42 98, 62 92, 86 96 L140 106 C158 110, 162 134, 142 144 L88 148 C62 150, 48 136, 46 116 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.8" stroke-linejoin="round"/>
      <!-- Thumb Cel Shadow -->
      <path d="M52 128 C58 142, 76 146, 138 140 C148 138, 152 132, 152 126 C136 134, 78 136, 52 128 Z"
        fill="${p.skinShadow}"/>
      <!-- Thumb Highlight & Joint Line -->
      <path d="M64 104 Q96 104 128 111" fill="none" stroke="${p.skinHighlight}" stroke-width="5" stroke-linecap="round"/>
      <path d="M104 108 Q108 120 104 132" fill="none" stroke="${p.ink}" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Thumbnail -->
      <path d="M134 114 C146 115, 152 122, 148 132 C142 135, 134 132, 132 124 Z"
        fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.6"/>

      <!-- Deep shadow under thumb -->
      <path d="M74 152 Q116 158 156 148" fill="none" stroke="${p.skinDeep}" stroke-width="4.5" stroke-linecap="round"/>
    </g>
  </svg>`;
}

function generateAnimePaperSvg(p, compact = false) {
  const cls = compact ? 'anime-badge-svg' : 'anime-hand-svg';
  return `
  <svg class="${cls}" viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg">
    <g class="hand-root">
      ${renderAnimeSleeve(p)}

      <!-- Wrist -->
      <path d="M74 166 L166 166 L172 200 Q120 208 68 200 Z" fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M75 170 L98 170 L96 198 L71 198 Z" fill="${p.skinShadow}"/>

      <!-- Open Palm Base -->
      <path d="M62 104 L178 104 L174 168 Q120 182 66 168 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.8" stroke-linejoin="round"/>
      <!-- Palm Cel Shadow -->
      <path d="M66 112 L88 112 L92 168 L69 166 Z" fill="${p.skinShadow}"/>
      <!-- Classic Anime Palm Lines -->
      <path d="M84 128 Q116 134 144 122" fill="none" stroke="${p.skinDeep}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M98 148 Q128 150 154 136" fill="none" stroke="${p.skinDeep}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M76 146 Q94 154 98 166" fill="none" stroke="${p.skinDeep}" stroke-width="3" stroke-linecap="round"/>

      <!-- Thumb (Spread wide to the left) -->
      <path d="M68 154 L36 134 C20 124, 16 102, 32 94 C44 88, 56 98, 66 114 L76 130 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M26 114 C28 126, 40 134, 68 150 L68 140 C46 128, 36 120, 26 114 Z" fill="${p.skinShadow}"/>
      <path d="M32 100 C38 96, 46 98, 50 106" fill="none" stroke="${p.skinHighlight}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Thumb Nail -->
      <path d="M28 100 C33 95, 41 97, 42 105 C36 109, 29 107, 28 100 Z"
        fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.3"/>

      <!-- Index Finger -->
      <path d="M64 112 L54 42 C52 24, 78 20, 82 38 L92 110 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M58 46 L68 110 L76 110 L66 44 Z" fill="${p.skinShadow}"/>
      <path d="M68 34 L76 76" fill="none" stroke="${p.skinHighlight}" stroke-width="4" stroke-linecap="round"/>
      <path d="M62 60 Q72 62 81 58" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M66 84 Q76 86 85 82" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M59 34 C62 25, 74 25, 76 34 C72 39, 63 39, 59 34 Z" fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.2"/>

      <!-- Middle Finger (Tallest) -->
      <path d="M94 108 L92 22 C92 4, 120 4, 120 22 L120 108 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M95 26 L96 106 L104 106 L103 26 Z" fill="${p.skinShadow}"/>
      <path d="M108 20 L108 70" fill="none" stroke="${p.skinHighlight}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M97 50 Q106 53 115 50" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M97 78 Q106 81 115 78" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M98 16 C102 8, 112 8, 115 16 C111 21, 102 21, 98 16 Z" fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.2"/>

      <!-- Ring Finger -->
      <path d="M122 110 L132 36 C134 18, 160 22, 158 40 L148 112 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M134 40 L126 108 L134 109 L142 40 Z" fill="${p.skinShadow}"/>
      <path d="M146 34 L141 78" fill="none" stroke="${p.skinHighlight}" stroke-width="4" stroke-linecap="round"/>
      <path d="M133 60 Q143 64 151 61" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M130 84 Q140 88 148 85" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M138 30 C142 22, 152 24, 153 33 C149 38, 141 36, 138 30 Z" fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.2"/>

      <!-- Pinky Finger -->
      <path d="M150 118 L170 64 C176 48, 200 56, 194 74 L174 130 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.4" stroke-linejoin="round"/>
      <path d="M170 68 L153 116 L160 119 L177 70 Z" fill="${p.skinShadow}"/>
      <path d="M182 64 L170 98" fill="none" stroke="${p.skinHighlight}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M167 84 Q176 89 184 87" fill="none" stroke="${p.skinDeep}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M176 58 C181 52, 190 56, 190 64 C185 67, 178 64, 176 58 Z" fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.1"/>
    </g>
  </svg>`;
}

function generateAnimeScissorsSvg(p, compact = false) {
  const cls = compact ? 'anime-badge-svg' : 'anime-hand-svg';
  return `
  <svg class="${cls}" viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg">
    <g class="hand-root">
      ${renderAnimeSleeve(p)}

      <!-- Wrist -->
      <path d="M74 166 L166 166 L172 200 Q120 208 68 200 Z" fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M75 170 L98 170 L96 198 L71 198 Z" fill="${p.skinShadow}"/>

      <!-- Extended V-Blades (Drawn Behind Curled Fingers & Thumb) -->
      <!-- Left Blade (Index Finger angled left) -->
      <path d="M84 114 L52 34 C46 16, 72 8, 80 26 L112 108 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.6" stroke-linejoin="round"/>
      <path d="M56 36 L86 112 L94 109 L64 32 Z" fill="${p.skinShadow}"/>
      <path d="M68 24 L88 74" fill="none" stroke="${p.skinHighlight}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M64 56 Q76 56 84 49" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M74 82 Q86 82 94 75" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M56 26 C58 17, 69 14, 74 22 C71 29, 61 31, 56 26 Z" fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.2"/>

      <!-- Right Blade (Middle Finger angled right) -->
      <path d="M108 110 L132 22 C138 4, 166 10, 160 28 L138 114 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.6" stroke-linejoin="round"/>
      <path d="M134 26 L112 108 L120 110 L142 28 Z" fill="${p.skinShadow}"/>
      <path d="M148 22 L134 74" fill="none" stroke="${p.skinHighlight}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M128 52 Q139 56 149 54" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M120 78 Q131 82 141 80" fill="none" stroke="${p.skinDeep}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M138 16 C143 8, 154 11, 155 20 C150 25, 141 23, 138 16 Z" fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.2"/>

      <!-- Palm Base -->
      <path d="M62 108 C62 94, 174 94, 178 114 L176 164 C172 178, 148 184, 118 184 C84 184, 64 174, 62 154 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.8" stroke-linejoin="round"/>
      <path d="M65 114 L86 114 L88 174 L67 166 Z" fill="${p.skinShadow}"/>

      <!-- Curled Ring & Pinky Fingers -->
      <path d="M128 106 C132 90, 160 92, 160 112 L156 144 C146 150, 132 146, 128 134 Z"
        fill="${p.skinShadow}" stroke="${p.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M156 114 C160 98, 184 102, 182 122 L176 152 C166 158, 156 152, 154 140 Z"
        fill="${p.skinShadow}" stroke="${p.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M136 102 Q146 98 152 104" fill="none" stroke="${p.skinHighlight}" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Thumb Locking Over Ring Finger -->
      <path d="M68 122 C66 106, 86 102, 112 108 L142 118 C156 124, 156 144, 138 150 L96 152 C76 152, 68 138, 68 122 Z"
        fill="${p.skinBase}" stroke="${p.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M74 134 C82 146, 104 148, 138 144 C144 142, 148 138, 148 132 C132 138, 94 140, 74 134 Z"
        fill="${p.skinShadow}"/>
      <path d="M84 114 Q112 114 132 124" fill="none" stroke="${p.skinHighlight}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M134 124 C144 124, 149 131, 145 138 C139 141, 133 138, 132 130 Z"
        fill="${p.nailFill}" stroke="${p.ink}" stroke-width="2.4"/>

      <!-- Palm crease -->
      <path d="M88 160 Q120 166 152 156" fill="none" stroke="${p.skinDeep}" stroke-width="3.5" stroke-linecap="round"/>
    </g>
  </svg>`;
}
